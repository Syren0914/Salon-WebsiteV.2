import React from 'react';
import { ArrowUpRight, Check, Gift, Phone } from 'lucide-react';
import { BOOKING_URL, PACKAGES } from '../constants';
import Reveal from './Reveal';
import Mandala from './Mandala';

const PHONE = '+17035019963';

// Treatment packages (see PACKAGES in constants.ts). Shown right after the menu.
const Packages: React.FC = () => {
  if (!PACKAGES.length) return null;

  return (
    <section id="packages" className="bg-cream-50 pb-24 md:pb-32 -mt-4">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <Reveal>
          <div className="text-center mb-12">
            <span className="text-sage-600 font-bold tracking-widest uppercase text-xs mb-4 block">Treatment Packages</span>
            <h2 className="text-4xl md:text-6xl font-serif text-forest-900">
              Commit to Your <span className="italic text-sage-600">Glow</span>
            </h2>
          </div>
        </Reveal>

        <div className={`grid gap-8 ${PACKAGES.length > 1 ? 'md:grid-cols-2' : 'max-w-3xl mx-auto'}`}>
          {PACKAGES.map((pkg, idx) => (
            <Reveal key={pkg.name} delay={idx * 0.1}>
              <article className="relative overflow-hidden rounded-[2rem] bg-white border border-cream-200 shadow-[0_30px_70px_-40px_rgba(15,41,34,0.5)]">
                <div className="grid md:grid-cols-5">
                  {/* Price panel */}
                  <div className="relative md:col-span-2 bg-forest-900 text-cream-50 p-8 sm:p-10 flex flex-col justify-between overflow-hidden">
                    <div className="absolute -left-20 -bottom-20 w-64 h-64 text-gold-400/25 pointer-events-none">
                      <Mandala className="w-full h-full" />
                    </div>
                    <div className="relative">
                      {pkg.savings && (
                        <span className="inline-block mb-5 rounded-full bg-gold-300 text-forest-900 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em]">
                          Save {pkg.savings.replace(/ off$/i, '')}
                        </span>
                      )}
                      <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-sage-200 mb-2">
                        {pkg.sessions} sessions
                      </p>
                      <p className="font-serif text-6xl text-white leading-none">{pkg.price}</p>
                    </div>
                    <p className="relative mt-8 inline-flex items-center gap-2 text-sm text-gold-300">
                      <Gift className="w-4 h-4" /> Home care products included
                    </p>
                  </div>

                  {/* Details */}
                  <div className="md:col-span-3 p-8 sm:p-10">
                    <h3 className="font-serif text-3xl md:text-4xl text-forest-900 mb-3">{pkg.name}</h3>
                    {pkg.description && (
                      <p className="text-forest-800/65 font-light leading-relaxed mb-6">{pkg.description}</p>
                    )}
                    <ul className="space-y-3 mb-8">
                      {pkg.includes.map((line) => (
                        <li key={line} className="flex items-start gap-3 text-forest-900">
                          <span className="mt-0.5 w-5 h-5 rounded-full bg-sage-100 text-sage-700 flex items-center justify-center flex-shrink-0">
                            <Check className="w-3 h-3" strokeWidth={3} />
                          </span>
                          <span className="text-sm leading-relaxed">{line}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
                      <a
                        href={`tel:${PHONE}`}
                        className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-forest-900 text-cream-50 px-6 py-3.5 text-[11px] font-bold uppercase tracking-[0.16em] hover:bg-sage-600 transition-colors"
                      >
                        <Phone className="w-4 h-4" /> Call to Purchase
                      </a>
                      <a
                        href={BOOKING_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-forest-900/25 text-forest-900 px-6 py-3.5 text-[11px] font-bold uppercase tracking-[0.16em] hover:border-forest-900/60 transition-colors"
                      >
                        Book a Session <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                    {pkg.note && (
                      <p className="mt-5 text-xs text-forest-800/55 italic">{pkg.note}</p>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Packages;
