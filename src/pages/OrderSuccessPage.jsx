import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  CheckCircle2, 
  Clock, 
  MapPin, 
  Truck, 
  Store, 
  ArrowRight, 
  ShoppingBag, 
  Sparkles, 
  Phone, 
  Receipt,
  Printer
} from 'lucide-react';
import { useOrders } from '../context/OrderContext';

export const OrderSuccessPage = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { getOrderById } = useOrders();

  const order = getOrderById(orderId);

  return (
    <main className="bg-ivory-100 min-h-screen py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        
        {/* Animated Celebration Card */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-ivory-300 shadow-soft-xl text-center space-y-6">
          
          {/* Animated check insignia */}
          <div className="relative mx-auto w-24 h-24">
            <div className="absolute inset-0 rounded-full bg-emerald-100 animate-ping opacity-25" />
            <div className="relative w-24 h-24 rounded-full bg-emerald-50 border-2 border-emerald-500 flex items-center justify-center text-emerald-600 shadow-soft-md">
              <CheckCircle2 className="w-12 h-12 stroke-[2.5]" />
            </div>
          </div>

          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-saffron-50 border border-saffron-300 text-saffron-900 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-saffron-500" />
              <span>Royal Banquet Confirmed</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal-900">
              Shahi Daawat In Motion!
            </h1>
            <p className="text-sm text-charcoal-600 max-w-md mx-auto leading-relaxed">
              Thank you, <strong>{order.customer?.name}</strong>. Your royal order has been accepted by Head Bawarchi Farooq Qureshi and is now being prepared over charcoal embers.
            </p>
          </div>

          {/* Key Reference Pill */}
          <div className="bg-ivory-100 border border-ivory-300 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <div>
              <span className="text-charcoal-400 block font-medium">Order Identification</span>
              <strong className="font-mono text-base text-charcoal-900 tracking-wider">
                #{order.orderId}
              </strong>
            </div>

            <div className="flex items-center gap-2 text-saffron-800 bg-saffron-100/60 px-3.5 py-1.5 rounded-full font-semibold">
              <Clock className="w-4 h-4 text-saffron-600" />
              <span>Estimated Feast Time: ~<strong>{order.estimatedDeliveryTime}</strong></span>
            </div>
          </div>

          {/* Action CTAs: Track Order vs Continue */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              to={`/track-order/${order.orderId}`}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-terracotta-500 hover:bg-terracotta-600 text-ivory-50 text-xs font-bold uppercase tracking-wider transition-all shadow-terracotta flex items-center justify-center gap-2"
            >
              <Truck className="w-4 h-4" />
              <span>Track Royal Carriage Live</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/menu"
              className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-ivory-200 hover:bg-ivory-300 text-charcoal-800 text-xs font-bold uppercase tracking-wider transition-colors"
            >
              Browse Full Menu
            </Link>
          </div>

          {/* Itemized Order Receipt Card */}
          <div className="text-left pt-6 border-t border-ivory-200 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-serif font-bold text-base text-charcoal-900 flex items-center gap-2">
                <Receipt className="w-4 h-4 text-terracotta-600" />
                <span>Banquet Order Summary</span>
              </h3>
              <button
                onClick={() => window.print()}
                className="text-xs text-charcoal-500 hover:text-charcoal-800 flex items-center gap-1"
                title="Print Receipt"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Bill</span>
              </button>
            </div>

            {/* Dishes list */}
            <div className="divide-y divide-ivory-200 border border-ivory-300 rounded-2xl p-4 bg-ivory-50/50 space-y-3">
              {order.items?.map((item, idx) => (
                <div key={idx} className="pt-2.5 first:pt-0 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-12 object-cover rounded-lg shrink-0"
                    />
                    <div>
                      <h4 className="font-serif font-bold text-sm text-charcoal-900">
                        {item.name}
                      </h4>
                      <span className="text-[11px] text-charcoal-500 block">
                        Qty: {item.quantity} {item.portion ? `• ${item.portion.name}` : ''}
                      </span>
                      {item.addons && item.addons.length > 0 && (
                        <span className="text-[10px] text-terracotta-600 block">
                          + {item.addons.map(a => a.name).join(', ')}
                        </span>
                      )}
                    </div>
                  </div>
                  <span className="font-bold text-sm text-charcoal-900">
                    ₹{item.price * item.quantity}
                  </span>
                </div>
              ))}
            </div>

            {/* Price breakup */}
            <div className="bg-ivory-50 rounded-2xl p-4 border border-ivory-300 space-y-2 text-xs text-charcoal-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-charcoal-800">₹{order.pricing?.subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Taxes (5% GST)</span>
                <span>₹{order.pricing?.taxes}</span>
              </div>
              <div className="flex justify-between">
                <span>Packaging & Fragrance Seal (4%)</span>
                <span>₹{order.pricing?.serviceCharge}</span>
              </div>
              <div className="flex justify-between">
                <span>Carriage Delivery</span>
                <span>
                  {order.pricing?.deliveryFee === 0 ? 'FREE' : `₹${order.pricing?.deliveryFee}`}
                </span>
              </div>
              {order.pricing?.discount > 0 && (
                <div className="flex justify-between text-terracotta-600 font-bold">
                  <span>Royal Coupon Discount</span>
                  <span>-₹{order.pricing?.discount}</span>
                </div>
              )}
              <div className="pt-2 border-t border-ivory-300 flex justify-between items-baseline font-serif font-bold text-base text-charcoal-900">
                <span>Grand Total</span>
                <span className="text-xl text-terracotta-600">₹{order.pricing?.grandTotal}</span>
              </div>
            </div>

            {/* Destination & Payment Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-2">
              <div className="p-4 rounded-xl bg-ivory-50 border border-ivory-300 space-y-1">
                <span className="text-charcoal-400 font-semibold uppercase text-[10px] block">
                  Delivery Destination
                </span>
                {order.orderType === 'delivery' && order.deliveryAddress ? (
                  <>
                    <p className="font-medium text-charcoal-800 leading-snug">
                      {order.deliveryAddress.street}, {order.deliveryAddress.landmark}
                    </p>
                    <span className="text-charcoal-500 block">
                      {order.deliveryAddress.city} - PIN: {order.deliveryAddress.pincode}
                    </span>
                  </>
                ) : (
                  <p className="font-medium text-charcoal-800">
                    Palace Takeaway: Khao Piyo Maje Karo Haveli, Civil Lines
                  </p>
                )}
              </div>

              <div className="p-4 rounded-xl bg-ivory-50 border border-ivory-300 space-y-1">
                <span className="text-charcoal-400 font-semibold uppercase text-[10px] block">
                  Simulated Payment Method
                </span>
                <p className="font-medium text-charcoal-800">
                  {order.paymentMethod}
                </p>
                <span className="text-emerald-700 font-semibold block text-[11px]">
                  Status: {order.paymentStatus}
                </span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </main>
  );
};
