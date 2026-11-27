import React, { useState } from 'react';
import { useLoyalty } from '../../context/LoyaltyContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { 
  Award, 
  Sparkles, 
  Coins, 
  Gift, 
  History, 
  ChevronRight, 
  CheckCircle2, 
  TrendingUp,
  ShieldCheck,
  Star
} from 'lucide-react';

export const CustomerRewardsTab = () => {
  const { currentPoints, lifetimeEarned, currentTier, rules, history, redeemPoints } = useLoyalty();
  const { showToast } = useToast();

  const [redeemInput, setRedeemInput] = useState(100);
  const [redeemSuccess, setRedeemSuccess] = useState(null);

  const handleRedeem = (e) => {
    e.preventDefault();
    const res = redeemPoints(redeemInput);
    if (res.success) {
      showToast(res.message, 'success');
      setRedeemSuccess(res);
    } else {
      showToast(res.message, 'error');
    }
  };

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-charcoal-900 via-charcoal-800 to-terracotta-900 rounded-3xl p-6 sm:p-8 text-ivory-50 shadow-soft-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-saffron-400/20 text-saffron-300 text-xs font-bold uppercase tracking-wider border border-saffron-400/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{currentTier.name} Status</span>
          </div>
          <h2 className="font-serif font-bold text-2xl sm:text-3xl text-ivory-50">
            Royal Rewards & Shahi Points
          </h2>
          <p className="text-xs text-charcoal-300 max-w-md">
            Earn 1 point per ₹100 spent on all feast orders. Redeem directly for instant banquet discounts at checkout!
          </p>
        </div>

        {/* Balance Card */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20 text-center min-w-[200px]">
          <span className="text-[10px] text-saffron-300 uppercase tracking-widest font-bold block">
            Available Points
          </span>
          <div className="font-serif font-bold text-4xl text-saffron-400 mt-1">
            {currentPoints}
          </div>
          <span className="text-[11px] text-ivory-200 mt-1 block">
            Worth ₹{Math.floor(currentPoints / rules.pointsPerRupeeDiscount)} in Banquet Discounts
          </span>
        </div>
      </div>

      {/* Tier Progression */}
      <div className="bg-white rounded-3xl p-6 border border-ivory-300 shadow-soft-sm space-y-4">
        <h3 className="font-serif font-bold text-lg text-charcoal-900">Your Tier Privileges</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {rules.tiers.map((tier) => {
            const isCurrent = currentTier.name === tier.name;
            return (
              <div
                key={tier.name}
                className={`p-4 rounded-2xl border transition-all ${
                  isCurrent
                    ? 'bg-terracotta-50/70 border-terracotta-400 shadow-sm'
                    : 'bg-ivory-50 border-ivory-200 opacity-80'
                }`}
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-serif font-bold text-sm text-charcoal-900">{tier.name}</h4>
                  {isCurrent && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-terracotta-500 text-white uppercase">
                      Current
                    </span>
                  )}
                </div>
                <div className="text-xs text-charcoal-500 mt-1 font-mono">
                  {tier.minPoints}+ Points Earned
                </div>
                <p className="text-xs text-charcoal-700 mt-2 leading-relaxed">
                  {tier.perks}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Redeem Voucher Widget */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-ivory-300 shadow-soft-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-serif font-bold text-lg text-charcoal-900">Redeem Points for Discount</h3>
            <p className="text-xs text-charcoal-500">100 points = ₹10 off. Minimum redeem: {rules.minRedeemPoints} pts.</p>
          </div>
        </div>

        <form onSubmit={handleRedeem} className="flex flex-col sm:flex-row gap-3 items-center">
          <input
            type="number"
            min={rules.minRedeemPoints}
            max={currentPoints}
            step="50"
            value={redeemInput}
            onChange={(e) => setRedeemInput(Number(e.target.value))}
            className="w-full sm:w-48 px-4 py-2.5 bg-ivory-50 border border-ivory-300 rounded-xl text-xs sm:text-sm font-semibold focus:outline-none"
          />
          <button
            type="submit"
            disabled={currentPoints < rules.minRedeemPoints}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-charcoal-900 hover:bg-charcoal-800 disabled:opacity-50 text-ivory-50 text-xs font-bold uppercase tracking-wider transition-colors"
          >
            Redeem ₹{Math.floor(redeemInput / rules.pointsPerRupeeDiscount)} Voucher
          </button>
        </form>

        {redeemSuccess && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{redeemSuccess.message}</span>
          </div>
        )}
      </div>

      {/* Rewards History */}
      <div className="bg-white rounded-3xl p-6 border border-ivory-300 shadow-soft-sm space-y-4">
        <h3 className="font-serif font-bold text-lg text-charcoal-900">Points Statement & Activity</h3>
        <div className="divide-y divide-ivory-200">
          {history.length === 0 ? (
            <div className="text-center py-6 text-xs text-charcoal-400">No reward points activity yet.</div>
          ) : (
            history.map((record) => (
              <div key={record.id} className="py-3.5 flex items-center justify-between text-xs">
                <div>
                  <div className="font-semibold text-charcoal-900">{record.reason}</div>
                  <span className="text-[11px] text-charcoal-400 font-mono">{record.date}</span>
                </div>
                <span className={`font-mono font-bold text-sm ${
                  record.points > 0 ? 'text-emerald-700' : 'text-rose-600'
                }`}>
                  {record.points > 0 ? `+${record.points}` : record.points} pts
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
