import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MenuHero } from '../components/menu/MenuHero';
import { CategoryNav } from '../components/menu/CategoryNav';
import { FilterToolbar } from '../components/menu/FilterToolbar';
import { FoodCard } from '../components/menu/FoodCard';
import { useMenu } from '../context/MenuContext';
import { Sparkles, Utensils, RotateCcw } from 'lucide-react';

export const MenuPage = () => {
  const { menuItems, categories } = useMenu();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [dietFilter, setDietFilter] = useState('all'); // 'all', 'veg', 'nonveg'
  const [onlyBestsellers, setOnlyBestsellers] = useState(false);
  const [sortBy, setSortBy] = useState('featured'); // 'featured', 'popularity', 'price-asc', 'price-desc'
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Suggestions for autocomplete search dropdown
  const searchSuggestions = useMemo(() => {
    if (!searchTerm.trim()) return [];
    const term = searchTerm.toLowerCase();
    return menuItems.filter(item =>
      item.name.toLowerCase().includes(term) ||
      (item.tags && item.tags.some(t => t.toLowerCase().includes(term))) ||
      (item.shortDescription && item.shortDescription.toLowerCase().includes(term))
    ).slice(0, 5);
  }, [searchTerm, menuItems]);

  // Compute category item counts respecting nothing or all items
  const categoryCounts = useMemo(() => {
    const counts = { all: menuItems.length };
    categories.forEach(cat => {
      if (cat.id !== 'all') {
        counts[cat.id] = menuItems.filter(item => item.category === cat.id).length;
      }
    });
    return counts;
  }, [categories, menuItems]);

  // Filter & Sort Pipeline
  const filteredDishes = useMemo(() => {
    return menuItems.filter(item => {
      // Category filter
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }

      // Dietary filter
      if (dietFilter === 'veg' && !item.isVeg) return false;
      if (dietFilter === 'nonveg' && item.isVeg) return false;

      // Bestseller filter
      if (onlyBestsellers && !item.isPopular) return false;

      // Live search filter
      if (searchTerm.trim()) {
        const query = searchTerm.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(query);
        const matchesDesc = item.shortDescription.toLowerCase().includes(query) || item.description.toLowerCase().includes(query);
        const matchesTag = item.tags.some(tag => tag.toLowerCase().includes(query));
        const matchesCategory = item.category.toLowerCase().includes(query);
        if (!matchesName && !matchesDesc && !matchesTag && !matchesCategory) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'popularity') {
        if (b.rating === a.rating) return b.reviewsCount - a.reviewsCount;
        return b.rating - a.rating;
      }
      // 'featured'
      if (a.isChefSpecial && !b.isChefSpecial) return -1;
      if (!a.isChefSpecial && b.isChefSpecial) return 1;
      return b.rating - a.rating;
    });
  }, [menuItems, selectedCategory, dietFilter, onlyBestsellers, searchTerm, sortBy]);

  const hasActiveFilters = selectedCategory !== 'all' || dietFilter !== 'all' || onlyBestsellers || searchTerm.trim().length > 0;

  const handleClearFilters = () => {
    setSelectedCategory('all');
    setDietFilter('all');
    setOnlyBestsellers(false);
    setSearchTerm('');
    setSortBy('featured');
    setShowSuggestions(false);
  };

  return (
    <main className="bg-ivory-100 min-h-screen">
      {/* Editorial Menu Hero with Live Search */}
      <MenuHero
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        suggestions={searchSuggestions}
        onSelectSuggestion={() => setShowSuggestions(false)}
        showSuggestions={showSuggestions}
        setShowSuggestions={setShowSuggestions}
      />

      {/* Sticky Category Tabs Bar */}
      <CategoryNav
        selectedCategory={selectedCategory}
        onSelectCategory={(catId) => {
          setSelectedCategory(catId);
          window.scrollTo({ top: 380, behavior: 'smooth' });
        }}
        categoryCounts={categoryCounts}
      />

      {/* Filter Toolbar: Dietary, Sorting, Count */}
      <FilterToolbar
        dietFilter={dietFilter}
        setDietFilter={setDietFilter}
        onlyBestsellers={onlyBestsellers}
        setOnlyBestsellers={setOnlyBestsellers}
        sortBy={sortBy}
        setSortBy={setSortBy}
        totalResults={filteredDishes.length}
        onClearFilters={handleClearFilters}
        hasActiveFilters={hasActiveFilters}
      />

      {/* Food Cards Grid Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {filteredDishes.length > 0 ? (
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            <AnimatePresence>
              {filteredDishes.map((dish) => (
                <motion.div
                  key={dish.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <FoodCard dish={dish} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          /* Empty Search / Filter State */
          <div className="py-20 text-center max-w-md mx-auto space-y-4">
            <div className="w-16 h-16 rounded-full bg-ivory-200 text-charcoal-400 mx-auto flex items-center justify-center">
              <Utensils className="w-8 h-8" />
            </div>
            <h3 className="font-serif font-bold text-2xl text-charcoal-900">
              No Royal Delicacies Found
            </h3>
            <p className="text-sm text-charcoal-600 leading-relaxed">
              We couldn't find any dishes matching your current selection criteria. Try clearing your filters or exploring our other royal categories.
            </p>
            <button
              onClick={handleClearFilters}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-terracotta-500 hover:bg-terracotta-600 text-ivory-50 text-xs font-semibold uppercase tracking-wider transition-colors shadow-soft-sm"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset All Filters</span>
            </button>
          </div>
        )}
      </section>

      {/* Subtle Bottom Heritage Banner */}
      <section className="bg-charcoal-900 text-ivory-100 py-12 border-t border-charcoal-800">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 text-saffron-400 text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Purity & Preparation Standards</span>
          </div>
          <h3 className="font-serif font-bold text-2xl text-ivory-50">
            Slow Fire Cooking Guarantee
          </h3>
          <p className="text-xs sm:text-sm text-charcoal-400 leading-relaxed">
            All our breads and kebabs are freshly made to order in seasoned clay ovens. We strictly do not use artificial colorants, MSG, or palm oils. Every preparation honors centuries of royal kitchen mastery.
          </p>
        </div>
      </section>
    </main>
  );
};
