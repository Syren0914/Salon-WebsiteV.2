import React from 'react';
import { NavLink } from '../types';
import Reveal from './Reveal';
import { useServiceMenu } from '../services/useServiceMenu';

const Services: React.FC = () => {
  const { categories, loading, usingFallback } = useServiceMenu();
  const [expandedCategories, setExpandedCategories] = React.useState<Record<string, boolean>>({});

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories(prev => ({
      ...prev,
      [categoryId]: !prev[categoryId]
    }));
  };

  return (
    <section id={NavLink.SERVICES} className="py-24 md:py-32 bg-cream-50 relative">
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

        {/* Menu Layout */}
        {usingFallback && import.meta.env.DEV && (
          <div className="mb-8 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
            Showing local fallback data. Connect Supabase to persist edits.
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {loading && (
            <div className="lg:col-span-2 text-center text-sm text-forest-800/60">
              Loading menu...
            </div>
          )}

          {categories.map((category, idx) => {
            const isExpanded = expandedCategories[category.id];
            const displayItems = isExpanded ? category.items : category.items.slice(0, 4);
            const hasMore = category.items.length > 4;

            return (
              <Reveal 
                key={category.id} 
                delay={idx * 0.15}
                className={`flex flex-col ${
                  idx === categories.length - 1 && categories.length % 2 !== 0 
                    ? 'lg:col-span-2 lg:max-w-3xl lg:mx-auto w-full' 
                    : ''
                }`}
              >
                <div 
                  className="bg-white p-7 sm:p-10 md:p-12 rounded-t-[3rem] rounded-b-2xl border border-cream-200 shadow-[0_20px_60px_-30px_rgba(15,41,34,0.25)] hover:shadow-[0_30px_70px_-30px_rgba(15,41,34,0.35)] transition-shadow duration-500 flex flex-col h-full"
                >
                  <div className="text-center mb-10">
                     <span className="block font-serif italic text-sage-400 text-lg mb-1">{String(idx + 1).padStart(2, '0')}</span>
                     <h3 className="text-3xl md:text-4xl font-serif text-forest-900 mb-4">{category.title}</h3>
                     <div className="flex items-center justify-center gap-3 mb-4">
                       <span className="w-8 h-px bg-sage-300"></span>
                       <span className="w-1.5 h-1.5 rotate-45 bg-gold-400"></span>
                       <span className="w-8 h-px bg-sage-300"></span>
                     </div>
                     <p className="text-sm font-light text-forest-800/60 max-w-sm mx-auto">{category.description}</p>
                  </div>

                  <div className="divide-y divide-cream-200 flex-grow">
                    {displayItems.map((item) => (
                      <div key={item.id} className="group py-7 first:pt-0 last:pb-0">
                        <div className="flex items-baseline gap-4 mb-2">
                          <h4 className="text-[1.35rem] leading-snug font-serif text-forest-900 group-hover:text-sage-600 transition-colors">{item.title}</h4>
                          <div className="flex-grow border-b border-dotted border-sage-300/70 translate-y-[-4px] hidden sm:block"></div>
                          <span className="ml-auto sm:ml-0 font-serif text-xl text-forest-900 flex-shrink-0">{item.price}</span>
                        </div>
                        {item.description && (
                          <p className="text-sm text-forest-800/60 font-light leading-relaxed mb-3">{item.description}</p>
                        )}
                        {item.duration && (
                          <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.18em] text-sage-600 bg-sage-50 border border-sage-100 rounded-full px-3 py-1">
                            {item.duration}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>

                  {hasMore && (
                    <div className="mt-8 text-center">
                      <button
                        onClick={() => toggleCategory(category.id)}
                        className="text-[10px] font-bold uppercase tracking-[0.2em] text-sage-600 hover:text-forest-900 transition-colors border-b border-sage-200 pb-1"
                      >
                        {isExpanded ? 'Show Less' : `+ Load More (${category.items.length - 4} items)`}
                      </button>
                    </div>
                  )}

                  <div className="mt-12 pt-8 border-t border-cream-100 text-center">
                     <a 
                       href="#book" 
                       className="inline-block px-8 py-3 bg-forest-900 text-cream-50 text-xs font-bold uppercase tracking-widest rounded-full hover:bg-sage-600 transition-all duration-300 hover:-translate-y-1 shadow-md hover:shadow-lg"
                     >
                       Book {category.title}
                     </a>
                  </div>
                </div>
              </Reveal>
            );
          })}

        </div>

        {/* Bottom Note */}
        <div className="text-center mt-20">
           <Reveal delay={0.5}>
             <p className="text-forest-800/50 italic font-serif">
               * All treatments include a consultation to customize products to your skin type.
             </p>
           </Reveal>
        </div>

      </div>
    </section>
  );
};

export default Services;
