import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Plus, Minus, Flame, ArrowRight, Check } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';

export const FoodCard = ({ dish }) => {
  const { addToCart, updateQuantity, getItemQuantity } = useCart();
  const { showToast } = useToast();

  const currentQty = getItemQuantity(dish.id);

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(dish, 1);
    showToast(`Added ${dish.name} to your Dastarkhwan!`);
  };

  const handleIncrement = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(dish, 1);
  };

  const handleDecrement = (e) => {
    e.preventDefault();
    e.stopPropagation();
    updateQuantity(dish.id, currentQty - 1);
  };

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-ivory-300 shadow-soft-sm hover:shadow-soft-xl transition-all duration-300 flex flex-col justify-between">
      <div>
        {/* Dish Image Frame with Link to Detail Page */}
        <Link to={`/menu/${dish.id}`} className="block relative h-52 sm:h-56 overflow-hidden bg-charcoal-900">
          <img
            src={dish.image}
            alt={dish.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-95"
          />

          {/* Badges Overlay */}
          <div className="absolute top-3.5 left-3.5 z-10 flex items-center gap-2">
            {/* Veg / Non-Veg Indicator */}
            <span
              className={`inline-flex items-center justify-center w-5 h-5 rounded-md bg-white/95 backdrop-blur-md shadow-sm border ${
                dish.isVeg ? 'border-emerald-600' : 'border-red-600'
              }`}
              title={dish.isVeg ? 'Pure Vegetarian' : 'Non-Vegetarian'}
            >
              <span className={`w-2 h-2 rounded-full ${dish.isVeg ? 'bg-emerald-600' : 'bg-red-600'}`} />
            </span>

            {dish.isPopular && (
              <span className="px-2 py-0.5 rounded-full bg-saffron-500 text-charcoal-900 font-bold text-[10px] uppercase tracking-wider shadow-sm">
                Bestseller
              </span>
            )}

            {dish.isChefSpecial && !dish.isPopular && (
              <span className="px-2 py-0.5 rounded-full bg-charcoal-900 text-saffron-300 border border-charcoal-700 font-semibold text-[10px] uppercase tracking-wider">
                Chef's Pick
              </span>
            )}
          </div>

          {/* Price pill */}
          <div className="absolute bottom-3 right-3 bg-charcoal-900/90 backdrop-blur-md px-3 py-1 rounded-full border border-charcoal-700 text-ivory-100 font-serif font-bold text-sm shadow-md">
            ₹{dish.price}
          </div>
        </Link>

        {/* Content details */}
        <div className="p-5 space-y-2.5">
          <div className="flex items-center justify-between text-xs text-charcoal-500">
            <span className="flex items-center gap-1 text-saffron-600 font-semibold">
              <Star className="w-3.5 h-3.5 fill-saffron-500 text-saffron-500" />
              {dish.rating} ({dish.reviewsCount})
            </span>
            <span className="flex items-center gap-1">
              <Flame className="w-3 h-3 text-terracotta-500" />
              {dish.spiceLevel}
            </span>
          </div>

          <Link to={`/menu/${dish.id}`} className="block">
            <h3 className="font-serif font-bold text-lg text-charcoal-900 group-hover:text-terracotta-600 transition-colors leading-snug">
              {dish.name}
            </h3>
          </Link>

          <p className="text-xs text-charcoal-600 line-clamp-2 leading-relaxed">
            {dish.shortDescription}
          </p>
        </div>
      </div>

      {/* Bottom Action Footer */}
      <div className="p-5 pt-0 border-t border-ivory-200 mt-2 flex items-center justify-between gap-3">
        <Link
          to={`/menu/${dish.id}`}
          className="text-xs font-semibold text-terracotta-600 hover:text-terracotta-700 inline-flex items-center gap-1 group/link"
        >
          <span>Details & Customize</span>
          <ArrowRight className="w-3 h-3 group-hover/link:translate-x-0.5 transition-transform" />
        </Link>

        {/* Cart controls */}
        {currentQty > 0 ? (
          <div className="flex items-center border border-terracotta-400 rounded-lg bg-terracotta-50 px-1 py-0.5">
            <button
              onClick={handleDecrement}
              className="p-1 hover:text-terracotta-700 text-terracotta-600 transition-colors"
              title="Decrease quantity"
            >
              <Minus className="w-3 h-3" />
            </button>
            <span className="px-2 text-xs font-bold text-terracotta-800">
              {currentQty}
            </span>
            <button
              onClick={handleIncrement}
              className="p-1 hover:text-terracotta-700 text-terracotta-600 transition-colors"
              title="Increase quantity"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>
        ) : (
          <button
            onClick={handleQuickAdd}
            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-ivory-200 hover:bg-terracotta-500 hover:text-white text-charcoal-800 text-xs font-semibold uppercase tracking-wider transition-all shadow-soft-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        )}
      </div>
    </div>
  );
};
