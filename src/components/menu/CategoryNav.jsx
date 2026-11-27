import React from 'react';
import { CATEGORIES } from '../../data/mockData';

export const CategoryNav = ({ selectedCategory, onSelectCategory, categoryCounts }) => {
  return (
    <div className="bg-ivory-100/90 backdrop-blur-md sticky top-[72px] z-30 border-b border-ivory-300 shadow-soft-sm py-3">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar scroll-smooth py-1">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            const count = categoryCounts[cat.id] ?? 0;
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-wider whitespace-nowrap transition-all duration-200 shrink-0 ${
                  isSelected
                    ? 'bg-charcoal-900 text-ivory-50 shadow-soft-md'
                    : 'bg-white border border-ivory-300 text-charcoal-700 hover:border-terracotta-400 hover:text-terracotta-600'
                }`}
              >
                <span>{cat.name}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                    isSelected
                      ? 'bg-saffron-500 text-charcoal-900'
                      : 'bg-ivory-200 text-charcoal-600'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
