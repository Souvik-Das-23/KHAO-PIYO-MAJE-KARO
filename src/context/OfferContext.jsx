import React, { createContext, useContext, useState, useEffect } from 'react';

const OfferContext = createContext(null);

export const INITIAL_COUPONS = [
  {
    id: 'coup-1',
    code: 'SHAHI20',
    description: '20% Royal Discount on Awadhi Specialties',
    type: 'percentage', // 'percentage' | 'fixed'
    value: 20,
    minPurchase: 800,
    maxDiscount: 400,
    expiryDate: '2026-12-31',
    usageLimit: 1000,
    usedCount: 142,
    perCustomerLimit: 3,
    isFirstOrderOnly: false,
    category: 'all', // 'all' | 'starters' | 'biryani' | 'mains'
    enabled: true
  },
  {
    id: 'coup-2',
    code: 'FIRST100',
    description: 'Flat ₹100 Welcome Gift on Your First Banquet Order',
    type: 'fixed',
    value: 100,
    minPurchase: 500,
    maxDiscount: 100,
    expiryDate: '2026-12-31',
    usageLimit: 500,
    usedCount: 88,
    perCustomerLimit: 1,
    isFirstOrderOnly: true,
    category: 'all',
    enabled: true
  },
  {
    id: 'coup-3',
    code: 'ROYALFEST',
    description: 'Grand Banquet Savings: Flat ₹250 Off on Feast orders above ₹1,499',
    type: 'fixed',
    value: 250,
    minPurchase: 1499,
    maxDiscount: 250,
    expiryDate: '2026-12-31',
    usageLimit: 300,
    usedCount: 45,
    perCustomerLimit: 2,
    isFirstOrderOnly: false,
    category: 'all',
    enabled: true
  },
  {
    id: 'coup-4',
    code: 'BIRYANI50',
    description: 'Flat ₹50 Off on Awadhi Dum Biryanis & Pulao',
    type: 'fixed',
    value: 50,
    minPurchase: 600,
    maxDiscount: 50,
    expiryDate: '2026-10-31',
    usageLimit: 200,
    usedCount: 29,
    perCustomerLimit: 5,
    isFirstOrderOnly: false,
    category: 'biryani',
    enabled: true
  }
];

export const OfferProvider = ({ children }) => {
  const [coupons, setCoupons] = useState(() => {
    try {
      const saved = localStorage.getItem('kpmk_coupons');
      return saved ? JSON.parse(saved) : INITIAL_COUPONS;
    } catch (e) {
      return INITIAL_COUPONS;
    }
  });

  // Track customer usage count: { [customerEmail_or_code]: count }
  const [customerUsage, setCustomerUsage] = useState(() => {
    try {
      const saved = localStorage.getItem('kpmk_coupon_usage');
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('kpmk_coupons', JSON.stringify(coupons));
    } catch (e) {
      console.error(e);
    }
  }, [coupons]);

  useEffect(() => {
    try {
      localStorage.setItem('kpmk_coupon_usage', JSON.stringify(customerUsage));
    } catch (e) {
      console.error(e);
    }
  }, [customerUsage]);

  /**
   * Centralized Coupon Validation & Discount Calculator
   */
  const validateAndCalculateCoupon = (code, subtotal, cartItems = [], customer = null, customerOrderCount = 0) => {
    const cleanCode = code.trim().toUpperCase();
    const coupon = coupons.find(c => c.code.toUpperCase() === cleanCode);

    if (!coupon) {
      return { success: false, message: 'Invalid promo code. Please check spelling.' };
    }

    if (!coupon.enabled) {
      return { success: false, message: 'This coupon offer has been discontinued or disabled.' };
    }

    // Expiry check
    if (coupon.expiryDate && new Date(coupon.expiryDate) < new Date(new Date().toDateString())) {
      return { success: false, message: `This coupon expired on ${coupon.expiryDate}.` };
    }

    // Min purchase check
    if (subtotal < coupon.minPurchase) {
      return {
        success: false,
        message: `Add dishes worth ₹${coupon.minPurchase - subtotal} more to unlock coupon "${coupon.code}" (Min order: ₹${coupon.minPurchase}).`
      };
    }

    // First order only check
    if (coupon.isFirstOrderOnly && customerOrderCount > 0) {
      return {
        success: false,
        message: 'This introductory coupon is reserved exclusively for first-time royal patrons.'
      };
    }

    // Total usage limit
    if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) {
      return { success: false, message: 'This coupon code has reached its maximum redemptions.' };
    }

    // Per-customer usage check
    const customerKey = customer?.email ? `${customer.email}_${coupon.code}` : null;
    if (customerKey && coupon.perCustomerLimit) {
      const usedByCustomer = customerUsage[customerKey] || 0;
      if (usedByCustomer >= coupon.perCustomerLimit) {
        return {
          success: false,
          message: `You have reached the maximum usage limit (${coupon.perCustomerLimit}x) for coupon "${coupon.code}".`
        };
      }
    }

    // Category specific calculations
    let eligibleSubtotal = subtotal;
    if (coupon.category && coupon.category !== 'all') {
      const categoryItems = cartItems.filter(item => item.category === coupon.category);
      eligibleSubtotal = categoryItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      if (eligibleSubtotal === 0) {
        return {
          success: false,
          message: `This coupon applies only to dishes in the "${coupon.category}" category.`
        };
      }
    }

    // Calculate discount
    let discountAmount = 0;
    if (coupon.type === 'percentage') {
      discountAmount = Math.round((eligibleSubtotal * coupon.value) / 100);
      if (coupon.maxDiscount) {
        discountAmount = Math.min(discountAmount, coupon.maxDiscount);
      }
    } else {
      // fixed discount
      discountAmount = Math.min(eligibleSubtotal, coupon.value);
    }

    return {
      success: true,
      coupon: {
        ...coupon,
        discountAmount
      },
      discountAmount,
      message: `Coupon "${coupon.code}" applied! You saved ₹${discountAmount}.`
    };
  };

  /**
   * Record coupon usage upon order checkout
   */
  const recordCouponUsage = (couponCode, customerEmail = null) => {
    const clean = couponCode.toUpperCase();
    setCoupons(prev =>
      prev.map(c => (c.code.toUpperCase() === clean ? { ...c, usedCount: (c.usedCount || 0) + 1 } : c))
    );

    if (customerEmail) {
      const customerKey = `${customerEmail}_${clean}`;
      setCustomerUsage(prev => ({
        ...prev,
        [customerKey]: (prev[customerKey] || 0) + 1
      }));
    }
  };

  /* ------------------- CRUD FOR ADMIN ------------------- */
  const addCoupon = (couponData) => {
    const newCoupon = {
      id: `coup-${Date.now()}`,
      code: couponData.code.trim().toUpperCase(),
      usedCount: 0,
      enabled: true,
      ...couponData
    };
    setCoupons(prev => [newCoupon, ...prev]);
    return newCoupon;
  };

  const updateCoupon = (id, fields) => {
    setCoupons(prev => prev.map(c => c.id === id ? { ...c, ...fields } : c));
  };

  const deleteCoupon = (id) => {
    setCoupons(prev => prev.filter(c => c.id !== id));
  };

  const toggleCouponStatus = (id) => {
    setCoupons(prev =>
      prev.map(c => (c.id === id ? { ...c, enabled: !c.enabled } : c))
    );
  };

  return (
    <OfferContext.Provider
      value={{
        coupons,
        validateAndCalculateCoupon,
        recordCouponUsage,
        addCoupon,
        updateCoupon,
        deleteCoupon,
        toggleCouponStatus
      }}
    >
      {children}
    </OfferContext.Provider>
  );
};

export const useOffers = () => {
  const context = useContext(OfferContext);
  if (!context) {
    throw new Error('useOffers must be used within an OfferProvider');
  }
  return context;
};
