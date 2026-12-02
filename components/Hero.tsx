import React, { useEffect, useState } from 'react';
import { NavLink } from '../types';
import { ArrowDown, MapPin } from 'lucide-react';
import Reveal from './Reveal';
import Mandala from './Mandala';

const BOOKING_URL = 'https://book.squareup.com/appointments/y2pscmw5yy6gci/location/L0VK989FSAD40/services';

const Hero: React.FC = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <section
      id={NavLink.HOME}
      className="relative w-full overflow-hidden bg-cream-100 pt-28 pb-20 lg:pt-24 lg:pb-16 lg:min-h-[min(100svh,960px)] flex items-center"
    >
      {/* Background: soft glows, botanical lattice, mandalas */}
      <div className="absolute inset-0 bg-noise opacity-40 pointer-events-none"></div>
      <div className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full bg-sage-200/70 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-gold-300/40 blur-[140px] pointer-events-none"></div>
      <div className="absolute inset-0 hero-lattice pointer-events-none"></div>

      {/* Large mandala behind the photo */}
      <div className="absolute pointer-events-none top-[2%] left-1/2 -translate-x-1/2 w-[620px] h-[620px] lg:top-1/2 lg:left-auto lg:translate-x-0 lg:-translate-y-1/2 lg:-right-[6%] lg:w-[880px] lg:h-[880px] text-sage-500/45">
        <Mandala className="w-full h-full animate-spin-very-slow" />
      </div>
      {/* Partial mandala bottom-left */}
      <div className="hidden lg:block absolute pointer-events-none -bottom-48 -left-48 w-[420px] h-[420px] text-gold-400/50">
        <Mandala className="w-full h-full animate-spin-very-slow-reverse" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Copy */}
        <div className="lg:col-span-6 order-2 lg:order-1">
          <Reveal delay={0.1}>
            <span className="inline-flex items-center gap-3 text-forest-800 text-[11px] font-semibold tracking-[0.25em] uppercase mb-8">
              <span className="h-px w-10 bg-sage-500"></span>
              Organic Skincare &amp; Reiki Studio
            </span>
          </Reveal>

          <Reveal delay={0.25}>
            <h1 className="text-[3.25rem] leading-[0.95] sm:text-7xl xl:text-[6.5rem] font-serif text-forest-900 mb-8">
              Reveal Your <br />
              <span className="italic font-light text-sage-600">Natural Glow</span>
            </h1>
          </Reveal>

          <Reveal delay={0.4}>
            <p className="text-lg text-forest-800/75 mb-10 max-w-md font-light leading-relaxed">
              Advanced facials and Tibetan Reiki energy healing, combined to care for your skin, mind and spirit, so you leave balanced, relaxed and radiant.
            </p>
          </Reveal>

          <Reveal delay={0.55}>
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-10 py-4 bg-forest-900 text-cream-50 rounded-full font-medium tracking-wide hover:bg-forest-800 transition-all text-center shadow-lg shadow-forest-900/20 hover:shadow-xl hover:-translate-y-0.5 duration-300"
              >
                Book Appointment
              </a>
              <a
                href={`#${NavLink.SERVICES}`}
                className="px-10 py-4 border border-forest-900/25 text-forest-900 rounded-full font-medium tracking-wide hover:bg-white/70 hover:border-forest-900/50 transition-all text-center duration-300"
              >
                Explore the Menu
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.7}>
            <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 text-[11px] uppercase tracking-[0.2em] text-forest-800/60">
              <span>Master Esthetician</span>
              <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-sage-400"></span>
              <span>Tibetan Reiki Healer</span>
              <span className="basis-full h-0"></span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-sage-500" /> Leesburg, VA
              </span>
            </div>
          </Reveal>
        </div>

        {/* Arched image */}
        <div className="lg:col-span-6 order-1 lg:order-2 flex justify-center lg:justify-end">
          <Reveal delay={0.2} className="w-full max-w-[320px] sm:max-w-[420px] lg:max-w-[500px]">
            <div className="relative">
              <div className="absolute -inset-3 md:-inset-4 arch-shape border border-sage-300/70"></div>
              <div className="relative aspect-[4/5] overflow-hidden arch-shape shadow-2xl shadow-forest-900/15">
                <img
                  src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=1400&auto=format&fit=crop"
                  alt="Botanical skincare textures"
                  className={`w-full h-full object-cover transition-transform duration-[2s] ease-out ${loaded ? 'scale-100' : 'scale-110'}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-900/25 via-transparent to-transparent"></div>
              </div>

              {/* Floating tagline */}
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 lg:left-auto lg:translate-x-0 lg:-left-10 bg-cream-50/95 backdrop-blur px-6 py-4 rounded-2xl shadow-xl shadow-forest-900/10 border border-white whitespace-nowrap">
                <p className="font-serif italic text-lg sm:text-xl text-forest-900 whitespace-nowrap">Relax · Rejuvenate · Glow</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href={`#${NavLink.SERVICES}`}
        aria-label="Scroll to menu"
        className="hidden lg:flex absolute bottom-10 left-12 z-20 items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-forest-800/50 hover:text-forest-900 transition-colors"
      >
        <ArrowDown className="h-4 w-4 animate-bounce" /> Scroll
      </a>
    </section>
  );
};

export default Hero;
