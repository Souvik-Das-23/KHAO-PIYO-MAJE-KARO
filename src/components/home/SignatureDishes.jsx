import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Plus, Flame, Sparkles, Check, ArrowRight } from 'lucide-react';
import { useMenu } from '../../context/MenuContext';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { Link } from 'react-router-dom';
import { CATEGORIES as FALLBACK_CATEGORIES } from '../../data/mockData';

export const SignatureDishes = () => {
  const { menuItems, categories } = useMenu();
  const displayCategories = (categories && categories.length > 0) ? categories : FALLBACK_CATEGORIES;
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const [addedItems, setAddedItems] = useState({});

  const filteredItems = selectedCategory === 'all'
    ? menuItems.slice(0, 6)
    : menuItems.filter(item => item.category === selectedCategory);

  const handleAddToCart = (e, dish) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(dish, 1);
    setAddedItems(prev => ({ ...prev, [dish.id]: true }));
    showToast(`Added ${dish.name} to your Dastarkhwan!`);

    setTimeout(() => {
      setAddedItems(prev => ({ ...prev, [dish.id]: false }));
    }, 1500);
  };

  return (
    <section className="py-20 bg-ivory-50 relative border-t border-b border-ivory-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 text-terracotta-600 text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Master Chef's Curations</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal-900 tracking-tight">
            Treasures of the Royal Hearth
          </h2>
          <p className="text-charcoal-600 text-sm sm:text-base leading-relaxed">
            Each creation is an uncompromised homage to centuries of Awadhi regal banquets, cooked strictly in small batches using pure A2 churned ghee.
          </p>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 pt-4">
            {displayCategories.slice(0, 5).map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-charcoal-900 text-ivory-50 shadow-soft-sm'
                    : 'bg-white border border-ivory-300 text-charcoal-700 hover:border-terracotta-400 hover:text-terracotta-600'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Dishes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((dish, index) => (
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white rounded-2xl overflow-hidden border border-ivory-300 shadow-soft-sm hover:shadow-soft-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Dish Image Frame */}
                <Link to={`/menu/${dish.id}`} className="block relative h-60 overflow-hidden bg-charcoal-900">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-95"
                  />
                  
                  {/* Veg / Non-Veg Indicator */}
                  <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                    <span
                      className={`inline-flex items-center justify-center w-6 h-6 rounded-md bg-white/95 backdrop-blur-md shadow-sm border ${
                        dish.isVeg ? 'border-emerald-600' : 'border-red-600'
                      }`}
                      title={dish.isVeg ? 'Pure Vegetarian' : 'Non-Vegetarian'}
                    >
                      <span className={`w-2.5 h-2.5 rounded-full ${dish.isVeg ? 'bg-emerald-600' : 'bg-red-600'}`} />
                    </span>

                    {dish.isChefSpecial && (
                      <span className="px-2.5 py-1 rounded-full bg-saffron-500 text-charcoal-900 font-bold text-[10px] uppercase tracking-wider shadow-sm">
                        Chef's Pride
                      </span>
                    )}
                  </div>

                  {/* Price Pill */}
                  <div className="absolute bottom-4 right-4 bg-charcoal-900/90 backdrop-blur-md px-3 py-1.5 rounded-full border border-charcoal-700 text-ivory-100 font-serif font-bold text-sm">
                    ₹{dish.price}
                  </div>
                </Link>

                {/* Dish Content Details */}
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between text-xs text-charcoal-500">
                    <span className="flex items-center gap-1 text-saffron-600 font-semibold">
                      <Star className="w-3.5 h-3.5 fill-saffron-500 text-saffron-500" />
                      {dish.rating} ({dish.reviewsCount})
                    </span>
                    <span className="flex items-center gap-1">
                      <Flame className="w-3.5 h-3.5 text-terracotta-500" />
                      {dish.spiceLevel} Spice
                    </span>
                  </div>

                  <Link to={`/menu/${dish.id}`} className="block">
                    <h3 className="font-serif font-bold text-xl text-charcoal-900 group-hover:text-terracotta-600 transition-colors">
                      {dish.name}
                    </h3>
                  </Link>

                  <p className="text-xs sm:text-sm text-charcoal-600 line-clamp-2 leading-relaxed">
                    {dish.shortDescription}
                  </p>
                </div>
              </div>

              {/* Bottom Action: Add to Cart */}
              <div className="p-6 pt-0 border-t border-ivory-200 mt-2 flex items-center justify-between">
                <Link
                  to={`/menu/${dish.id}`}
                  className="text-xs font-semibold text-terracotta-600 hover:text-terracotta-700 flex items-center gap-1"
                >
                  <span>Details</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>

                <button
                  onClick={(e) => handleAddToCart(e, dish)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all ${
                    addedItems[dish.id]
                      ? 'bg-emerald-600 text-white shadow-soft-sm'
                      : 'bg-ivory-200 hover:bg-terracotta-500 hover:text-white text-charcoal-800'
                  }`}
                >
                  {addedItems[dish.id] ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Added</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Dish</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View Full Menu Banner Link */}
        <div className="mt-14 text-center">
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-charcoal-900 hover:bg-charcoal-800 text-ivory-100 text-xs font-semibold uppercase tracking-widest transition-all shadow-soft-md hover:shadow-soft-xl group"
          >
            <span>Explore Full Royal Dastarkhwan</span>
            <ArrowRight className="w-4 h-4 text-saffron-400 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

      </div>
    </section>
  );
};
