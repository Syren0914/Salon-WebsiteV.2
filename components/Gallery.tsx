import React, { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight, Instagram, X } from 'lucide-react';
import { BOOKING_URL, GALLERY, SOCIAL_LINKS } from '../constants';
import Reveal from './Reveal';
import Mandala from './Mandala';

// Gallery page (#gallery). Photos come from GALLERY in constants.ts.
const Gallery: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const count = GALLERY.length;

  const close = useCallback(() => setOpenIndex(null), []);
  const step = useCallback(
    (dir: 1 | -1) => setOpenIndex((i) => (i === null ? i : (i + dir + count) % count)),
    [count]
  );

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [openIndex, close, step]);

  const goHome = (e: React.MouseEvent) => {
    e.preventDefault();
    history.pushState(null, '', window.location.pathname);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  };

  const current = openIndex !== null ? GALLERY[openIndex] : null;

  return (
    <section id="gallery" className="relative bg-cream-100 pt-36 pb-24 md:pb-32 overflow-hidden min-h-[80vh]">
      <div className="absolute inset-0 bg-noise opacity-40 pointer-events-none"></div>
      <div className="absolute -top-56 left-1/2 -translate-x-1/2 w-[760px] h-[760px] text-sage-500/25 pointer-events-none">
        <Mandala className="w-full h-full animate-spin-very-slow" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <a
          href="/"
          onClick={goHome}
          className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-forest-800/60 hover:text-forest-900 transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4" /> Back to home
        </a>

        <Reveal>
          <div className="text-center mb-14 md:mb-20">
            <span className="text-sage-600 font-bold tracking-widest uppercase text-xs mb-4 block">Inside the Studio</span>
            <h1 className="text-5xl md:text-7xl font-serif text-forest-900 mb-6">
              The <span className="italic text-sage-600">Gallery</span>
            </h1>
            <p className="text-forest-800/60 max-w-xl mx-auto font-light leading-relaxed">
              A look inside Glow Organic: the studio, the rituals, and the glow our clients leave with.
            </p>
          </div>
        </Reveal>

        {/* Masonry grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 [column-fill:_balance]">
          {GALLERY.map((photo, idx) => (
            <Reveal key={photo.src} delay={(idx % 3) * 0.08} className="mb-6 break-inside-avoid">
              <button
                type="button"
                onClick={() => setOpenIndex(idx)}
                className="group relative block w-full overflow-hidden rounded-[1.75rem] bg-cream-200 shadow-[0_24px_60px_-35px_rgba(15,41,34,0.45)]"
                aria-label={`Open photo: ${photo.alt}`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                {photo.caption && (
                  <span className="absolute inset-x-0 bottom-0 p-5 text-left bg-gradient-to-t from-forest-900/80 via-forest-900/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <span className="font-serif italic text-lg text-white">{photo.caption}</span>
                  </span>
                )}
              </button>
            </Reveal>
          ))}

          {/* Closing tile: more on Instagram, or book */}
          <Reveal delay={0.1} className="mb-6 break-inside-avoid">
            <div className="relative overflow-hidden rounded-[1.75rem] bg-forest-900 text-cream-50 p-10 text-center">
              <div className="absolute -right-16 -bottom-16 w-56 h-56 text-gold-400/25 pointer-events-none">
                <Mandala className="w-full h-full" />
              </div>
              <p className="relative font-serif text-3xl text-white mb-3">{SOCIAL_LINKS.instagram ? 'See more on Instagram' : 'More photos coming soon'}</p>
              <p className="relative text-sm font-light text-cream-200/75 mb-8 leading-relaxed">
                {SOCIAL_LINKS.instagram
                  ? 'Follow along on Instagram for new treatments, results and studio moments.'
                  : 'New treatments, results and studio moments will be added here.'}
              </p>
              <div className="relative flex flex-col gap-3 items-center">
                {SOCIAL_LINKS.instagram && (
                  <a
                    href={SOCIAL_LINKS.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-[11px] font-bold uppercase tracking-[0.16em] hover:bg-white/10 transition-colors"
                  >
                    <Instagram className="w-4 h-4" /> Follow on Instagram
                  </a>
                )}
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-cream-50 text-forest-900 px-6 py-3 text-[11px] font-bold uppercase tracking-[0.16em] hover:bg-gold-300 transition-colors"
                >
                  Book a Visit <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Lightbox */}
      {current && (
        <div
          className="fixed inset-0 z-[100] bg-forest-950/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-10"
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
          {count > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); step(-1); }}
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="Previous photo"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); step(1); }}
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="Next photo"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
          <figure className="max-w-5xl max-h-full flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <img src={current.src} alt={current.alt} className="max-h-[80vh] w-auto rounded-2xl shadow-2xl" />
            {current.caption && (
              <figcaption className="mt-4 font-serif italic text-lg text-cream-100 text-center">{current.caption}</figcaption>
            )}
          </figure>
        </div>
      )}
    </section>
  );
};

export default Gallery;
