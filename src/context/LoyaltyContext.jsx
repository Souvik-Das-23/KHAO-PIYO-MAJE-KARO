import React, { createContext, useContext, useState, useEffect } from 'react';
import { useOrders } from './OrderContext';

const LoyaltyContext = createContext(null);

export const DEFAULT_LOYALTY_RULES = {
  pointsPer100Spent: 1, // 1 point per ₹100 spent
  pointsPerRupeeDiscount: 10, // 100 points = ₹10 discount (10 points per ₹1 discount)
  minRedeemPoints: 50, // Minimum points required to redeem
  tiers: [
    { name: 'Shahi Patron', minPoints: 0, multiplier: 1.0, perks: 'Standard 1x points earn, seasonal event invites' },
    { name: 'Nawabi Connoisseur', minPoints: 250, multiplier: 1.25, perks: '1.25x points earn, complimentary Shahi Chai on visit' },
    { name: 'Maharaja Elite', minPoints: 600, multiplier: 1.5, perks: '1.5x points earn, priority table reservations, signature dessert curation' }
  ]
};

export const INITIAL_REWARD_HISTORY = [
  { id: 'rew-1', date: '2026-03-22', type: 'EARNED', points: 24, reason: 'Order #KPMK-2026-8942 Feast completion', orderId: 'KPMK-2026-8942' },
  { id: 'rew-2', date: '2026-03-20', type: 'EARNED', points: 28, reason: 'Order #KPMK-2026-8941 Feast completion', orderId: 'KPMK-2026-8941' },
  { id: 'rew-3', date: '2026-03-15', type: 'REDEEMED', points: -100, reason: 'Redeemed ₹10 discount voucher at checkout', orderId: null },
  { id: 'rew-4', date: '2026-03-01', type: 'EARNED', points: 150, reason: 'Welcome bonus upon Royal Membership joining', orderId: null }
];

export const LoyaltyProvider = ({ children }) => {
  const { orders } = useOrders();

  const [rules, setRules] = useState(() => {
    try {
      const saved = localStorage.getItem('kpmk_loyalty_rules');
      return saved ? JSON.parse(saved) : DEFAULT_LOYALTY_RULES;
    } catch (e) {
      return DEFAULT_LOYALTY_RULES;
    }
  });

  const [history, setHistory] = useState(() => {
    try {
      const saved = localStorage.getItem('kpmk_loyalty_history');
      return saved ? JSON.parse(saved) : INITIAL_REWARD_HISTORY;
    } catch (e) {
      return INITIAL_REWARD_HISTORY;
    }
  });

  // Track completed order IDs that have already been credited points to prevent duplicate earnings!
  const [creditedOrders, setCreditedOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('kpmk_loyalty_credited');
      return saved ? JSON.parse(saved) : ['KPMK-2026-8941', 'KPMK-2026-8942'];
    } catch (e) {
      return ['KPMK-2026-8941', 'KPMK-2026-8942'];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('kpmk_loyalty_rules', JSON.stringify(rules));
    } catch (e) {
      console.error(e);
    }
  }, [rules]);

  useEffect(() => {
    try {
      localStorage.setItem('kpmk_loyalty_history', JSON.stringify(history));
    } catch (e) {
      console.error(e);
    }
  }, [history]);

  useEffect(() => {
    try {
      localStorage.setItem('kpmk_loyalty_credited', JSON.stringify(creditedOrders));
    } catch (e) {
      console.error(e);
    }
  }, [creditedOrders]);

  // Calculate net active points balance from history (prevent negative)
  const currentPoints = Math.max(0, history.reduce((sum, h) => sum + (h.points || 0), 0));

  // Determine current tier based on lifetime earned points
  const lifetimeEarned = history.filter(h => h.points > 0).reduce((sum, h) => sum + h.points, 0);
  const currentTier = [...rules.tiers]
    .sort((a, b) => b.minPoints - a.minPoints)
    .find(t => lifetimeEarned >= t.minPoints) || rules.tiers[0];

  /**
   * Credit points for eligible completed order (executes strictly once per order)
   */
  const creditPointsForCompletedOrder = (order) => {
    if (!order || !order.orderId || creditedOrders.includes(order.orderId)) {
      return false;
    }

    const grandTotal = order.pricing?.grandTotal || 0;
    const basePoints = Math.floor(grandTotal / 100) * rules.pointsPer100Spent;
    const earnedPoints = Math.round(basePoints * (currentTier.multiplier || 1.0));

    if (earnedPoints > 0) {
      const record = {
        id: `rew-${Date.now()}`,
        date: new Date().toISOString().split('T')[0],
        type: 'EARNED',
        points: earnedPoints,
        reason: `Earned on Order #${order.orderId} (₹${grandTotal})`,
        orderId: order.orderId
      };
      setHistory(prev => [record, ...prev]);
    }

    setCreditedOrders(prev => [...prev, order.orderId]);
    return true;
  };

  /**
   * Redeem loyalty points for checkout discount
   * 100 points = ₹10 discount (i.e. points / rules.pointsPerRupeeDiscount)
   * Guaranteed never to drop balance below 0
   */
  const redeemPoints = (pointsToRedeem) => {
    const pts = Math.floor(Number(pointsToRedeem));
    if (pts <= 0) return { success: false, message: 'Invalid point amount' };
    if (pts > currentPoints) {
      return { success: false, message: `Insufficient points! You have ${currentPoints} points.` };
    }
    if (pts < rules.minRedeemPoints) {
      return { success: false, message: `Minimum redemption threshold is ${rules.minRedeemPoints} points.` };
    }

    const discountAmount = Math.floor(pts / rules.pointsPerRupeeDiscount);

    const record = {
      id: `rew-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      type: 'REDEEMED',
      points: -pts,
      reason: `Redeemed for ₹${discountAmount} banquet discount at checkout`,
      orderId: null
    };

    setHistory(prev => [record, ...prev]);
    return {
      success: true,
      discountAmount,
      pointsRedeemed: pts,
      message: `Successfully redeemed ${pts} points for ₹${discountAmount} off!`
    };
  };

  /**
   * Admin updates rules
   */
  const updateRules = (newRules) => {
    setRules(prev => ({ ...prev, ...newRules }));
  };

  return (
    <LoyaltyContext.Provider
      value={{
        rules,
        history,
        currentPoints,
        lifetimeEarned,
        currentTier,
        creditPointsForCompletedOrder,
        redeemPoints,
        updateRules
      }}
    >
      {children}
    </LoyaltyContext.Provider>
  );
};

export const useLoyalty = () => {
  const context = useContext(LoyaltyContext);
  if (!context) {
    throw new Error('useLoyalty must be used within a LoyaltyProvider');
  }
  return context;
};
