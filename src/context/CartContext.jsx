import React, { createContext, useContext, useState, useEffect } from 'react';
import { useOffers } from './OfferContext';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { validateAndCalculateCoupon, recordCouponUsage } = useOffers();

  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('kpmk_cart');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const [appliedCoupon, setAppliedCoupon] = useState(() => {
    try {
      const saved = localStorage.getItem('kpmk_coupon');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });

  // Delivery vs Takeaway mode
  const [orderType, setOrderType] = useState(() => {
    try {
      const saved = localStorage.getItem('kpmk_order_type');
      return saved || 'delivery'; // 'delivery' or 'takeaway'
    } catch (e) {
      return 'delivery';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('kpmk_cart', JSON.stringify(cartItems));
    } catch (e) {
      console.error(e);
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      if (appliedCoupon) {
        localStorage.setItem('kpmk_coupon', JSON.stringify(appliedCoupon));
      } else {
        localStorage.removeItem('kpmk_coupon');
      }
    } catch (e) {
      console.error(e);
    }
  }, [appliedCoupon]);

  useEffect(() => {
    try {
      localStorage.setItem('kpmk_order_type', orderType);
    } catch (e) {
      console.error(e);
    }
  }, [orderType]);

  /**
   * Add item to cart with support for portion, addons, and customizations.
   */
  const addToCart = (item, quantity = 1, options = {}) => {
    const { portion, addons = [], customizations = [], instructions = '' } = options;

    const portionKey = portion ? portion.id : 'std';
    const addonsKey = addons.map(a => a.id).sort().join('-');
    const customKey = customizations.sort().join('-');
    const cartItemId = item.cartItemId || `${item.id}_${portionKey}_${addonsKey}_${customKey}`;

    const portionMod = portion ? (portion.priceModifier || 0) : 0;
    const addonsTotal = addons.reduce((sum, a) => sum + (a.price || 0), 0);
    const effectiveUnitPrice = item.unitPrice || (item.price + portionMod + addonsTotal);

    setCartItems(prev => {
      const existingIndex = prev.findIndex(i => i.cartItemId === cartItemId);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
          instructions: instructions || updated[existingIndex].instructions
        };
        return updated;
      } else {
        return [
          ...prev,
          {
            ...item,
            cartItemId,
            price: effectiveUnitPrice,
            basePrice: item.price,
            portion,
            addons,
            customizations,
            instructions,
            quantity
          }
        ];
      }
    });
  };

  const updateQuantity = (cartItemId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCartItems(prev =>
      prev.map(item => (item.cartItemId === cartItemId || item.id === cartItemId ? { ...item, quantity: newQuantity } : item))
    );
  };

  const removeFromCart = (cartItemId) => {
    setCartItems(prev => prev.filter(item => item.cartItemId !== cartItemId && item.id !== cartItemId));
  };

  const clearCart = () => {
    setCartItems([]);
    setAppliedCoupon(null);
  };

  const getItemQuantity = (itemId) => {
    return cartItems
      .filter(item => item.id === itemId)
      .reduce((sum, item) => sum + item.quantity, 0);
  };

  // Centralized pricing calculations
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const totalItemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  // Delivery fee rules: Free above ₹999, or ₹60 for delivery. ₹0 for takeaway.
  const isFreeDelivery = subtotal >= 999;
  const deliveryFee = subtotal === 0 || orderType === 'takeaway' ? 0 : isFreeDelivery ? 0 : 60;

  // Taxes (5% GST) & Hospitality (4% Packaging & Fragrance)
  const taxes = Math.round(subtotal * 0.05);
  const serviceCharge = subtotal > 0 ? Math.round(subtotal * 0.04) : 0;

  // Recalculate discount based on applied coupon dynamically
  let discount = 0;
  if (appliedCoupon && subtotal > 0) {
    const check = validateAndCalculateCoupon(appliedCoupon.code, subtotal, cartItems);
    if (check.success) {
      discount = check.discountAmount;
    }
  }

  const grandTotal = Math.max(0, subtotal + taxes + serviceCharge + deliveryFee - discount);

  const applyCoupon = (code, customer = null, orderCount = 0) => {
    if (subtotal === 0) {
      return { success: false, message: 'Please add dishes to your feast before applying coupons.' };
    }
    const result = validateAndCalculateCoupon(code, subtotal, cartItems, customer, orderCount);
    if (result.success) {
      setAppliedCoupon(result.coupon);
    }
    return result;
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        orderType,
        setOrderType,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        getItemQuantity,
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
        removeCoupon,
        recordCouponUsage
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
