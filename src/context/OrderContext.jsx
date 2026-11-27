import React, { createContext, useContext, useState, useEffect } from 'react';
import { useInventory } from './InventoryContext';

const OrderContext = createContext(null);

const DEFAULT_ADDRESSES = [
  {
    id: 'addr-1',
    label: 'Home',
    recipientName: 'Maharaja Vikram',
    phone: '+91 98111 22334',
    street: '42 Heritage Lane, Civil Lines',
    landmark: 'Near Royal Clock Tower',
    city: 'New Delhi',
    pincode: '110054',
    isDefault: true
  },
  {
    id: 'addr-2',
    label: 'Office / Haveli Office',
    recipientName: 'Vikramaditya Roy',
    phone: '+91 98111 22334',
    street: 'Suite 502, Barakhamba Road, Connaught Place',
    landmark: 'Opposite British Council',
    city: 'New Delhi',
    pincode: '110001',
    isDefault: false
  }
];

export const ORDER_STATUS_MAP = {
  'Pending': { code: 1, label: 'Pending', color: 'bg-amber-100 text-amber-800 border-amber-300' },
  'Confirmed': { code: 2, label: 'Confirmed', color: 'bg-blue-100 text-blue-800 border-blue-300' },
  'Preparing': { code: 3, label: 'Preparing', color: 'bg-orange-100 text-orange-800 border-orange-300' },
  'Ready': { code: 4, label: 'Ready for Pickup', color: 'bg-purple-100 text-purple-800 border-purple-300' },
  'Out for Delivery': { code: 5, label: 'Out for Delivery', color: 'bg-indigo-100 text-indigo-800 border-indigo-300' },
  'Delivered': { code: 6, label: 'Delivered', color: 'bg-emerald-100 text-emerald-800 border-emerald-300' },
  'Cancelled': { code: 0, label: 'Cancelled', color: 'bg-rose-100 text-rose-800 border-rose-300' }
};

export const OrderProvider = ({ children }) => {
  const { deductIngredientsForOrder } = useInventory();

  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('kpmk_orders');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const [addresses, setAddresses] = useState(() => {
    try {
      const saved = localStorage.getItem('kpmk_addresses');
      return saved ? JSON.parse(saved) : DEFAULT_ADDRESSES;
    } catch (e) {
      return DEFAULT_ADDRESSES;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('kpmk_orders', JSON.stringify(orders));
    } catch (e) {
      console.error(e);
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem('kpmk_addresses', JSON.stringify(addresses));
    } catch (e) {
      console.error(e);
    }
  }, [addresses]);

  /**
   * Generates a unique royal order ID and persists the order.
   */
  const createOrder = (orderData) => {
    const timestamp = new Date();
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const orderId = `KPMK-2026-${randomSuffix}`;

    const estTime = new Date(timestamp.getTime() + 40 * 60000);
    const estTimeString = estTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newOrder = {
      orderId,
      createdAt: timestamp.toISOString(),
      estimatedDeliveryTime: estTimeString,
      status: 'Confirmed', // Default incoming order status
      statusCode: 2,
      timeline: [
        {
          stage: 'Order Placed',
          time: timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          note: 'Your feast request has been confirmed and transferred to the Royal Kitchen.',
          done: true
        },
        {
          stage: 'Preparing Your Food',
          time: 'In ~10 mins',
          note: 'Ustad Farooq and bawarchis are slow-simmering and grilling over charcoal sigris.',
          done: false
        },
        {
          stage: 'Ready for Pickup',
          time: 'In ~25 mins',
          note: 'Packaged in insulated brass-seal containers with fresh ittar seal.',
          done: false
        },
        {
          stage: 'Out for Delivery',
          time: 'In ~30 mins',
          note: 'Royal Courier Captain is on the way in a temperature-controlled carriage.',
          done: false
        },
        {
          stage: 'Delivered',
          time: estTimeString,
          note: 'Enjoy your memorable royal banquet experience!',
          done: false
        }
      ],
      deliveryPartner: {
        name: 'Captain Gurpreet Singh',
        phone: '+91 98765 12345',
        vehicle: 'Royal Temperature Van (DL 01 AB 4022)',
        rating: 4.9,
        temperature: '68°C Hot Sealed'
      },
      ...orderData
    };

    setOrders(prev => [newOrder, ...prev]);
    return newOrder;
  };

  /**
   * Universal Order Status Transition
   * Supports: 'Pending', 'Confirmed', 'Preparing', 'Ready', 'Out for Delivery', 'Delivered', 'Cancelled'
   * When status is set to 'Preparing', automatically deducts recipe ingredients (once!)
   */
  const updateOrderStatus = (orderId, newStatus, cancelReason = null) => {
    let orderToDeduct = null;

    setOrders(prev =>
      prev.map(order => {
        if (order.orderId !== orderId) return order;

        if (newStatus === 'Preparing') {
          orderToDeduct = order;
        }

        const stages = ['Order Placed', 'Preparing Your Food', 'Ready for Pickup', 'Out for Delivery', 'Delivered'];
        let statusCode = 1;
        if (newStatus === 'Confirmed' || newStatus === 'Order Placed') statusCode = 1;
        else if (newStatus === 'Preparing') statusCode = 2;
        else if (newStatus === 'Ready') statusCode = 3;
        else if (newStatus === 'Out for Delivery') statusCode = 4;
        else if (newStatus === 'Delivered') statusCode = 5;
        else if (newStatus === 'Cancelled') statusCode = 0;

        const updatedTimeline = (order.timeline || []).map((t, index) => {
          if (newStatus === 'Cancelled') return { ...t, done: false };
          if (index < statusCode) return { ...t, done: true };
          return t;
        });

        return {
          ...order,
          status: newStatus,
          statusCode,
          cancelReason: cancelReason || order.cancelReason,
          cancelledAt: newStatus === 'Cancelled' ? new Date().toISOString() : order.cancelledAt,
          timeline: updatedTimeline
        };
      })
    );

    // Trigger recipe ingredient deduction if moving to Preparing
    if (newStatus === 'Preparing') {
      const order = orders.find(o => o.orderId === orderId) || orderToDeduct;
      if (order) {
        deductIngredientsForOrder(order);
      }
    }
  };

  /**
   * Explicit cancel order helper
   */
  const cancelOrder = (orderId, reason = 'Customer request / Item out of stock') => {
    updateOrderStatus(orderId, 'Cancelled', reason);
  };

  /**
   * Advance order status (customer tracking / quick cycle simulation)
   */
  const advanceOrderStatus = (orderId) => {
    const found = orders.find(o => o.orderId === orderId);
    if (!found) return;

    const progression = ['Pending', 'Confirmed', 'Preparing', 'Ready', 'Out for Delivery', 'Delivered'];
    const currentIdx = progression.indexOf(found.status);
    if (currentIdx !== -1 && currentIdx < progression.length - 1) {
      const nextStatus = progression[currentIdx + 1];
      updateOrderStatus(orderId, nextStatus);
    }
  };

  const getOrderById = (orderId) => {
    const found = orders.find(o => o.orderId === orderId);
    if (found) return found;

    // Fallback demo order so direct URL access never breaks!
    return {
      orderId: orderId || 'KPMK-2026-DEMO',
      createdAt: new Date().toISOString(),
      estimatedDeliveryTime: '08:45 PM',
      status: 'Preparing',
      statusCode: 2,
      customer: {
        name: 'Maharaja Vikramaditya',
        phone: '+91 98111 22334',
        email: 'vikram@royaldining.com'
      },
      deliveryAddress: {
        street: '42 Heritage Lane, Civil Lines',
        landmark: 'Near Royal Clock Tower',
        city: 'New Delhi',
        pincode: '110054'
      },
      orderType: 'delivery',
      paymentMethod: 'UPI (GPay / PhonePe)',
      paymentStatus: 'Paid (Simulated)',
      items: [
        {
          id: 'item-1',
          name: 'Galouti Kebab E-Khas',
          price: 640,
          quantity: 2,
          image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
          isVeg: false,
          portion: { name: 'Regular (4 pcs, Serves 1-2)' },
          addons: [{ name: 'Warm Artisanal Sheermaal (2 pcs)', price: 95 }]
        },
        {
          id: 'item-7',
          name: 'Dal Makhani Kohinoor',
          price: 520,
          quantity: 1,
          image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
          isVeg: true,
          portion: { name: 'Clay Handi (Serves 1-2)' },
          addons: []
        }
      ],
      pricing: {
        subtotal: 1895,
        taxes: 95,
        serviceCharge: 76,
        deliveryFee: 0,
        discount: 200,
        grandTotal: 1866
      },
      timeline: [
        { stage: 'Order Placed', time: '08:05 PM', note: 'Transferred to Royal Kitchen', done: true },
        { stage: 'Preparing Your Food', time: '08:15 PM', note: 'Slow-simmering over charcoal', done: true },
        { stage: 'Ready for Pickup', time: '08:28 PM', note: 'Insulated packaging', done: false },
        { stage: 'Out for Delivery', time: '08:35 PM', note: 'Courier dispatched', done: false },
        { stage: 'Delivered', time: '08:45 PM', note: 'Enjoy feast', done: false }
      ],
      deliveryPartner: {
        name: 'Captain Gurpreet Singh',
        phone: '+91 98765 12345',
        vehicle: 'Royal Temperature Van (DL 01 AB 4022)',
        rating: 4.9,
        temperature: '68°C Hot Sealed'
      }
    };
  };

  const addAddress = (newAddr) => {
    const id = `addr-${Date.now()}`;
    setAddresses(prev => [...prev, { ...newAddr, id }]);
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        addresses,
        createOrder,
        updateOrderStatus,
        cancelOrder,
        advanceOrderStatus,
        getOrderById,
        addAddress
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrders must be used within an OrderProvider');
  }
  return context;
};
