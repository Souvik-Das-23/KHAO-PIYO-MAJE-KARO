import React from 'react';
import { Star, Quote, Award } from 'lucide-react';
import { REVIEWS } from '../../data/mockData';

export const GuestReviews = () => {
  return (
    <section className="py-24 bg-ivory-50 relative border-t border-b border-ivory-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 text-terracotta-600 text-xs font-semibold uppercase tracking-widest">
            <Award className="w-3.5 h-3.5" />
            <span>Words from the Discerning</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal-900 tracking-tight">
            Acclaim & Critical Praise
          </h2>
          <p className="text-charcoal-600 text-sm sm:text-base leading-relaxed">
            Honored by celebrated gastronomes, food historians, and esteemed patrons who appreciate the patience of true heritage cooking.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-2xl p-8 border border-ivory-300 shadow-soft-sm hover:shadow-soft-lg transition-all duration-300 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex text-saffron-500">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-saffron-500 text-saffron-500" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-terracotta-300" />
                </div>

                <p className="font-serif italic text-charcoal-700 text-sm sm:text-base leading-relaxed">
                  "{review.comment}"
                </p>
              </div>

              <div className="flex items-center gap-3.5 pt-4 border-t border-ivory-200">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-11 h-11 rounded-full object-cover border-2 border-terracotta-200"
                />
                <div>
                  <h4 className="font-serif font-bold text-sm text-charcoal-900">
                    {review.name}
                  </h4>
                  <span className="text-[11px] text-charcoal-500 block">
                    {review.role}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
