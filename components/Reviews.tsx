import React from 'react';
import { ArrowUpRight, Quote, Star } from 'lucide-react';
import { REVIEWS, SOCIAL_LINKS } from '../constants';
import Reveal from './Reveal';

const Stars: React.FC<{ rating: number; className?: string }> = ({ rating, className = 'w-4 h-4' }) => (
  <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
    {Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className={`${className} ${i < rating ? 'fill-gold-400 text-gold-400' : 'text-cream-400'}`} strokeWidth={1.5} />
    ))}
  </div>
);

// Client reviews copied from her Google Business page (see REVIEWS in constants.ts).
// Until reviews are added, a single "read our reviews on Google" card is shown.
const Reviews: React.FC = () => {
  const googleUrl = SOCIAL_LINKS.googleReviews;
  if (!REVIEWS.length && !googleUrl) return null;

  return (
    <section id="reviews" className="py-24 md:py-32 bg-cream-100 relative overflow-hidden">
      <div className="absolute inset-0 bg-noise opacity-40 pointer-events-none"></div>
      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <Reveal>
          <div className="text-center mb-14 md:mb-16">
            <span className="text-sage-600 font-bold tracking-widest uppercase text-xs mb-4 block">Kind Words</span>
            <h2 className="text-5xl md:text-6xl font-serif text-forest-900 mb-5">
              Client <span className="italic text-sage-600">Love</span>
            </h2>
            <p className="text-forest-800/60 max-w-xl mx-auto font-light leading-relaxed">
              Real reviews from clients who have visited the studio.
            </p>
          </div>
        </Reveal>

        {REVIEWS.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
            {REVIEWS.map((review, idx) => (
              <Reveal key={`${review.name}-${idx}`} delay={(idx % 3) * 0.1}>
                <figure className="relative h-full bg-white rounded-[1.75rem] border border-cream-200 p-8 shadow-[0_20px_50px_-35px_rgba(15,41,34,0.35)] flex flex-col">
                  <Quote className="absolute top-7 right-7 w-8 h-8 text-sage-100" strokeWidth={1.5} />
                  <Stars rating={review.rating} />
                  <blockquote className="mt-5 flex-1 font-serif text-xl leading-relaxed text-forest-900/90">
                    “{review.text}”
                  </blockquote>
                  <figcaption className="mt-6 pt-5 border-t border-cream-200 flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-sage-100 text-sage-700 font-serif text-lg flex items-center justify-center">
                      {review.name.charAt(0)}
                    </span>
                    <span>
                      <span className="block text-sm font-medium text-forest-900">{review.name}</span>
                      <span className="block text-[11px] uppercase tracking-[0.15em] text-forest-800/50">
                        Google review{review.date ? ` · ${review.date}` : ''}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        ) : null}

        {googleUrl && (
          <Reveal delay={0.2}>
            <div className={`${REVIEWS.length ? 'mt-12' : ''} flex justify-center`}>
              <a
                href={googleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex flex-col sm:flex-row items-center gap-4 sm:gap-6 bg-white rounded-full border border-cream-200 pl-6 pr-2 py-2 shadow-[0_20px_50px_-35px_rgba(15,41,34,0.4)] hover:shadow-[0_25px_60px_-30px_rgba(15,41,34,0.45)] transition-shadow"
              >
                <span className="flex items-center gap-3">
                  <Star className="w-4 h-4 text-gold-400" strokeWidth={1.5} />
                  <span className="text-sm text-forest-900">Read our reviews on Google</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-forest-900 text-cream-50 px-5 py-3 text-[11px] font-bold uppercase tracking-[0.16em] group-hover:bg-sage-600 transition-colors">
                  Google Reviews <ArrowUpRight className="w-4 h-4" />
                </span>
              </a>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
};

export default Reviews;
