import React from 'react';
import { X, Plus, Minus, Trash2, ArrowRight, Sparkles, Tag, ShoppingBag, Truck } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { Link } from 'react-router-dom';

export const CartDrawer = ({ isOpen, onClose }) => {
  const { 
    cartItems, 
    updateQuantity, 
    removeFromCart, 
    subtotal, 
    deliveryFee,
    taxes, 
    serviceCharge, 
    discount, 
    grandTotal, 
    appliedCoupon, 
    applyCoupon, 
    removeCoupon,
    clearCart 
  } = useCart();

  const [couponInput, setCouponInput] = React.useState('');
  const [couponMsg, setCouponMsg] = React.useState(null);

  if (!isOpen) return null;

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (!couponInput) return;
    const res = applyCoupon(couponInput);
    setCouponMsg(res);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-charcoal-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-ivory-100 shadow-2xl flex flex-col border-l border-ivory-300">
          {/* Header */}
          <div className="p-5 border-b border-ivory-200 bg-ivory-50 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-terracotta-600" />
              <h3 className="font-serif font-bold text-lg text-charcoal-900">
                Your Royal Dastarkhwan
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-ivory-200 text-charcoal-500 hover:text-charcoal-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart items list */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cartItems.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-ivory-200 flex items-center justify-center text-charcoal-400">
                  <ShoppingBag className="w-8 h-8 text-charcoal-400" />
                </div>
                <h4 className="font-serif font-semibold text-lg text-charcoal-800">
                  Your platter is currently empty
                </h4>
                <p className="text-sm text-charcoal-500 max-w-xs mx-auto">
                  Add signature charcoal kebabs, slow-simmered curries, or saffron dum biryani to start your feast.
                </p>
                <Link
                  to="/menu"
                  onClick={onClose}
                  className="inline-block mt-2 px-5 py-2.5 rounded-full bg-terracotta-500 hover:bg-terracotta-600 text-ivory-50 text-xs font-semibold uppercase tracking-wider transition-colors shadow-soft-sm"
                >
                  Explore Royal Menu
                </Link>
              </div>
            ) : (
              cartItems.map(item => {
                const itemKey = item.cartItemId || item.id;
                return (
                  <div 
                    key={itemKey}
                    className="flex gap-3 p-3 bg-white rounded-xl border border-ivory-300 shadow-soft-sm hover:shadow-soft-md transition-shadow"
                  >
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-20 h-20 object-cover rounded-lg shrink-0"
                    />
                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span 
                              className={`w-2 h-2 rounded-full ${item.isVeg ? 'bg-emerald-600' : 'bg-red-600'}`} 
                              title={item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
                            />
                            <h5 className="font-serif font-bold text-sm text-charcoal-900 leading-tight">
                              {item.name}
                            </h5>
                          </div>
                          
                          {/* Portion Badge if chosen */}
                          {item.portion && (
                            <span className="text-[10px] font-semibold text-charcoal-600 bg-ivory-200 px-1.5 py-0.5 rounded mt-1 inline-block">
                              {item.portion.name.split('(')[0]}
                            </span>
                          )}

                          {/* Selected Addons */}
                          {item.addons && item.addons.length > 0 && (
                            <div className="text-[10px] text-terracotta-600 mt-0.5">
                              + {item.addons.map(a => a.name).join(', ')}
                            </div>
                          )}

                          <span className="text-xs font-medium text-terracotta-600 mt-1 block">
                            ₹{item.price} each
                          </span>
                        </div>
                        <button 
                          onClick={() => removeFromCart(itemKey)}
                          className="text-charcoal-400 hover:text-red-600 transition-colors p-1"
                          title="Remove dish"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        {/* Quantity stepper */}
                        <div className="flex items-center border border-ivory-300 rounded-lg bg-ivory-50 px-1 py-0.5">
                          <button
                            onClick={() => updateQuantity(itemKey, item.quantity - 1)}
                            className="p-1 hover:text-terracotta-600 transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 text-xs font-bold text-charcoal-800">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(itemKey, item.quantity + 1)}
                            className="p-1 hover:text-terracotta-600 transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="font-bold text-sm text-charcoal-900">
                          ₹{item.price * item.quantity}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer summary & checkout */}
          {cartItems.length > 0 && (
            <div className="p-5 border-t border-ivory-300 bg-ivory-50 space-y-4">
              {/* Promo code form */}
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 absolute left-3 top-3 text-charcoal-400" />
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Coupon (e.g. SHAHI20)"
                    className="w-full pl-8 pr-3 py-2 text-xs uppercase font-medium bg-white border border-ivory-300 rounded-lg focus:outline-none focus:border-terracotta-500"
                  />
                </div>
                <button
                  type="submit"
                  className="px-3.5 py-2 bg-charcoal-800 hover:bg-charcoal-900 text-ivory-100 text-xs font-semibold rounded-lg transition-colors"
                >
                  Apply
                </button>
              </form>

              {appliedCoupon && (
                <div className="flex items-center justify-between bg-saffron-50 border border-saffron-200 px-3 py-1.5 rounded-lg text-xs text-saffron-900">
                  <span className="font-medium">Coupon <strong>{appliedCoupon.code}</strong> applied (-₹{discount})</span>
                  <button onClick={removeCoupon} className="text-terracotta-600 font-bold hover:underline">
                    Remove
                  </button>
                </div>
              )}

              {couponMsg && !appliedCoupon && (
                <div className="text-xs text-red-600">
                  {couponMsg.message}
                </div>
              )}

              {/* Price breakup */}
              <div className="space-y-1.5 text-xs text-charcoal-600 border-t border-ivory-200 pt-3">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-medium text-charcoal-800">₹{subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>Taxes (5% GST)</span>
                  <span>₹{taxes}</span>
                </div>
                <div className="flex justify-between">
                  <span>Hospitality & Packaging</span>
                  <span>₹{serviceCharge}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-terracotta-600 font-medium">
                    <span>Discount</span>
                    <span>-₹{discount}</span>
                  </div>
                )}
                <div className="flex justify-between text-base font-serif font-bold text-charcoal-900 pt-2 border-t border-ivory-300">
                  <span>Grand Total</span>
                  <span className="text-terracotta-600">₹{grandTotal}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-2">
                <Link
                  to="/checkout"
                  onClick={onClose}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-terracotta-500 hover:bg-terracotta-600 text-ivory-50 text-xs font-semibold uppercase tracking-wider transition-all shadow-terracotta"
                >
                  <span>Proceed to Royal Feast</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <div className="flex items-center justify-between text-[11px] pt-1">
                  <Link
                    to="/cart"
                    onClick={onClose}
                    className="text-charcoal-700 hover:text-terracotta-600 font-semibold"
                  >
                    View Full Cart Page →
                  </Link>
                  <button
                    onClick={clearCart}
                    className="text-charcoal-400 hover:text-charcoal-600"
                  >
                    Clear Dastarkhwan
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
