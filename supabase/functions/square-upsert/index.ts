import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

// ── Helpers (kept in this file so the function deploys on its own) ──

/** Parse a price string like "$55.00" or "$143" into cents (5500, 14300). */
function parsePriceToCents(price: string): number {
  const cleaned = price.replace(/[^0-9.]/g, '');
  return Math.round(parseFloat(cleaned || '0') * 100);
}

/** Parse "30 min", "1 hr 15 min", "1 hr" into milliseconds ("Consult" → 0). */
function parseDurationToMs(duration: string): number {
  const lower = duration.toLowerCase().trim();
  if (!lower || lower === 'consult') return 0;
  let totalMinutes = 0;
  const hrMatch = lower.match(/(\d+)\s*hr/);
  const minMatch = lower.match(/(\d+)\s*min/);
  if (hrMatch) totalMinutes += parseInt(hrMatch[1]) * 60;
  if (minMatch) totalMinutes += parseInt(minMatch[1]);
  return totalMinutes * 60 * 1000;
}

// ── Square: create / rename services ─────────────────────────

const SQUARE_HEADERS = (squareToken: string) => ({
  Authorization: `Bearer ${squareToken}`,
  'Content-Type': 'application/json',
  'Square-Version': '2024-01-18',
});

interface SquareServiceInput {
  title?: string;
  description?: string;
  price?: string;
  duration?: string;
}

/** Turn plain text into the simple HTML Square stores for descriptions. */
function descriptionToHtml(text: string): string {
  const escaped = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  return escaped
    .split(/\n\s*\n/)
    .map((p) => `<p>${p.trim().replace(/\n/g, '<br>')}</p>`)
    .join('');
}

/** Fetch every ITEM object from the Square catalog (raw, unfiltered). */
async function listRawSquareItems(squareToken: string): Promise<any[]> {
  const all: any[] = [];
  let cursor: string | undefined;
  do {
    const url = new URL('https://connect.squareup.com/v2/catalog/list');
    url.searchParams.set('types', 'ITEM');
    if (cursor) url.searchParams.set('cursor', cursor);
    const response = await fetch(url.toString(), {
      headers: SQUARE_HEADERS(squareToken),
    });
    if (!response.ok) {
      throw new Error(`Square API ${response.status}: ${await response.text()}`);
    }
    const data = await response.json();
    all.push(...(data.objects || []));
    cursor = data.cursor;
  } while (cursor);
  return all;
}

/**
 * Update an existing Square service: name, description, price and/or duration.
 * Only the fields that are provided (and actually differ) are changed.
 */
async function updateSquareService(
  squareToken: string,
  squareItemId: string,
  input: SquareServiceInput
): Promise<{ success: boolean; error?: string }> {
  const getResp = await fetch(
    `https://connect.squareup.com/v2/catalog/object/${encodeURIComponent(squareItemId)}`,
    { headers: SQUARE_HEADERS(squareToken) }
  );
  if (!getResp.ok) {
    return { success: false, error: `Failed to fetch item: ${await getResp.text()}` };
  }

  const { object } = await getResp.json();
  if (!object || !object.item_data) {
    return { success: false, error: 'Item not found in Square' };
  }

  const variation = object.item_data.variations?.find(
    (v: any) => v.item_variation_data?.available_for_booking
  );
  if (!variation) {
    return { success: false, error: 'No bookable variation found' };
  }

  const title = input.title?.trim();
  if (title && title !== object.item_data.name) {
    object.item_data.name = title;
  }

  if (typeof input.description === 'string') {
    const next = input.description.trim();
    const current = (
      object.item_data.description_plaintext ||
      object.item_data.description ||
      ''
    ).trim();
    if (next !== current) {
      object.item_data.description_html = next ? descriptionToHtml(next) : '';
      // Drop the deprecated / read-only copies so the new text wins.
      delete object.item_data.description;
      delete object.item_data.description_plaintext;
    }
  }

  if (input.price) {
    variation.item_variation_data.price_money = {
      amount: parsePriceToCents(input.price),
      currency: variation.item_variation_data.price_money?.currency || 'USD',
    };
    variation.item_variation_data.pricing_type = 'FIXED_PRICING';
  }

  if (input.duration) {
    const ms = parseDurationToMs(input.duration);
    // "Consult" (0) is a website-only label; never zero out Square's duration.
    if (ms > 0) variation.item_variation_data.service_duration = ms;
  }

  const upsertResp = await fetch('https://connect.squareup.com/v2/catalog/object', {
    method: 'POST',
    headers: SQUARE_HEADERS(squareToken),
    body: JSON.stringify({
      idempotency_key: crypto.randomUUID(),
      object,
    }),
  });
  if (!upsertResp.ok) {
    return { success: false, error: `Failed to update Square: ${await upsertResp.text()}` };
  }
  return { success: true };
}

/**
 * Create a new bookable service in Square Appointments.
 *
 * Location availability and the list of team members who can perform the
 * service are copied from an existing bookable service, so the new one
 * shows up on the booking page the same way the others do.
 */
async function createSquareService(
  squareToken: string,
  input: SquareServiceInput
): Promise<{ success: boolean; squareItemId?: string; error?: string }> {
  const title = input.title?.trim();
  if (!title) return { success: false, error: 'A service name is required' };

  const durationMs = parseDurationToMs(input.duration || '');
  if (durationMs <= 0) {
    return {
      success: false,
      error: 'Square needs a duration in minutes/hours (e.g. "45 min") to make a service bookable',
    };
  }

  const existing = await listRawSquareItems(squareToken);

  // Never create a second service with the same name.
  const sameName = existing.find(
    (obj: any) =>
      !obj.is_deleted &&
      (obj.item_data?.name || '').trim().toLowerCase() === title.toLowerCase()
  );
  if (sameName) {
    return { success: true, squareItemId: sameName.id };
  }

  const template = existing.find((obj: any) =>
    obj.item_data?.variations?.some(
      (v: any) => v.item_variation_data?.available_for_booking
    )
  );
  const templateVar = template?.item_data?.variations?.find(
    (v: any) => v.item_variation_data?.available_for_booking
  );

  const locationFields = (src: any) => {
    const out: Record<string, unknown> = {};
    if (!src) {
      out.present_at_all_locations = true;
      return out;
    }
    if (typeof src.present_at_all_locations === 'boolean') {
      out.present_at_all_locations = src.present_at_all_locations;
    }
    if (src.present_at_location_ids) out.present_at_location_ids = src.present_at_location_ids;
    if (src.absent_at_location_ids) out.absent_at_location_ids = src.absent_at_location_ids;
    return out;
  };

  const variationData: Record<string, unknown> = {
    item_id: '#new-service',
    name: 'Regular',
    pricing_type: 'FIXED_PRICING',
    price_money: {
      amount: parsePriceToCents(input.price || '0'),
      currency: templateVar?.item_variation_data?.price_money?.currency || 'USD',
    },
    service_duration: durationMs,
    available_for_booking: true,
  };
  const teamMemberIds = templateVar?.item_variation_data?.team_member_ids;
  if (Array.isArray(teamMemberIds) && teamMemberIds.length > 0) {
    variationData.team_member_ids = teamMemberIds;
  }

  const itemData: Record<string, unknown> = {
    name: title,
    product_type: 'APPOINTMENTS_SERVICE',
    variations: [
      {
        type: 'ITEM_VARIATION',
        id: '#new-service-variation',
        ...locationFields(templateVar),
        item_variation_data: variationData,
      },
    ],
  };
  const description = input.description?.trim();
  if (description) itemData.description_html = descriptionToHtml(description);

  const upsertResp = await fetch('https://connect.squareup.com/v2/catalog/object', {
    method: 'POST',
    headers: SQUARE_HEADERS(squareToken),
    body: JSON.stringify({
      idempotency_key: crypto.randomUUID(),
      object: {
        type: 'ITEM',
        id: '#new-service',
        ...locationFields(template),
        item_data: itemData,
      },
    }),
  });

  if (!upsertResp.ok) {
    return { success: false, error: `Failed to create in Square: ${await upsertResp.text()}` };
  }

  const data = await upsertResp.json();
  const newId: string | undefined = data?.catalog_object?.id;
  if (!newId) return { success: false, error: 'Square did not return the new service ID' };
  return { success: true, squareItemId: newId };
}

// ── HTTP handler ─────────────────────────────────────────────

const corsHeaders: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers':
    'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });

/**
 * Create or update a service in Square Appointments from the website admin panel.
 *
 * Only signed-in users listed in the `admin_users` table may call this.
 *
 * POST body: {
 *   squareItemId?: string,  // omit to create a new Square service
 *   title?: string,
 *   description?: string,
 *   price?: string,         // e.g. "$95.00"
 *   duration?: string       // e.g. "45 min", "1 hr 30 min"
 * }
 *
 * Response: { success: true, squareItemId, created: boolean } or { error }
 */
Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }
  if (req.method !== 'POST') {
    return json({ error: 'Method not allowed' }, 405);
  }

  try {
    const squareToken = Deno.env.get('SQUARE_ACCESS_TOKEN');
    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    if (!squareToken) return json({ error: 'SQUARE_ACCESS_TOKEN not configured' }, 500);
    if (!supabaseUrl || !serviceKey) return json({ error: 'Supabase env not configured' }, 500);

    // ── Admin check ──────────────────────────────────────────
    const authHeader = req.headers.get('Authorization') || '';
    const jwt = authHeader.replace(/^Bearer\s+/i, '');
    if (!jwt) return json({ error: 'Sign in required' }, 401);

    const admin = createClient(supabaseUrl, serviceKey);
    const { data: userData, error: userError } = await admin.auth.getUser(jwt);
    const userId = userData?.user?.id;
    if (userError || !userId) return json({ error: 'Sign in required' }, 401);

    // Admin if listed in admin_users, or signed in with Google using an email
    // on admin_emails (see supabase/admin_emails.sql). Mirrors public.is_admin().
    const { data: adminRow, error: adminError } = await admin
      .from('admin_users')
      .select('user_id')
      .eq('user_id', userId)
      .maybeSingle();
    if (adminError) return json({ error: adminError.message }, 500);

    let isAdmin = !!adminRow;
    if (!isAdmin) {
      const email = (userData.user?.email || '').toLowerCase();
      const providers: unknown = userData.user?.app_metadata?.providers;
      const viaGoogle = Array.isArray(providers) && providers.includes('google');
      if (email && viaGoogle) {
        // If the admin_emails table has not been created yet this simply finds nothing.
        const { data: emailRow } = await admin
          .from('admin_emails')
          .select('email')
          .eq('email', email)
          .maybeSingle();
        isAdmin = !!emailRow;
      }
    }
    if (!isAdmin) return json({ error: 'Not an admin' }, 403);

    // ── Create or update ─────────────────────────────────────
    const body = await req.json();
    const { squareItemId, title, description, price, duration } = body ?? {};

    if (squareItemId) {
      const result = await updateSquareService(squareToken, squareItemId, {
        title,
        description,
        price,
        duration,
      });
      if (!result.success) return json({ error: result.error }, 502);
      return json({ success: true, squareItemId, created: false });
    }

    const result = await createSquareService(squareToken, {
      title,
      description,
      price,
      duration,
    });
    if (!result.success) return json({ error: result.error }, 502);
    return json({ success: true, squareItemId: result.squareItemId, created: true });
  } catch (err: any) {
    return json({ error: err?.message || 'Unexpected error' }, 500);
  }
});
