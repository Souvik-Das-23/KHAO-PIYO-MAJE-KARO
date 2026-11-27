import React, { useState } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { useLoyalty } from '../../context/LoyaltyContext';
import { useToast } from '../../context/ToastContext';
import { 
  Award, 
  Coins, 
  TrendingUp, 
  Gift, 
  Settings, 
  ShieldCheck, 
  CheckCircle2, 
  Save, 
  History,
  Sparkles
} from 'lucide-react';

export const AdminLoyaltyPage = () => {
  const { rules, history, updateRules } = useLoyalty();
  const { showToast } = useToast();

  const [formRules, setFormRules] = useState({
    pointsPer100Spent: rules.pointsPer100Spent,
    pointsPerRupeeDiscount: rules.pointsPerRupeeDiscount,
    minRedeemPoints: rules.minRedeemPoints
  });

  const handleSave = (e) => {
    e.preventDefault();
    updateRules(formRules);
    showToast('Loyalty rewards rules updated successfully!', 'success');
  };

  const totalPointsEarned = history.filter(h => h.points > 0).reduce((sum, h) => sum + h.points, 0);
  const totalPointsRedeemed = Math.abs(history.filter(h => h.points < 0).reduce((sum, h) => sum + h.points, 0));

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-ivory-300 gap-4">
          <div>
            <h1 className="font-serif font-bold text-2xl sm:text-3xl text-charcoal-900 tracking-tight">
              Loyalty Program & Patron Rewards
            </h1>
            <p className="text-xs sm:text-sm text-charcoal-600 mt-1">
              Configure points earn/burn algorithms, manage VIP tiers, and audit completed order reward redemptions
            </p>
          </div>
        </div>

        {/* Analytics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-ivory-300 shadow-soft-sm space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-charcoal-500">
              Total Points Issued (Lifetime)
            </span>
            <div className="font-serif font-bold text-2xl text-emerald-700">
              {totalPointsEarned.toLocaleString()} pts
            </div>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-ivory-300 shadow-soft-sm space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-charcoal-500">
              Total Points Redeemed
            </span>
            <div className="font-serif font-bold text-2xl text-terracotta-600">
              {totalPointsRedeemed.toLocaleString()} pts
            </div>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-ivory-300 shadow-soft-sm space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-charcoal-500">
              Redemption Value Distributed
            </span>
            <div className="font-serif font-bold text-2xl text-charcoal-900">
              ₹{Math.floor(totalPointsRedeemed / rules.pointsPerRupeeDiscount).toLocaleString()}
            </div>
          </div>
        </div>

        {/* Configuration Form */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-ivory-300 shadow-soft-sm space-y-6">
          <h2 className="font-serif font-bold text-xl text-charcoal-900">Program Rules & Formulae</h2>

          <form onSubmit={handleSave} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="font-semibold text-charcoal-700 block mb-1">
                  Points Earned per ₹100 Spent *
                </label>
                <input
                  type="number"
                  min="1"
                  required
                  value={formRules.pointsPer100Spent}
                  onChange={(e) => setFormRules({ ...formRules, pointsPer100Spent: Number(e.target.value) })}
                  className="w-full px-3.5 py-2.5 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none"
                />
                <span className="text-[10px] text-charcoal-500 mt-1 block">Default: 1 pt per ₹100 eligible spending</span>
              </div>

              <div>
                <label className="font-semibold text-charcoal-700 block mb-1">
                  Redemption Rate (Points per ₹1 Discount) *
                </label>
                <input
                  type="number"
                  min="1"
                  required
                  value={formRules.pointsPerRupeeDiscount}
                  onChange={(e) => setFormRules({ ...formRules, pointsPerRupeeDiscount: Number(e.target.value) })}
                  className="w-full px-3.5 py-2.5 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none"
                />
                <span className="text-[10px] text-charcoal-500 mt-1 block">Default: 10 pts = ₹1 (i.e. 100 pts = ₹10 off)</span>
              </div>

              <div>
                <label className="font-semibold text-charcoal-700 block mb-1">
                  Minimum Points for Redemption *
                </label>
                <input
                  type="number"
                  min="10"
                  step="10"
                  required
                  value={formRules.minRedeemPoints}
                  onChange={(e) => setFormRules({ ...formRules, minRedeemPoints: Number(e.target.value) })}
                  className="w-full px-3.5 py-2.5 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none"
                />
                <span className="text-[10px] text-charcoal-500 mt-1 block">Prevents micro-redemptions below threshold</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-terracotta-500 hover:bg-terracotta-600 text-white font-bold uppercase tracking-wider text-xs shadow-soft-sm flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                <span>Save Reward Rules</span>
              </button>
            </div>
          </form>
        </div>

        {/* Tiers Overview */}
        <div className="bg-white rounded-3xl p-6 border border-ivory-300 shadow-soft-sm space-y-4">
          <h3 className="font-serif font-bold text-lg text-charcoal-900">VIP Membership Tiers</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {rules.tiers.map(tier => (
              <div key={tier.name} className="p-4 rounded-2xl bg-ivory-50 border border-ivory-200 space-y-2">
                <div className="flex justify-between items-center">
                  <h4 className="font-serif font-bold text-sm text-charcoal-900">{tier.name}</h4>
                  <span className="text-xs font-bold text-terracotta-600">{tier.multiplier}x Multiplier</span>
                </div>
                <div className="text-xs text-charcoal-600 font-mono">Min Points: {tier.minPoints}</div>
                <p className="text-xs text-charcoal-700">{tier.perks}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Points Ledger */}
        <div className="bg-white rounded-2xl border border-ivory-300 shadow-soft-sm overflow-hidden">
          <div className="p-4 bg-ivory-100/70 border-b border-ivory-300">
            <h3 className="font-serif font-bold text-base text-charcoal-900">Live Reward Audit Trail</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-ivory-50 border-b border-ivory-200 text-charcoal-700 font-semibold uppercase text-[11px]">
                <tr>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Activity Reason</th>
                  <th className="py-3 px-4">Movement Type</th>
                  <th className="py-3 px-4 text-right">Points</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ivory-200">
                {history.map(item => (
                  <tr key={item.id} className="hover:bg-ivory-50/50">
                    <td className="py-3 px-4 font-mono text-charcoal-500 text-xs">{item.date}</td>
                    <td className="py-3 px-4 font-semibold text-charcoal-900">{item.reason}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        item.type === 'EARNED' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                      }`}>
                        {item.type}
                      </span>
                    </td>
                    <td className={`py-3 px-4 text-right font-mono font-bold ${
                      item.points > 0 ? 'text-emerald-700' : 'text-rose-600'
                    }`}>
                      {item.points > 0 ? `+${item.points}` : item.points}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};
