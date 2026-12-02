import React, { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BOOKING_URL, FIRST_VISIT_OFFER } from '../constants';

// Phone-only booking bar that slides up once the visitor scrolls past the hero,
// and tucks away again near the bottom of the page where the contact card has its own button.
const MobileBookBar: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const pastHero = window.scrollY > window.innerHeight * 0.7;
      const nearBottom = window.innerHeight + window.scrollY > document.body.scrollHeight - 900;
      setVisible(pastHero && !nearBottom);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div
      className={`lg:hidden fixed inset-x-0 bottom-0 z-40 px-4 pb-[calc(env(safe-area-inset-bottom)+12px)] pt-3 transition-all duration-500 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0 pointer-events-none'
      }`}
      aria-hidden={!visible}
    >
      <div className="flex items-center gap-3 rounded-full bg-forest-900/95 backdrop-blur-md shadow-[0_12px_40px_-10px_rgba(15,41,34,0.6)] border border-white/10 pl-5 pr-1.5 py-1.5">
        <div className="flex-1 min-w-0">
          <p className="font-serif text-lg text-white leading-tight truncate">Ready to glow?</p>
          {FIRST_VISIT_OFFER.enabled && (
            <p className="text-[10px] uppercase tracking-[0.18em] text-gold-300 truncate">
              {FIRST_VISIT_OFFER.percent}% off your first visit
            </p>
          )}
        </div>
        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={visible ? 0 : -1}
          className="flex-shrink-0 inline-flex items-center gap-1.5 rounded-full bg-cream-50 text-forest-900 px-5 py-3 text-[11px] font-bold uppercase tracking-[0.16em]"
        >
          Book <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
};

export default MobileBookBar;
