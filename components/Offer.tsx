import React from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { BOOKING_URL, FIRST_VISIT_OFFER } from '../constants';
import Reveal from './Reveal';
import Mandala from './Mandala';

// First-visit offer band, shown between the hero and the menu.
const Offer: React.FC = () => {
  if (!FIRST_VISIT_OFFER.enabled) return null;

  return (
    <section aria-label="First visit offer" className="bg-cream-50 pt-16 md:pt-20 px-6 lg:px-12">
      <Reveal>
        <div className="relative max-w-5xl mx-auto overflow-hidden rounded-[2rem] bg-forest-900 text-cream-50 px-7 py-10 sm:px-12 md:py-12 shadow-[0_30px_70px_-35px_rgba(15,41,34,0.6)]">
          <div className="absolute -right-20 -bottom-28 w-80 h-80 text-gold-400/25 pointer-events-none">
            <Mandala className="w-full h-full animate-spin-very-slow" />
          </div>
          <div className="absolute -left-24 -top-24 w-64 h-64 rounded-full bg-sage-500/20 blur-3xl pointer-events-none"></div>

          <div className="relative flex flex-col md:flex-row md:items-center gap-8 md:gap-12">
            <div className="flex items-baseline gap-3 md:flex-col md:items-start md:gap-0 flex-shrink-0">
              <span className="font-serif text-7xl md:text-8xl leading-none text-gold-300">{FIRST_VISIT_OFFER.percent}%</span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-sage-200 md:mt-2">off your first visit</span>
            </div>

            <div className="hidden md:block w-px self-stretch bg-white/15"></div>

            <div className="flex-1">
              <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-300 mb-3">
                <Sparkles className="w-3.5 h-3.5" /> Welcome, new clients
              </span>
              <h2 className="font-serif text-3xl md:text-4xl text-white leading-tight mb-3">
                Your first treatment, <span className="italic text-sage-200">20% off</span>
              </h2>
              <p className="text-sm md:text-base font-light text-cream-200/75 leading-relaxed max-w-lg">
                First-time clients receive {FIRST_VISIT_OFFER.percent}% off any service on the menu, from facials to Reiki healing. Packages excluded.
              </p>
            </div>

            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-cream-50 text-forest-900 text-xs font-bold uppercase tracking-[0.18em] hover:bg-gold-300 transition-colors duration-300 shadow-lg"
            >
              Book Your First Visit <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default Offer;
