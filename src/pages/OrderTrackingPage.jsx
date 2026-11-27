import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Clock, 
  MapPin, 
  Phone, 
  ShieldCheck, 
  Sparkles, 
  CheckCircle2, 
  ArrowLeft, 
  Flame, 
  Truck, 
  ChefHat, 
  PackageCheck, 
  Home,
  RefreshCw,
  Navigation
} from 'lucide-react';
import { useOrders } from '../context/OrderContext';
import { useToast } from '../context/ToastContext';

export const OrderTrackingPage = () => {
  const { orderId } = useParams();
  const { getOrderById, advanceOrderStatus } = useOrders();
  const { showToast } = useToast();

  const order = getOrderById(orderId);

  const stages = [
    {
      id: 1,
      title: "Order Placed",
      subtitle: "Confirmed with Palace Kitchen",
      desc: "Your banquet has been transmitted to Head Bawarchi Farooq Qureshi.",
      icon: CheckCircle2
    },
    {
      id: 2,
      title: "Preparing Your Food",
      subtitle: "Slow Sigri Embers & Dum",
      desc: "Spices stone-ground, kebabs smoking, and handi curries simmering gently.",
      icon: Flame
    },
    {
      id: 3,
      title: "Ready for Pickup",
      subtitle: "Thermal Brass-Foil Packaged",
      desc: "Sealed in insulated heat-retention boxes with fresh floral ittar scent.",
      icon: PackageCheck
    },
    {
      id: 4,
      title: "Out for Delivery",
      subtitle: "Royal Carriage Dispatched",
      desc: "Captain Gurpreet Singh is en route in temperature-regulated carriage.",
      icon: Truck
    },
    {
      id: 5,
      title: "Delivered",
      subtitle: "Feast at Your Dastarkhwan",
      desc: "Delivered hot and fragrant. Relish slow dining like royalty!",
      icon: Home
    }
  ];

  const currentStatusCode = order.statusCode || 2;

  const handleAdvanceStep = () => {
    advanceOrderStatus(order.orderId);
    showToast(`Order status updated to stage ${Math.min(5, currentStatusCode + 1)}!`, 'info');
  };

  return (
    <main className="bg-ivory-100 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Link */}
        <div className="mb-6 flex items-center justify-between">
          <Link
            to="/menu"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-charcoal-600 hover:text-terracotta-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Royal Menu</span>
          </Link>

          {/* Interactive Simulation Button */}
          <button
            onClick={handleAdvanceStep}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-charcoal-900 hover:bg-charcoal-800 text-saffron-300 text-xs font-bold transition-all shadow-sm"
            title="Advance timeline step for testing demonstration"
          >
            <RefreshCw className="w-3.5 h-3.5 text-saffron-400 animate-spin" />
            <span>Simulate Next Stage (Demo)</span>
          </button>
        </div>

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between pb-8 mb-8 border-b border-ivory-300 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-terracotta-600 text-xs font-semibold uppercase tracking-widest mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Live Kitchen Dispatch Tracking</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal-900 tracking-tight">
              Order #{order.orderId}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-white px-4 py-2 rounded-2xl border border-ivory-300 shadow-soft-sm text-right">
              <span className="text-[10px] text-charcoal-400 uppercase font-semibold block">Expected Feast Time</span>
              <span className="font-serif font-bold text-base text-terracotta-600">
                {order.estimatedDeliveryTime || '35-40 mins'}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: 5-Step Visual Timeline */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Interactive Timeline Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-ivory-300 shadow-soft-lg space-y-8">
              <div className="flex items-center justify-between">
                <h3 className="font-serif font-bold text-lg text-charcoal-900">
                  Feast Preparation Timeline
                </h3>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-saffron-100 text-saffron-900 border border-saffron-300">
                  Current Status: {order.status}
                </span>
              </div>

              {/* Steps Vertical List */}
              <div className="relative pl-6 space-y-8">
                {/* Connecting track line */}
                <div className="absolute left-[29px] top-4 bottom-4 w-1 bg-ivory-200" />
                
                {/* Active progress fill line */}
                <div 
                  className="absolute left-[29px] top-4 w-1 bg-gradient-to-b from-terracotta-500 to-saffron-500 transition-all duration-700"
                  style={{
                    height: `${((currentStatusCode - 1) / (stages.length - 1)) * 100}%`
                  }}
                />

                {stages.map((stage) => {
                  const isDone = stage.id <= currentStatusCode;
                  const isCurrent = stage.id === currentStatusCode;
                  const IconComp = stage.icon;

                  return (
                    <div key={stage.id} className="relative flex items-start gap-5">
                      {/* Node Icon */}
                      <div
                        className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 z-10 transition-all duration-500 ${
                          isDone
                            ? 'bg-terracotta-500 text-white shadow-md'
                            : 'bg-ivory-100 border-2 border-ivory-300 text-charcoal-400'
                        } ${isCurrent ? 'ring-4 ring-terracotta-200 animate-pulse' : ''}`}
                      >
                        <IconComp className="w-4 h-4" />
                      </div>

                      {/* Stage info */}
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className={`font-serif font-bold text-base ${isDone ? 'text-charcoal-900' : 'text-charcoal-400'}`}>
                            {stage.id}. {stage.title}
                          </h4>
                          {isCurrent && (
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-terracotta-100 text-terracotta-700 animate-pulse">
                              In Progress
                            </span>
                          )}
                        </div>
                        <span className="text-xs font-semibold text-terracotta-600 block">
                          {stage.subtitle}
                        </span>
                        <p className="text-xs text-charcoal-500 leading-relaxed max-w-md">
                          {stage.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>

            {/* Simulated Live Route Map Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-ivory-300 shadow-soft-sm space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-ivory-200">
                <div className="flex items-center gap-2">
                  <Navigation className="w-4 h-4 text-terracotta-600" />
                  <h3 className="font-serif font-bold text-base text-charcoal-900">
                    Live Carriage Dispatch Route
                  </h3>
                </div>
                <span className="text-xs text-charcoal-500 font-medium">GPS Simulated Tracking</span>
              </div>

              {/* Visual Stylized Map Graphic */}
              <div className="relative h-48 rounded-2xl overflow-hidden bg-ivory-200/70 border border-ivory-300 p-4 flex flex-col justify-between">
                {/* Map Grid Pattern */}
                <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#151311_1px,transparent_1px)] [background-size:16px_16px]" />

                {/* Origin: The Haveli */}
                <div className="relative z-10 flex items-center gap-2.5 bg-white/90 backdrop-blur-md px-3.5 py-2 rounded-xl shadow-sm border border-ivory-300 max-w-fit">
                  <span className="w-3 h-3 rounded-full bg-terracotta-600 animate-ping" />
                  <div className="text-xs">
                    <strong className="block text-charcoal-900 font-serif">Khao Piyo Maje Karo Haveli</strong>
                    <span className="text-[10px] text-charcoal-500">Kitchen & Sigri Hearth (Civil Lines)</span>
                  </div>
                </div>

                {/* Moving Carriage Graphic */}
                <div 
                  className="relative z-10 mx-auto bg-charcoal-900 text-ivory-50 px-4 py-2 rounded-full shadow-soft-xl flex items-center gap-2 text-xs font-semibold animate-float-slow"
                  style={{ transform: `translateY(${currentStatusCode >= 4 ? '10px' : '-10px'})` }}
                >
                  <Truck className="w-4 h-4 text-saffron-400" />
                  <span>
                    {currentStatusCode >= 4 ? 'Carriage En Route (Approx 12 mins away)' : 'Carriage Waiting at Haveli Gates'}
                  </span>
                </div>

                {/* Destination */}
                <div className="relative z-10 flex items-center justify-between bg-white/90 backdrop-blur-md px-3.5 py-2 rounded-xl shadow-sm border border-ivory-300">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-emerald-600" />
                    <div className="text-xs">
                      <strong className="block text-charcoal-900 font-serif">Delivery Destination</strong>
                      <span className="text-[10px] text-charcoal-500">
                        {order.deliveryAddress?.street || 'Guest Destination Address'}
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-300">
                    Verified
                  </span>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Courier Card & Collapsible Order Details */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Courier Profile Card */}
            <div className="bg-charcoal-900 text-ivory-100 rounded-3xl p-6 sm:p-7 shadow-soft-xl space-y-5 border border-charcoal-700">
              <div className="flex items-center justify-between pb-3 border-b border-charcoal-700">
                <span className="text-xs font-bold uppercase tracking-wider text-saffron-400">
                  Assigned Royal Courier
                </span>
                <span className="text-xs text-charcoal-400">Insulated Carriage</span>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-charcoal-800 border-2 border-saffron-400/40 flex items-center justify-center text-saffron-400 font-serif font-bold text-xl shrink-0">
                  GS
                </div>
                <div>
                  <h4 className="font-serif font-bold text-base text-ivory-50">
                    {order.deliveryPartner?.name || 'Captain Gurpreet Singh'}
                  </h4>
                  <span className="text-xs text-charcoal-400 block">
                    Rating: 4.9 ★ • {order.deliveryPartner?.vehicle || 'Royal Van'}
                  </span>
                  <span className="text-[11px] text-emerald-400 font-medium block mt-0.5">
                    Temperature Tag: {order.deliveryPartner?.temperature || '68°C Hot Sealed'}
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={`tel:${order.deliveryPartner?.phone || '+919876512345'}`}
                  className="w-full py-3 rounded-full bg-saffron-500 hover:bg-saffron-600 text-charcoal-900 text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Delivery Captain</span>
                </a>
              </div>
            </div>

            {/* Order Items Breakdown Accordion */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-ivory-300 shadow-soft-sm space-y-4">
              <h4 className="font-serif font-bold text-base text-charcoal-900 pb-2 border-b border-ivory-200">
                Dishes in this Feast ({order.items?.length || 0})
              </h4>

              <div className="space-y-3 max-h-72 overflow-y-auto pr-1 divide-y divide-ivory-100">
                {order.items?.map((item, idx) => (
                  <div key={idx} className="pt-2.5 first:pt-0 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-10 h-10 object-cover rounded-lg shrink-0"
                      />
                      <div>
                        <span className="font-serif font-bold text-charcoal-900 block truncate max-w-[170px]">
                          {item.name}
                        </span>
                        <span className="text-[10px] text-charcoal-500">
                          Qty: {item.quantity} {item.portion ? `• ${item.portion.name}` : ''}
                        </span>
                      </div>
                    </div>
                    <span className="font-bold text-charcoal-900">
                      ₹{item.price * item.quantity}
                    </span>
                  </div>
                ))}
              </div>

              {/* Total Summary */}
              <div className="pt-4 border-t border-ivory-200 space-y-1.5 text-xs text-charcoal-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹{order.pricing?.subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>GST & Hospitality</span>
                  <span>₹{(order.pricing?.taxes || 0) + (order.pricing?.serviceCharge || 0)}</span>
                </div>
                {order.pricing?.discount > 0 && (
                  <div className="flex justify-between text-terracotta-600 font-semibold">
                    <span>Discount</span>
                    <span>-₹{order.pricing?.discount}</span>
                  </div>
                )}
                <div className="flex justify-between items-baseline font-serif font-bold text-base text-charcoal-900 pt-2 border-t border-ivory-200">
                  <span>Paid Total</span>
                  <span className="text-terracotta-600">₹{order.pricing?.grandTotal}</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </main>
  );
};
