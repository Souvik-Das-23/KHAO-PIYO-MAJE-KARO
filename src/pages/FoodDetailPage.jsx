import React, { useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Star, 
  Flame, 
  Clock, 
  ArrowLeft, 
  Plus, 
  Minus, 
  ShoppingBag, 
  Sparkles, 
  Check, 
  ShieldCheck, 
  Heart, 
  Share2,
  ChevronRight,
  Info
} from 'lucide-react';
import { useMenu } from '../context/MenuContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { FoodCard } from '../components/menu/FoodCard';

export const FoodDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { menuItems, categories } = useMenu();
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const dish = useMemo(() => {
    return menuItems.find(item => item.id === id) || menuItems[0];
  }, [id, menuItems]);

  // Options state
  const [selectedPortion, setSelectedPortion] = useState(
    dish.portionOptions?.[0] || { id: 'regular', name: 'Standard Portion', priceModifier: 0 }
  );
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [selectedCustomizations, setSelectedCustomizations] = useState([]);
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [isAddedAnim, setIsAddedAnim] = useState(false);

  // Update portion default if dish changes
  React.useEffect(() => {
    if (dish.portionOptions?.length > 0) {
      setSelectedPortion(dish.portionOptions[0]);
    }
    setSelectedAddons([]);
    setSelectedCustomizations([]);
    setSpecialInstructions('');
    setQuantity(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [dish]);

  // Dynamic price calculation
  const portionPriceModifier = selectedPortion?.priceModifier || 0;
  const addonsTotal = selectedAddons.reduce((sum, item) => sum + item.price, 0);
  const unitPrice = dish.price + portionPriceModifier + addonsTotal;
  const totalPrice = unitPrice * quantity;

  // Toggle addons
  const handleToggleAddon = (addon) => {
    setSelectedAddons(prev => {
      const exists = prev.some(a => a.id === addon.id);
      if (exists) {
        return prev.filter(a => a.id !== addon.id);
      } else {
        return [...prev, addon];
      }
    });
  };

  // Toggle customizations
  const handleToggleCustomization = (custom) => {
    setSelectedCustomizations(prev => {
      if (prev.includes(custom)) {
        return prev.filter(c => c !== custom);
      } else {
        return [...prev, custom];
      }
    });
  };

  // Handle Add to Cart
  const handleAddToCart = () => {
    addToCart(
      {
        ...dish,
        unitPrice
      },
      quantity,
      {
        portion: selectedPortion,
        addons: selectedAddons,
        customizations: selectedCustomizations,
        instructions: specialInstructions
      }
    );

    setIsAddedAnim(true);
    showToast(`Added ${quantity}x ${dish.name} to your Dastarkhwan!`);

    setTimeout(() => {
      setIsAddedAnim(false);
    }, 2000);
  };

  // Related dishes in same category
  const relatedDishes = useMemo(() => {
    if (!dish) return [];
    return (menuItems || [])
      .filter(item => item.category === dish.category && item.id !== dish.id)
      .slice(0, 3);
  }, [dish, menuItems]);

  const categoryName = categories?.find(c => c.id === dish?.category)?.name || "Menu";

  return (
    <main className="bg-ivory-100 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs text-charcoal-500 mb-6 font-medium">
          <Link to="/" className="hover:text-terracotta-600 transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3 text-charcoal-400" />
          <Link to="/menu" className="hover:text-terracotta-600 transition-colors">Royal Menu</Link>
          <ChevronRight className="w-3 h-3 text-charcoal-400" />
          <Link to={`/menu?category=${dish.category}`} className="hover:text-terracotta-600 transition-colors">
            {categoryName}
          </Link>
          <ChevronRight className="w-3 h-3 text-charcoal-400" />
          <span className="text-charcoal-900 font-semibold truncate">{dish.name}</span>
        </nav>

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-xs font-semibold text-charcoal-600 hover:text-terracotta-600 transition-colors mb-6 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Menu</span>
        </button>

        {/* Main Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Large Photography & Food Lineage */}
          <div className="lg:col-span-7 space-y-6">
            {/* Primary Large Image Frame */}
            <div className="relative rounded-3xl overflow-hidden bg-charcoal-900 shadow-soft-xl border-4 border-white aspect-[4/3] group">
              <img
                src={dish.image}
                alt={dish.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-95"
              />

              {/* Floating Badges */}
              <div className="absolute top-5 left-5 z-10 flex items-center gap-2.5">
                <span
                  className={`inline-flex items-center justify-center w-7 h-7 rounded-lg bg-white/95 backdrop-blur-md shadow-md border ${
                    dish.isVeg ? 'border-emerald-600' : 'border-red-600'
                  }`}
                  title={dish.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
                >
                  <span className={`w-3 h-3 rounded-full ${dish.isVeg ? 'bg-emerald-600' : 'bg-red-600'}`} />
                </span>

                {dish.isPopular && (
                  <span className="px-3 py-1 rounded-full bg-saffron-500 text-charcoal-900 font-bold text-xs uppercase tracking-wider shadow-sm">
                    Royal Bestseller
                  </span>
                )}

                {dish.isChefSpecial && (
                  <span className="px-3 py-1 rounded-full bg-charcoal-900 text-saffron-300 border border-charcoal-700 font-semibold text-xs uppercase tracking-wider">
                    Chef's Pride
                  </span>
                )}
              </div>

              {/* Prep time badge */}
              <div className="absolute bottom-5 left-5 bg-charcoal-900/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-charcoal-700 text-ivory-100 text-xs flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-saffron-400" />
                <span>Simmer time: <strong>{dish.prepTime}</strong></span>
              </div>
            </div>

            {/* Ingredients & Botanicals Card */}
            {dish.ingredients && (
              <div className="bg-white rounded-2xl p-6 border border-ivory-300 shadow-soft-sm space-y-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-terracotta-500" />
                  <h3 className="font-serif font-bold text-base text-charcoal-900">
                    Artisanal Botanicals & Ingredients
                  </h3>
                </div>
                <p className="text-xs text-charcoal-500 leading-relaxed">
                  Stone-ground and hand-selected by our Master Bawarchi to guarantee pristine royal aroma:
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {dish.ingredients.map((ing, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-full bg-ivory-200/80 border border-ivory-300 text-charcoal-800 text-xs font-medium"
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Nutritional Notes */}
            {dish.nutrition && (
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-white rounded-xl p-4 border border-ivory-300 text-center shadow-soft-sm">
                  <span className="block text-[11px] text-charcoal-400 uppercase font-semibold">Energy</span>
                  <span className="font-serif font-bold text-lg text-charcoal-900">{dish.nutrition.calories}</span>
                </div>
                <div className="bg-white rounded-xl p-4 border border-ivory-300 text-center shadow-soft-sm">
                  <span className="block text-[11px] text-charcoal-400 uppercase font-semibold">Protein</span>
                  <span className="font-serif font-bold text-lg text-charcoal-900">{dish.nutrition.protein}</span>
                </div>
                <div className="bg-white rounded-xl p-4 border border-ivory-300 text-center shadow-soft-sm">
                  <span className="block text-[11px] text-charcoal-400 uppercase font-semibold">Carbs</span>
                  <span className="font-serif font-bold text-lg text-charcoal-900">{dish.nutrition.carbs}</span>
                </div>
              </div>
            )}

          </div>

          {/* Right Column: Customization, Portion, Add-ons & Live Price Calculator */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Header info */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-ivory-300 shadow-soft-lg space-y-6">
              
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-charcoal-500">
                  <span className="flex items-center gap-1.5 text-saffron-600 font-bold text-sm">
                    <Star className="w-4 h-4 fill-saffron-500 text-saffron-500" />
                    {dish.rating} ({dish.reviewsCount} Patron Reviews)
                  </span>
                  <span className="flex items-center gap-1.5 font-semibold text-terracotta-600 bg-terracotta-50 px-2.5 py-1 rounded-full border border-terracotta-200">
                    <Flame className="w-3.5 h-3.5" />
                    {dish.spiceLevel} Heat
                  </span>
                </div>

                <h1 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-900 leading-tight">
                  {dish.name}
                </h1>

                <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed">
                  {dish.description}
                </p>

                {/* Base price display */}
                <div className="pt-2 flex items-baseline gap-2">
                  <span className="font-serif font-bold text-3xl text-terracotta-600">
                    ₹{unitPrice}
                  </span>
                  {portionPriceModifier > 0 || addonsTotal > 0 ? (
                    <span className="text-xs text-charcoal-400 font-medium">
                      (Base: ₹{dish.price} + Selections: ₹{portionPriceModifier + addonsTotal})
                    </span>
                  ) : (
                    <span className="text-xs text-charcoal-400 font-medium">Standard Portion</span>
                  )}
                </div>
              </div>

              {/* 1. Portion Size Options */}
              {dish.portionOptions && dish.portionOptions.length > 0 && (
                <div className="space-y-3 pt-4 border-t border-ivory-200">
                  <div className="flex items-center justify-between">
                    <label className="font-serif font-bold text-sm text-charcoal-900">
                      Select Portion Size
                    </label>
                    <span className="text-[10px] text-terracotta-600 font-semibold uppercase">Required</span>
                  </div>

                  <div className="space-y-2">
                    {dish.portionOptions.map((portion) => {
                      const isSelected = selectedPortion?.id === portion.id;
                      return (
                        <div
                          key={portion.id}
                          onClick={() => setSelectedPortion(portion)}
                          className={`flex items-center justify-between p-3.5 rounded-xl border cursor-pointer transition-all ${
                            isSelected
                              ? 'bg-terracotta-50/70 border-terracotta-500 text-charcoal-900 shadow-sm'
                              : 'bg-ivory-50 border-ivory-300 text-charcoal-700 hover:border-ivory-400'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                              isSelected ? 'border-terracotta-600' : 'border-charcoal-400'
                            }`}>
                              {isSelected && <span className="w-2 h-2 rounded-full bg-terracotta-600" />}
                            </span>
                            <span className="text-xs font-semibold">{portion.name}</span>
                          </div>
                          <span className="text-xs font-bold text-charcoal-900">
                            {portion.priceModifier > 0 ? `+₹${portion.priceModifier}` : 'Included'}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 2. Available Add-ons */}
              {dish.availableAddons && dish.availableAddons.length > 0 && (
                <div className="space-y-3 pt-4 border-t border-ivory-200">
                  <div className="flex items-center justify-between">
                    <label className="font-serif font-bold text-sm text-charcoal-900">
                      Royal Accompaniments & Add-ons
                    </label>
                    <span className="text-[10px] text-charcoal-400 font-medium">Optional</span>
                  </div>

                  <div className="space-y-2">
                    {dish.availableAddons.map((addon) => {
                      const isSelected = selectedAddons.some(a => a.id === addon.id);
                      return (
                        <div
                          key={addon.id}
                          onClick={() => handleToggleAddon(addon)}
                          className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                            isSelected
                              ? 'bg-saffron-50/80 border-saffron-500 text-charcoal-900 shadow-sm'
                              : 'bg-ivory-50 border-ivory-300 text-charcoal-700 hover:border-ivory-400'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span className={`w-4 h-4 rounded flex items-center justify-center border ${
                              isSelected ? 'bg-saffron-500 border-saffron-500 text-charcoal-900' : 'border-charcoal-400'
                            }`}>
                              {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                            </span>
                            <span className="text-xs font-medium">{addon.name}</span>
                          </div>
                          <span className="text-xs font-bold text-terracotta-600">
                            +₹{addon.price}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 3. Preparation Customizations */}
              {dish.customizationOptions && dish.customizationOptions.length > 0 && (
                <div className="space-y-3 pt-4 border-t border-ivory-200">
                  <div className="flex items-center justify-between">
                    <label className="font-serif font-bold text-sm text-charcoal-900">
                      Bespoke Cooking Preference
                    </label>
                    <span className="text-[10px] text-charcoal-400 font-medium">No Extra Charge</span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {dish.customizationOptions.map((custom, idx) => {
                      const isSelected = selectedCustomizations.includes(custom);
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleToggleCustomization(custom)}
                          className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                            isSelected
                              ? 'bg-charcoal-900 border-charcoal-900 text-ivory-100 shadow-sm'
                              : 'bg-ivory-50 border-ivory-300 text-charcoal-700 hover:border-charcoal-400'
                          }`}
                        >
                          {isSelected && '✓ '}
                          {custom}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 4. Special Instructions */}
              <div className="space-y-2 pt-4 border-t border-ivory-200">
                <label className="font-serif font-semibold text-xs text-charcoal-800 block">
                  Special Notes for Executive Bawarchi:
                </label>
                <textarea
                  value={specialInstructions}
                  onChange={(e) => setSpecialInstructions(e.target.value)}
                  placeholder="e.g. Please serve extra hot with fresh lemon slices..."
                  rows={2}
                  className="w-full px-3 py-2 text-xs bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none focus:border-terracotta-500"
                />
              </div>

              {/* 5. Quantity Stepper & Add to Cart Action */}
              <div className="pt-6 border-t border-ivory-200 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-charcoal-600">Total Calculation:</span>
                  <div className="text-right">
                    <span className="font-serif font-bold text-2xl text-charcoal-900">
                      ₹{totalPrice}
                    </span>
                    <span className="block text-[10px] text-charcoal-400">
                      (₹{unitPrice} x {quantity})
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {/* Quantity Stepper */}
                  <div className="flex items-center border border-ivory-300 rounded-full bg-ivory-100 p-1">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-8 h-8 rounded-full bg-white hover:bg-terracotta-500 hover:text-white flex items-center justify-center text-charcoal-700 transition-colors shadow-sm"
                      title="Decrease"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-4 text-sm font-bold text-charcoal-900">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-8 h-8 rounded-full bg-white hover:bg-terracotta-500 hover:text-white flex items-center justify-center text-charcoal-700 transition-colors shadow-sm"
                      title="Increase"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Add to Cart CTA */}
                  <button
                    onClick={handleAddToCart}
                    className={`flex-1 py-3.5 px-6 rounded-full text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-terracotta ${
                      isAddedAnim
                        ? 'bg-emerald-600 text-white'
                        : 'bg-terracotta-500 hover:bg-terracotta-600 text-ivory-50'
                    }`}
                  >
                    {isAddedAnim ? (
                      <>
                        <Check className="w-4 h-4 stroke-[3]" />
                        <span>Added to Dastarkhwan!</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4" />
                        <span>Add {quantity} to Platter • ₹{totalPrice}</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="text-center">
                  <span className="text-[11px] text-charcoal-400">
                    Complimentary dining setup & warm service with every banquet order.
                  </span>
                </div>
              </div>

            </div>

          </div>

        </div>

        {/* Related Dishes Carousel / Recommendations */}
        {relatedDishes.length > 0 && (
          <section className="mt-20 pt-12 border-t border-ivory-300">
            <div className="text-center max-w-xl mx-auto mb-10 space-y-2">
              <span className="text-[11px] text-terracotta-600 uppercase tracking-widest font-semibold block">
                Harmonious Pairings
              </span>
              <h3 className="font-serif font-bold text-2xl sm:text-3xl text-charcoal-900">
                You May Also Relish
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedDishes.map(rel => (
                <FoodCard key={rel.id} dish={rel} />
              ))}
            </div>
          </section>
        )}

      </div>
    </main>
  );
};
