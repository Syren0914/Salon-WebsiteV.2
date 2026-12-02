import React from 'react';
import { ArrowUpRight, Clock } from 'lucide-react';
import { NavLink, ServiceItem } from '../types';
import { BOOKING_URL } from '../constants';
import Reveal from './Reveal';
import Mandala from './Mandala';
import { useServiceMenu } from '../services/useServiceMenu';

const VISIBLE_ITEMS = 5;
const LONG_DESCRIPTION = 150;

// Square names are typed inconsistently ("Silk peel hydro facial", "Deep Cleaning Facial").
// Capitalise each word for display, keep short joining words lowercase, and leave
// words that already contain capitals (PRX-PLUS, T33) untouched.
const MINOR_WORDS = new Set(['and', 'or', 'of', 'per', 'on', 'with', 'for', 'the', 'a', 'an', 'in', 'to']);
const displayTitle = (title: string) =>
  title
    .trim()
    .replace(/\s+/g, ' ')
    .split(' ')
    .map((word, i) => {
      if (/[A-Z]/.test(word.slice(1)) || /\d/.test(word)) return word;
      const lower = word.toLowerCase();
      if (i > 0 && MINOR_WORDS.has(lower)) return lower;
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(' ');

// Some Square descriptions are typed in ALL CAPS. Show those in sentence case,
// keeping product names and acronyms (PRX, T33, RF, ™) as typed where possible.
const KEEP_UPPER = new Set(['PRX', 'PRX-PLUS', 'RF', 'LED', 'TM', 'SPF', 'UV', 'PRX™', 'T33']);
const displayDescription = (text: string) => {
  const letters = text.replace(/[^A-Za-z]/g, '');
  const upper = letters.replace(/[^A-Z]/g, '').length;
  if (letters.length < 20 || upper / letters.length < 0.7) return text;
  const lowered = text
    .toLowerCase()
    .replace(/[a-z0-9™®-]+/gi, (w) => (KEEP_UPPER.has(w.toUpperCase()) || /\d/.test(w) ? w.toUpperCase() : w));
  return lowered.replace(/(^\s*|[.!?]\s+)([a-z])/g, (_, pre, ch) => pre + ch.toUpperCase());
};

const TreatmentRow: React.FC<{ item: ServiceItem }> = ({ item }) => {
  const [open, setOpen] = React.useState(false);
  const description = displayDescription(item.description || '');
  const isLong = description.length > LONG_DESCRIPTION;

  return (
    <div className="group relative rounded-2xl px-4 py-5 sm:px-5 -mx-4 sm:-mx-5 transition-colors duration-300 hover:bg-cream-50">
      <div className="flex items-start justify-between gap-4">
        <h4 className="text-[1.35rem] leading-snug font-serif text-forest-900 group-hover:text-sage-700 transition-colors">
          {displayTitle(item.title)}
        </h4>
        {item.price && (
          <span className="flex-shrink-0 font-serif text-lg text-forest-900 bg-cream-100 group-hover:bg-white border border-cream-200 rounded-full px-3.5 py-0.5 transition-colors">
            {item.price}
          </span>
        )}
      </div>

      {description && (
        <div className="mt-2">
          <p className={`text-sm text-forest-800/65 font-light leading-relaxed ${isLong && !open ? 'line-clamp-2' : ''}`}>
            {description}
          </p>
          {isLong && (
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="mt-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-sage-600 hover:text-forest-900 transition-colors"
              aria-expanded={open}
            >
              {open ? 'Show less' : 'Read more'}
            </button>
          )}
        </div>
      )}

      <div className="mt-3 flex items-center justify-between gap-4">
        {item.duration ? (
          <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-sage-600 bg-sage-50 border border-sage-100 rounded-full px-3 py-1">
            <Clock className="w-3 h-3" strokeWidth={2} />
            {item.duration}
          </span>
        ) : (
          <span />
        )}
        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-forest-900/70 hover:text-forest-900 lg:opacity-0 lg:group-hover:opacity-100 lg:focus:opacity-100 transition-opacity duration-300"
          aria-label={`Book ${displayTitle(item.title)}`}
        >
          Book <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </div>
  );
};

const Services: React.FC = () => {
  const { categories, loading, usingFallback } = useServiceMenu();
  const [expandedCategories, setExpandedCategories] = React.useState<Record<string, boolean>>({});

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories((prev) => ({ ...prev, [categoryId]: !prev[categoryId] }));
  };

  return (
    <section id={NavLink.SERVICES} className="py-24 md:py-32 bg-cream-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <Reveal>
            <span className="text-sage-600 font-bold tracking-widest uppercase text-xs mb-4 block">Treatment Menu</span>
            <h2 className="text-5xl md:text-7xl font-serif text-forest-900 mb-6">
              Curated <span className="italic text-sage-600">Offerings</span>
            </h2>
            <p className="text-forest-800/60 max-w-2xl mx-auto font-light leading-relaxed">
              A thoughtful collection of treatments designed to balance effective clinical results with deep restoration.
            </p>
          </Reveal>
        </div>

        {usingFallback && import.meta.env.DEV && (
          <div className="mb-8 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
            Showing local fallback data. Connect Supabase to persist edits.
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
          {loading && categories.length === 0 && (
            <div className="lg:col-span-2 text-center text-sm text-forest-800/60">Loading menu...</div>
          )}

          {categories.map((category, idx) => {
            const isExpanded = expandedCategories[category.id];
            const displayItems = isExpanded ? category.items : category.items.slice(0, VISIBLE_ITEMS);
            const hiddenCount = category.items.length - VISIBLE_ITEMS;
            const isLoneLast = idx === categories.length - 1 && categories.length % 2 !== 0;

            return (
              <Reveal
                key={category.id}
                delay={idx * 0.12}
                className={isLoneLast ? 'lg:col-span-2 lg:max-w-3xl lg:mx-auto w-full' : ''}
              >
                <article className="bg-white rounded-[2rem] border border-cream-200 overflow-hidden shadow-[0_24px_60px_-34px_rgba(15,41,34,0.35)] hover:shadow-[0_34px_80px_-34px_rgba(15,41,34,0.45)] transition-shadow duration-500">
                  {/* Header band */}
                  <header className="relative bg-forest-900 text-cream-50 px-7 sm:px-10 pt-9 pb-8 overflow-hidden">
                    <div className="absolute -right-24 -top-24 w-72 h-72 text-sage-400/20 pointer-events-none">
                      <Mandala className="w-full h-full" />
                    </div>
                    <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold-400/60 to-transparent"></div>
                    <div className="relative">
                      <div className="flex items-center justify-between gap-4 mb-2">
                        <span className="font-serif italic text-gold-300 text-lg">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-sage-200 border border-white/15 rounded-full px-3 py-1">
                          {category.items.length} {category.items.length === 1 ? 'treatment' : 'treatments'}
                        </span>
                      </div>
                      <h3 className="text-3xl md:text-4xl font-serif text-white mb-3">{category.title}</h3>
                      {category.description && (
                        <p className="text-sm font-light text-cream-200/75 max-w-md leading-relaxed">{category.description}</p>
                      )}
                    </div>
                  </header>

                  {/* Treatments */}
                  <div className="px-7 sm:px-10 py-4">
                    <div className="divide-y divide-cream-200/80">
                      {displayItems.map((item) => (
                        <TreatmentRow key={item.id} item={item} />
                      ))}
                    </div>
                  </div>

                  {/* Footer */}
                  <footer className="px-7 sm:px-10 pb-9 pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                    {hiddenCount > 0 ? (
                      <button
                        type="button"
                        onClick={() => toggleCategory(category.id)}
                        className="text-[11px] font-semibold uppercase tracking-[0.18em] text-sage-600 hover:text-forest-900 transition-colors border-b border-sage-200 hover:border-forest-900 pb-1"
                        aria-expanded={!!isExpanded}
                      >
                        {isExpanded ? 'Show fewer' : `Show all ${category.items.length} treatments`}
                      </button>
                    ) : (
                      <span className="hidden sm:block" />
                    )}
                    <a
                      href={BOOKING_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-7 py-3 bg-forest-900 text-cream-50 text-[11px] font-bold uppercase tracking-[0.18em] rounded-full hover:bg-sage-600 transition-all duration-300 hover:-translate-y-0.5 shadow-md hover:shadow-lg"
                    >
                      Book {category.title} <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </footer>
                </article>
              </Reveal>
            );
          })}
        </div>

        <div className="text-center mt-16 md:mt-20">
          <Reveal delay={0.3}>
            <p className="text-forest-800/50 italic font-serif text-lg">
              All treatments include a consultation to customize products to your skin type.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Services;
