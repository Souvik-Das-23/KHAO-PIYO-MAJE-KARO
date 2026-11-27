import React from 'react';
import { Flame, Sparkles, Crown, Heart } from 'lucide-react';
import { EXPERIENCE_HIGHLIGHTS } from '../../data/mockData';

const iconMap = {
  Flame: Flame,
  Sparkles: Sparkles,
  Crown: Crown,
  Heart: Heart,
};

export const ExperienceHighlights = () => {
  return (
    <section className="py-20 bg-charcoal-900 text-ivory-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 text-saffron-400 text-xs font-semibold uppercase tracking-widest">
            <Crown className="w-3.5 h-3.5" />
            <span>The Four Noble Tenets</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-ivory-50 tracking-tight">
            Crafted for the Discerning Palate
          </h2>
          <p className="text-charcoal-400 text-sm sm:text-base leading-relaxed">
            Every element from our copper sigris to the floral ittar scent in the courtyard is chosen with uncompromising devotion.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {EXPERIENCE_HIGHLIGHTS.map((item, index) => {
            const IconComponent = iconMap[item.icon] || Sparkles;
            return (
              <div
                key={index}
                className="bg-charcoal-800/80 border border-charcoal-700 rounded-2xl p-6 hover:border-terracotta-500/60 transition-all duration-300 group hover:-translate-y-1 shadow-soft-lg flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-charcoal-700/60 flex items-center justify-center text-saffron-400 group-hover:bg-terracotta-500 group-hover:text-ivory-50 transition-colors">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-saffron-400 font-semibold block">
                      {item.subtitle}
                    </span>
                    <h3 className="font-serif font-bold text-xl text-ivory-50 mt-1">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-charcoal-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-charcoal-700/60 text-[10px] text-charcoal-400 uppercase tracking-widest font-semibold flex items-center justify-between">
                  <span>Tenet 0{index + 1}</span>
                  <span className="text-terracotta-400">Authentic</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
