import React, { useState, useEffect, useMemo } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { useOrders } from '../../context/OrderContext';
import { useToast } from '../../context/ToastContext';
import { HISTORICAL_ORDERS } from '../../data/adminMockData';
import { 
  Flame, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  Volume2, 
  ChefHat, 
  Timer, 
  Sparkles,
  ShoppingBag,
  BellRing
} from 'lucide-react';

export const AdminKitchenPage = () => {
  const { orders: liveOrders, updateOrderStatus } = useOrders();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState('active'); // 'active', 'all', 'ready'
  const [currentTime, setCurrentTime] = useState(Date.now());

  // Update timer every 10 seconds for live elapsed calculation
  useEffect(() => {
    const interval = setInterval(() => setCurrentTime(Date.now()), 10000);
    return () => clearInterval(interval);
  }, []);

  const allOrders = useMemo(() => {
    const liveIds = new Set(liveOrders.map(o => o.orderId));
    const historyFiltered = HISTORICAL_ORDERS.filter(o => !liveIds.has(o.orderId));
    return [...liveOrders, ...historyFiltered];
  }, [liveOrders]);

  // Kitchen orders: focuses on Pending, Confirmed, Preparing, and Ready orders
  const kitchenOrders = useMemo(() => {
    return allOrders.filter(order => {
      const st = order.status;
      if (st === 'Cancelled' || st === 'Delivered') return false;

      if (activeTab === 'active') {
        return st === 'Confirmed' || st === 'Pending' || st === 'Preparing' || st === 'Preparing Your Food';
      }
      if (activeTab === 'ready') {
        return st === 'Ready' || st === 'Ready for Pickup';
      }
      return true; // 'all'
    });
  }, [allOrders, activeTab]);

  const getElapsedTimeMinutes = (createdAt) => {
    const diffMs = currentTime - new Date(createdAt).getTime();
    return Math.max(1, Math.floor(diffMs / 60000));
  };

  const handleMarkPreparing = (orderId) => {
    updateOrderStatus(orderId, 'Preparing');
    showToast(`Order #${orderId} marked as PREPARING (Ingredients deducted)`, 'success');
  };

  const handleMarkReady = (orderId) => {
    updateOrderStatus(orderId, 'Ready');
    showToast(`Order #${orderId} marked as READY FOR PICKUP!`, 'success');
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* KDS Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-ivory-300 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-charcoal-900 text-saffron-400 flex items-center justify-center shadow-md">
              <ChefHat className="w-6 h-6" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-terracotta-600">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Live Kitchen Display System (KDS)</span>
              </div>
              <h1 className="font-serif font-bold text-2xl sm:text-3xl text-charcoal-900 tracking-tight">
                Royal Bawarchikhana Screen
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('active')}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors ${
                activeTab === 'active'
                  ? 'bg-charcoal-900 text-ivory-50 shadow-md'
                  : 'bg-ivory-200 text-charcoal-700 hover:bg-ivory-300'
              }`}
            >
              Active Kitchen ({allOrders.filter(o => ['Confirmed', 'Pending', 'Preparing', 'Preparing Your Food'].includes(o.status)).length})
            </button>
            <button
              onClick={() => setActiveTab('ready')}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors ${
                activeTab === 'ready'
                  ? 'bg-charcoal-900 text-ivory-50 shadow-md'
                  : 'bg-ivory-200 text-charcoal-700 hover:bg-ivory-300'
              }`}
            >
              Ready for Pickup ({allOrders.filter(o => ['Ready', 'Ready for Pickup'].includes(o.status)).length})
            </button>
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors ${
                activeTab === 'all'
                  ? 'bg-charcoal-900 text-ivory-50 shadow-md'
                  : 'bg-ivory-200 text-charcoal-700 hover:bg-ivory-300'
              }`}
            >
              All Open
            </button>
          </div>
        </div>

        {/* Orders Grid (High-Contrast Tablet / Kitchen Friendly) */}
        {kitchenOrders.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-ivory-300 shadow-soft-sm space-y-3">
            <ChefHat className="w-12 h-12 text-charcoal-300 mx-auto" />
            <h3 className="font-serif font-bold text-xl text-charcoal-800">Bawarchikhana is Clear!</h3>
            <p className="text-xs text-charcoal-500 max-w-sm mx-auto">
              No pending food preparation tasks at this moment. New incoming orders will alert automatically.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {kitchenOrders.map((order) => {
              const elapsedMinutes = getElapsedTimeMinutes(order.createdAt);
              const isUrgent = elapsedMinutes > 20;
              const isPreparing = order.status === 'Preparing' || order.status === 'Preparing Your Food';
              const isReady = order.status === 'Ready' || order.status === 'Ready for Pickup';

              return (
                <div
                  key={order.orderId}
                  className={`flex flex-col justify-between rounded-3xl border-2 transition-all shadow-md overflow-hidden ${
                    isUrgent
                      ? 'bg-rose-50/70 border-rose-400'
                      : isPreparing
                      ? 'bg-amber-50/70 border-amber-400'
                      : isReady
                      ? 'bg-emerald-50/70 border-emerald-400'
                      : 'bg-white border-charcoal-200'
                  }`}
                >
                  {/* Card Header */}
                  <div className={`p-4 flex items-center justify-between border-b ${
                    isUrgent ? 'bg-rose-100/70 border-rose-300 text-rose-950' : 'bg-charcoal-900 text-ivory-50'
                  }`}>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-sm tracking-tight">{order.orderId}</span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider bg-terracotta-500 text-white">
                          {order.orderType || 'Delivery'}
                        </span>
                      </div>
                      <span className="text-xs opacity-80 block mt-0.5">
                        Patron: {order.customer?.name || 'Guest Diner'}
                      </span>
                    </div>

                    {/* Timer Widget */}
                    <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-xs font-bold ${
                      isUrgent ? 'bg-rose-600 text-white animate-pulse' : 'bg-charcoal-800 text-saffron-300'
                    }`}>
                      <Timer className="w-4 h-4" />
                      <span>{elapsedMinutes}m ago</span>
                    </div>
                  </div>

                  {/* Food Items & Customizations */}
                  <div className="p-5 space-y-4 flex-1">
                    <div className="space-y-3">
                      {order.items?.map((item, idx) => (
                        <div key={idx} className="pb-2 border-b border-charcoal-100 last:border-0 last:pb-0">
                          <div className="flex items-start justify-between gap-2">
                            <span className="font-bold text-sm text-charcoal-900">
                              <span className="inline-block w-6 text-terracotta-600 font-black">{item.quantity}x</span>
                              {item.name}
                            </span>
                            <span className="text-[11px] font-semibold text-charcoal-500 uppercase">
                              {item.isVeg ? 'VEG' : 'NON-VEG'}
                            </span>
                          </div>

                          {/* Portions & Addons */}
                          {item.portion?.name && (
                            <div className="text-xs text-charcoal-600 pl-6 mt-0.5 font-medium">
                              • Portion: {item.portion.name}
                            </div>
                          )}
                          {item.addons && item.addons.length > 0 && (
                            <div className="text-xs text-terracotta-700 pl-6 font-medium">
                              • Add-ons: {item.addons.map(a => a.name).join(', ')}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Order Special Notes */}
                    {order.deliveryInstructions && (
                      <div className="p-3 rounded-2xl bg-ivory-100 border border-ivory-300 text-xs text-charcoal-800">
                        <span className="font-bold block text-terracotta-700 mb-0.5">Chef Instructions:</span>
                        {order.deliveryInstructions}
                      </div>
                    )}
                  </div>

                  {/* Action Buttons for Kitchen Crew */}
                  <div className="p-4 bg-white/80 border-t border-charcoal-200 flex gap-2">
                    {!isPreparing && !isReady && (
                      <button
                        onClick={() => handleMarkPreparing(order.orderId)}
                        className="flex-1 py-3 px-4 rounded-2xl bg-amber-500 hover:bg-amber-600 text-charcoal-950 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-colors"
                      >
                        <Flame className="w-4 h-4" />
                        <span>Start Preparing</span>
                      </button>
                    )}

                    {isPreparing && (
                      <button
                        onClick={() => handleMarkReady(order.orderId)}
                        className="flex-1 py-3 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-colors"
                      >
                        <CheckCircle className="w-4 h-4" />
                        <span>Mark Dish Ready</span>
                      </button>
                    )}

                    {isReady && (
                      <div className="flex-1 py-2.5 px-4 rounded-2xl bg-emerald-100 text-emerald-800 font-bold text-xs uppercase tracking-wider text-center flex items-center justify-center gap-1.5">
                        <CheckCircle className="w-4 h-4" />
                        <span>Ready at Dispatch Counter</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AdminLayout>
  );
};
