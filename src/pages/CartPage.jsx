import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ShoppingBag, 
  Trash2, 
  Plus, 
  Minus, 
  ArrowRight, 
  ArrowLeft, 
  Sparkles, 
  Tag, 
  Check, 
  Truck, 
  Store, 
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

export const CartPage = () => {
  const navigate = useNavigate();
  const { 
    cartItems, 
    orderType, 
    setOrderType,
    updateQuantity, 
    removeFromCart, 
    clearCart,
    subtotal, 
    totalItemCount,
    deliveryFee, 
    isFreeDelivery,
    taxes, 
    serviceCharge, 
    appliedCoupon, 
    discount, 
    grandTotal, 
    applyCoupon, 
    removeCoupon 
  } = useCart();

  const { showToast } = useToast();
  const [couponCode, setCouponCode] = useState('');
  const [couponMessage, setCouponMessage] = useState(null);

  const handleApply = (e) => {
    e.preventDefault();
    if (!couponCode.trim()) return;
    const res = applyCoupon(couponCode);
    setCouponMessage(res);
    if (res.success) {
      showToast(res.message, 'success');
      setCouponCode('');
    } else {
      showToast(res.message, 'error');
    }
  };

  const handleQuickCoupon = (code) => {
    const res = applyCoupon(code);
    setCouponMessage(res);
    if (res.success) {
      showToast(res.message, 'success');
    } else {
      showToast(res.message, 'error');
    }
  };

  if (cartItems.length === 0) {
    return (
      <main className="bg-ivory-100 min-h-[75vh] flex items-center justify-center py-20 px-4">
        <div className="max-w-md w-full text-center p-8 sm:p-12 bg-white rounded-3xl border border-ivory-300 shadow-soft-xl space-y-6">
          <div className="w-20 h-20 rounded-full bg-ivory-200 text-charcoal-400 mx-auto flex items-center justify-center shadow-inner">
            <ShoppingBag className="w-10 h-10 text-charcoal-400" />
          </div>
          <div className="space-y-2">
            <h2 className="font-serif font-bold text-3xl text-charcoal-900">
              Your Platter is Empty
            </h2>
            <p className="text-sm text-charcoal-600 leading-relaxed">
              You haven't selected any royal culinary preparations yet. Explore our slow-simmered handi curries, charcoal kebabs, and saffron biryanis.
            </p>
          </div>
          <div className="pt-2">
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-terracotta-500 hover:bg-terracotta-600 text-ivory-50 text-xs font-bold uppercase tracking-wider transition-all shadow-terracotta"
            >
              <span>Explore Royal Menu</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-ivory-100 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-8 mb-8 border-b border-ivory-300 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-terracotta-600 text-xs font-semibold uppercase tracking-widest mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Review Your Banquet</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal-900 tracking-tight">
              Royal Dastarkhwan Cart
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 text-xs font-semibold text-charcoal-700 hover:text-terracotta-600 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Add More Dishes</span>
            </Link>
            <button
              onClick={clearCart}
              className="text-xs font-medium text-red-600 hover:text-red-700 hover:underline"
            >
              Clear Cart
            </button>
          </div>
        </div>

        {/* 2-Column Cart Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Cart Items List & Fulfillment Mode */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Fulfillment Mode Toggle: Delivery vs Takeaway */}
            <div className="bg-white rounded-2xl p-4 border border-ivory-300 shadow-soft-sm flex items-center gap-3">
              <button
                onClick={() => setOrderType('delivery')}
                className={`flex-1 py-3 px-4 rounded-xl flex items-center justify-center gap-2.5 text-xs font-bold uppercase tracking-wider transition-all ${
                  orderType === 'delivery'
                    ? 'bg-charcoal-900 text-ivory-50 shadow-soft-sm'
                    : 'bg-ivory-100 text-charcoal-600 hover:bg-ivory-200'
                }`}
              >
                <Truck className="w-4 h-4" />
                <span>Royal Home Delivery</span>
              </button>

              <button
                onClick={() => setOrderType('takeaway')}
                className={`flex-1 py-3 px-4 rounded-xl flex items-center justify-center gap-2.5 text-xs font-bold uppercase tracking-wider transition-all ${
                  orderType === 'takeaway'
                    ? 'bg-charcoal-900 text-ivory-50 shadow-soft-sm'
                    : 'bg-ivory-100 text-charcoal-600 hover:bg-ivory-200'
                }`}
              >
                <Store className="w-4 h-4" />
                <span>Palace Takeaway (Pickup)</span>
              </button>
            </div>

            {/* Delivery threshold reminder */}
            {orderType === 'delivery' && (
              <div className="bg-saffron-50 border border-saffron-200 rounded-xl p-3.5 flex items-center gap-3 text-xs text-saffron-900">
                <Sparkles className="w-4 h-4 text-saffron-600 shrink-0" />
                {isFreeDelivery ? (
                  <span>
                    <strong>Complimentary Royal Delivery:</strong> Your feast qualifies for free delivery!
                  </span>
                ) : (
                  <span>
                    Add dishes worth <strong>₹{999 - subtotal}</strong> more to unlock <strong>Free Royal Carriage Delivery</strong>!
                  </span>
                )}
              </div>
            )}

            {/* Selected Items Cards */}
            <div className="space-y-4">
              {cartItems.map((item) => {
                const itemKey = item.cartItemId || item.id;
                return (
                  <div
                    key={itemKey}
                    className="bg-white rounded-2xl p-4 sm:p-5 border border-ivory-300 shadow-soft-sm flex flex-col sm:flex-row gap-4 justify-between"
                  >
                    <div className="flex gap-4">
                      {/* Dish Thumbnail */}
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-xl shrink-0"
                      />

                      {/* Details */}
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`w-2 h-2 rounded-full ${item.isVeg ? 'bg-emerald-600' : 'bg-red-600'}`}
                            title={item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
                          />
                          <Link
                            to={`/menu/${item.id}`}
                            className="font-serif font-bold text-base text-charcoal-900 hover:text-terracotta-600 transition-colors"
                          >
                            {item.name}
                          </Link>
                        </div>

                        {/* Portion Tag */}
                        {item.portion && (
                          <div className="text-[11px] font-semibold text-charcoal-600 bg-ivory-200 px-2 py-0.5 rounded inline-block">
                            Portion: {item.portion.name}
                          </div>
                        )}

                        {/* Selected Addons */}
                        {item.addons && item.addons.length > 0 && (
                          <div className="text-xs text-terracotta-600">
                            + {item.addons.map(a => a.name).join(', ')}
                          </div>
                        )}

                        {/* Customizations */}
                        {item.customizations && item.customizations.length > 0 && (
                          <div className="text-[11px] text-charcoal-500 italic">
                            Pref: {item.customizations.join(', ')}
                          </div>
                        )}

                        {/* Instructions */}
                        {item.instructions && (
                          <div className="text-[11px] text-charcoal-500">
                            Note: "{item.instructions}"
                          </div>
                        )}

                        <div className="pt-1 text-xs font-semibold text-charcoal-700">
                          ₹{item.price} each
                        </div>
                      </div>
                    </div>

                    {/* Quantity Stepper & Subtotal */}
                    <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-between pt-2 sm:pt-0 border-t sm:border-t-0 border-ivory-200">
                      <button
                        onClick={() => removeFromCart(itemKey)}
                        className="text-charcoal-400 hover:text-red-600 transition-colors p-1"
                        title="Remove dish"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>

                      <div className="flex items-center gap-4">
                        {/* Stepper */}
                        <div className="flex items-center border border-ivory-300 rounded-lg bg-ivory-50 px-1 py-0.5">
                          <button
                            onClick={() => updateQuantity(itemKey, item.quantity - 1)}
                            className="p-1 hover:text-terracotta-600 transition-colors"
                            title="Decrease"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-3 text-xs font-bold text-charcoal-900">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(itemKey, item.quantity + 1)}
                            className="p-1 hover:text-terracotta-600 transition-colors"
                            title="Increase"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="font-serif font-bold text-base text-charcoal-900 sm:text-right min-w-[70px]">
                          ₹{item.price * item.quantity}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quality & Packing Assurance Note */}
            <div className="bg-white rounded-2xl p-5 border border-ivory-300 shadow-soft-sm flex items-center gap-4 text-xs text-charcoal-600">
              <div className="w-10 h-10 rounded-xl bg-terracotta-50 flex items-center justify-center text-terracotta-600 shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <p className="leading-relaxed">
                Every dish is sealed in eco-friendly brass-foil thermal boxes with an authentic clay tag, keeping your dum curries and kebabs fresh and piping hot.
              </p>
            </div>

          </div>

          {/* Right Column: Coupon Box, Financial Breakdown & Proceed to Checkout */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Promo / Coupon Box */}
            <div className="bg-white rounded-3xl p-6 border border-ivory-300 shadow-soft-md space-y-4">
              <div className="flex items-center gap-2">
                <Tag className="w-4 h-4 text-terracotta-600" />
                <h3 className="font-serif font-bold text-base text-charcoal-900">
                  Royal Coupon & Offers
                </h3>
              </div>

              <form onSubmit={handleApply} className="flex gap-2">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="Enter coupon code (e.g. SHAHI20)"
                  className="flex-1 px-4 py-2.5 text-xs font-semibold uppercase bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none focus:border-terracotta-500"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-charcoal-900 hover:bg-charcoal-800 text-ivory-50 text-xs font-bold uppercase tracking-wider rounded-xl transition-colors"
                >
                  Apply
                </button>
              </form>

              {/* Coupon shortcuts */}
              <div className="pt-2">
                <span className="text-[11px] text-charcoal-400 font-medium block mb-2">Available Coupons:</span>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleQuickCoupon('SHAHI20')}
                    className="px-3 py-1 rounded-lg border border-saffron-300 bg-saffron-50/70 hover:bg-saffron-100 text-xs text-saffron-900 font-semibold"
                  >
                    SHAHI20 (20% Off)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickCoupon('FIRST100')}
                    className="px-3 py-1 rounded-lg border border-saffron-300 bg-saffron-50/70 hover:bg-saffron-100 text-xs text-saffron-900 font-semibold"
                  >
                    FIRST100 (₹100 Off)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickCoupon('ROYALFEST')}
                    className="px-3 py-1 rounded-lg border border-saffron-300 bg-saffron-50/70 hover:bg-saffron-100 text-xs text-saffron-900 font-semibold"
                  >
                    ROYALFEST (₹250 Off)
                  </button>
                </div>
              </div>

              {appliedCoupon && (
                <div className="flex items-center justify-between p-3 rounded-xl bg-saffron-50 border border-saffron-300 text-xs text-saffron-900 font-medium">
                  <div>
                    <span>Coupon <strong>{appliedCoupon.code}</strong> applied!</span>
                    <span className="block text-[10px] text-saffron-700">{appliedCoupon.description}</span>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="text-terracotta-600 font-bold hover:underline"
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>

            {/* Bill Details Summary Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-ivory-300 shadow-soft-lg space-y-5">
              <h3 className="font-serif font-bold text-lg text-charcoal-900 pb-3 border-b border-ivory-200">
                Payment Summary
              </h3>

              <div className="space-y-2.5 text-xs text-charcoal-600">
                <div className="flex justify-between">
                  <span>Item Subtotal ({totalItemCount} dishes)</span>
                  <span className="font-semibold text-charcoal-800">₹{subtotal}</span>
                </div>

                <div className="flex justify-between">
                  <span>Taxes (5% GST)</span>
                  <span>₹{taxes}</span>
                </div>

                <div className="flex justify-between">
                  <span>Hospitality & Packaging (4%)</span>
                  <span>₹{serviceCharge}</span>
                </div>

                <div className="flex justify-between">
                  <span>Carriage Delivery Fee</span>
                  {deliveryFee === 0 ? (
                    <span className="text-emerald-700 font-bold uppercase">Free</span>
                  ) : (
                    <span>₹{deliveryFee}</span>
                  )}
                </div>

                {discount > 0 && (
                  <div className="flex justify-between text-terracotta-600 font-bold">
                    <span>Royal Coupon Savings</span>
                    <span>-₹{discount}</span>
                  </div>
                )}

                <div className="pt-3 border-t border-ivory-300 flex justify-between items-baseline text-base font-serif font-bold text-charcoal-900">
                  <span>Total Payable</span>
                  <span className="text-2xl text-terracotta-600">₹{grandTotal}</span>
                </div>
              </div>

              {/* Proceed to Checkout Button */}
              <div className="pt-3 space-y-2">
                <Link
                  to="/checkout"
                  className="w-full py-4 rounded-full bg-terracotta-500 hover:bg-terracotta-600 text-ivory-50 text-xs font-bold uppercase tracking-widest transition-all shadow-terracotta flex items-center justify-center gap-2"
                >
                  <span>Proceed to Royal Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <p className="text-[11px] text-charcoal-400 text-center">
                  Review addresses and demo payment options on the next step.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </main>
  );
};
