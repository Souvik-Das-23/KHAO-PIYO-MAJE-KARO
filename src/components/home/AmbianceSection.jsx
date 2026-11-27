import React from 'react';
import { Sparkles, MapPin, Users } from 'lucide-react';
import { AMBIANCE_GALLERY } from '../../data/mockData';

export const AmbianceSection = () => {
  return (
    <section id="ambiance" className="py-24 bg-ivory-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 text-terracotta-600 text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Royal Haveli Ambiance</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal-900 tracking-tight">
            An Aristocratic Retreat
          </h2>
          <p className="text-charcoal-600 text-sm sm:text-base leading-relaxed">
            Surrounded by hand-carved stone arches, soft candle flicker, and delicate strains of live instrumental sitar in the evening breeze.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {AMBIANCE_GALLERY.map((item, index) => (
            <div
              key={index}
              className="group relative rounded-2xl overflow-hidden aspect-[3/4] bg-charcoal-900 shadow-soft-md hover:shadow-soft-xl transition-all duration-500"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 filter brightness-90 group-hover:brightness-100"
              />
              
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/90 via-charcoal-950/20 to-transparent" />

              {/* Bottom Details */}
              <div className="absolute bottom-5 left-5 right-5 text-ivory-100 space-y-1">
                <span className="text-[10px] uppercase tracking-widest text-saffron-400 font-semibold block">
                  {item.category}
                </span>
                <h4 className="font-serif font-bold text-lg text-ivory-50">
                  {item.title}
                </h4>
              </div>
            </div>
          ))}
        </div>

        {/* Private Dining Highlight Note */}
        <div className="mt-12 bg-white border border-ivory-300 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-soft-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-terracotta-50 flex items-center justify-center text-terracotta-600 shrink-0">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif font-bold text-lg text-charcoal-900">
                Planning a Royal Private Gathering or Daawat?
              </h4>
              <p className="text-xs sm:text-sm text-charcoal-600 mt-0.5">
                Our Private Diwan suites seat 12 to 35 guests with custom multi-course bespoke menus and personal butler service.
              </p>
            </div>
          </div>

          <a
            href="#reservation"
            className="px-6 py-3 rounded-full bg-charcoal-900 hover:bg-charcoal-800 text-ivory-50 text-xs font-semibold uppercase tracking-wider transition-colors shrink-0"
          >
            Inquire for Private Diwan
          </a>
        </div>

      </div>
    </section>
  );
};
