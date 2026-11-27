import React from 'react';
import { ArrowUpDown, Star, X, Check } from 'lucide-react';

export const FilterToolbar = ({
  dietFilter,
  setDietFilter,
  onlyBestsellers,
  setOnlyBestsellers,
  sortBy,
  setSortBy,
  totalResults,
  onClearFilters,
  hasActiveFilters
}) => {
  return (
    <div className="py-4 border-b border-ivory-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Left: Quick dietary toggles */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <span className="text-xs text-charcoal-400 font-semibold uppercase tracking-wider hidden sm:inline mr-1">
              Dietary:
            </span>

            {/* Veg toggle */}
            <button
              onClick={() => setDietFilter(dietFilter === 'veg' ? 'all' : 'veg')}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all ${
                dietFilter === 'veg'
                  ? 'bg-emerald-50 border-emerald-500 text-emerald-800 font-bold shadow-sm'
                  : 'bg-white border-ivory-300 text-charcoal-700 hover:border-emerald-400'
              }`}
            >
              <span className="w-3.5 h-3.5 rounded-sm border border-emerald-600 flex items-center justify-center bg-white">
                <span className="w-2 h-2 rounded-full bg-emerald-600" />
              </span>
              <span>Pure Veg</span>
              {dietFilter === 'veg' && <Check className="w-3 h-3 text-emerald-600" />}
            </button>

            {/* Non-Veg toggle */}
            <button
              onClick={() => setDietFilter(dietFilter === 'nonveg' ? 'all' : 'nonveg')}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all ${
                dietFilter === 'nonveg'
                  ? 'bg-red-50 border-red-500 text-red-800 font-bold shadow-sm'
                  : 'bg-white border-ivory-300 text-charcoal-700 hover:border-red-400'
              }`}
            >
              <span className="w-3.5 h-3.5 rounded-sm border border-red-600 flex items-center justify-center bg-white">
                <span className="w-2 h-2 rounded-full bg-red-600" />
              </span>
              <span>Non-Veg</span>
              {dietFilter === 'nonveg' && <Check className="w-3 h-3 text-red-600" />}
            </button>

            {/* Bestseller toggle */}
            <button
              onClick={() => setOnlyBestsellers(!onlyBestsellers)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all ${
                onlyBestsellers
                  ? 'bg-saffron-50 border-saffron-500 text-saffron-900 font-bold shadow-sm'
                  : 'bg-white border-ivory-300 text-charcoal-700 hover:border-saffron-400'
              }`}
            >
              <Star className={`w-3.5 h-3.5 ${onlyBestsellers ? 'fill-saffron-500 text-saffron-600' : 'text-saffron-500'}`} />
              <span>Bestsellers</span>
            </button>

            {/* Clear All Filters */}
            {hasActiveFilters && (
              <button
                onClick={onClearFilters}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs text-terracotta-600 hover:bg-terracotta-50 transition-colors font-semibold"
              >
                <X className="w-3 h-3" />
                <span>Reset Filters</span>
              </button>
            )}
          </div>

          {/* Right: Sort controls & Count */}
          <div className="flex items-center justify-between md:justify-end gap-4">
            <span className="text-xs text-charcoal-500 font-medium">
              Showing <strong>{totalResults}</strong> royal dishes
            </span>

            <div className="flex items-center gap-2">
              <ArrowUpDown className="w-3.5 h-3.5 text-charcoal-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-xs font-semibold text-charcoal-800 bg-ivory-100 border border-ivory-300 rounded-lg px-3 py-1.5 focus:outline-none focus:border-terracotta-500 cursor-pointer"
              >
                <option value="featured">Featured & Chef Specials</option>
                <option value="popularity">Popularity (Rating & Reviews)</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
