import React, { useState } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { useOffers } from '../../context/OfferContext';
import { useToast } from '../../context/ToastContext';
import { 
  Tag, 
  Plus, 
  Trash2, 
  Edit3, 
  Check, 
  X, 
  Percent, 
  ToggleLeft, 
  ToggleRight, 
  Calendar,
  AlertCircle,
  Copy
} from 'lucide-react';

export const AdminOffersPage = () => {
  const { coupons, addCoupon, updateCoupon, deleteCoupon, toggleCouponStatus } = useOffers();
  const { showToast } = useToast();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    code: '',
    description: '',
    type: 'percentage', // 'percentage' | 'fixed'
    value: 20,
    minPurchase: 800,
    maxDiscount: 400,
    expiryDate: '2026-12-31',
    usageLimit: 500,
    perCustomerLimit: 2,
    isFirstOrderOnly: false,
    category: 'all'
  });

  const handleOpenAdd = () => {
    setEditingId(null);
    setFormData({
      code: '',
      description: '',
      type: 'percentage',
      value: 20,
      minPurchase: 800,
      maxDiscount: 400,
      expiryDate: '2026-12-31',
      usageLimit: 500,
      perCustomerLimit: 2,
      isFirstOrderOnly: false,
      category: 'all'
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (c) => {
    setEditingId(c.id);
    setFormData({
      code: c.code,
      description: c.description || '',
      type: c.type || 'percentage',
      value: c.value,
      minPurchase: c.minPurchase || 0,
      maxDiscount: c.maxDiscount || 0,
      expiryDate: c.expiryDate || '2026-12-31',
      usageLimit: c.usageLimit || 500,
      perCustomerLimit: c.perCustomerLimit || 1,
      isFirstOrderOnly: !!c.isFirstOrderOnly,
      category: c.category || 'all'
    });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.code.trim()) return;

    if (editingId) {
      updateCoupon(editingId, formData);
      showToast(`Updated coupon ${formData.code}!`, 'success');
    } else {
      addCoupon(formData);
      showToast(`Created new promo coupon ${formData.code}!`, 'success');
    }
    setModalOpen(false);
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-ivory-300 gap-4">
          <div>
            <h1 className="font-serif font-bold text-2xl sm:text-3xl text-charcoal-900 tracking-tight">
              Coupons & Promotional Offers
            </h1>
            <p className="text-xs sm:text-sm text-charcoal-600 mt-1">
              Create percentage or flat discounts, enforce min order baskets, usage limits, and first-order rules
            </p>
          </div>
          <button
            onClick={handleOpenAdd}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-terracotta-500 hover:bg-terracotta-600 text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-soft-sm shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Create Coupon</span>
          </button>
        </div>

        {/* Coupons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coupons.map((coupon) => (
            <div
              key={coupon.id}
              className={`rounded-3xl border p-6 flex flex-col justify-between space-y-4 transition-all shadow-soft-sm ${
                coupon.enabled ? 'bg-white border-ivory-300' : 'bg-ivory-50 border-ivory-200 opacity-60'
              }`}
            >
              <div>
                <div className="flex items-start justify-between">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-terracotta-50 text-terracotta-700 font-mono font-bold text-sm border border-terracotta-200">
                    <Tag className="w-3.5 h-3.5" />
                    <span>{coupon.code}</span>
                  </div>

                  <button
                    onClick={() => {
                      toggleCouponStatus(coupon.id);
                      showToast(`Coupon ${coupon.code} is now ${coupon.enabled ? 'Disabled' : 'Enabled'}`, 'info');
                    }}
                    className="flex items-center gap-1 text-xs font-bold"
                  >
                    {coupon.enabled ? (
                      <ToggleRight className="w-7 h-7 text-emerald-600" />
                    ) : (
                      <ToggleLeft className="w-7 h-7 text-charcoal-400" />
                    )}
                  </button>
                </div>

                <div className="font-serif font-bold text-2xl text-charcoal-900 mt-3">
                  {coupon.type === 'percentage' ? `${coupon.value}% OFF` : `₹${coupon.value} FLAT OFF`}
                </div>
                <p className="text-xs text-charcoal-600 mt-1">{coupon.description}</p>

                <div className="pt-4 space-y-1.5 text-xs text-charcoal-600 border-t border-ivory-200 mt-4">
                  <div className="flex justify-between">
                    <span className="text-charcoal-500">Min Order:</span>
                    <span className="font-bold text-charcoal-800">₹{coupon.minPurchase}</span>
                  </div>
                  {coupon.type === 'percentage' && coupon.maxDiscount && (
                    <div className="flex justify-between">
                      <span className="text-charcoal-500">Max Discount:</span>
                      <span className="font-bold text-charcoal-800">₹{coupon.maxDiscount}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-charcoal-500">Validity:</span>
                    <span className="font-mono">{coupon.expiryDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-charcoal-500">Redemptions:</span>
                    <span className="font-mono font-bold text-emerald-700">
                      {coupon.usedCount || 0} / {coupon.usageLimit || '∞'}
                    </span>
                  </div>
                  {coupon.isFirstOrderOnly && (
                    <div className="pt-1 text-[10px] font-bold text-saffron-600 uppercase">
                      ★ First Order Exclusivity
                    </div>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="pt-3 border-t border-ivory-200 flex justify-end gap-2">
                <button
                  onClick={() => handleOpenEdit(coupon)}
                  className="p-2 rounded-xl bg-ivory-100 hover:bg-terracotta-50 hover:text-terracotta-600 text-charcoal-700"
                  title="Edit Coupon"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    if (window.confirm(`Delete coupon ${coupon.code}?`)) {
                      deleteCoupon(coupon.id);
                      showToast(`Removed coupon ${coupon.code}`, 'info');
                    }
                  }}
                  className="p-2 rounded-xl bg-ivory-100 hover:bg-rose-50 hover:text-rose-600 text-charcoal-700"
                  title="Delete Coupon"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Add/Edit Modal */}
        {modalOpen && (
          <div className="fixed inset-0 bg-charcoal-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-lg w-full max-h-[92vh] overflow-y-auto p-6 sm:p-8 border border-ivory-300 shadow-soft-2xl space-y-4 text-xs">
              <div className="flex items-center justify-between pb-3 border-b border-ivory-300">
                <h3 className="font-serif font-bold text-xl text-charcoal-900">
                  {editingId ? 'Edit Coupon Promo' : 'Create Promotional Coupon'}
                </h3>
                <button
                  onClick={() => setModalOpen(false)}
                  className="p-1 rounded-full hover:bg-ivory-200 text-charcoal-400"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="font-semibold text-charcoal-700 block mb-1">Coupon Code *</label>
                    <input
                      type="text"
                      required
                      value={formData.code}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                      placeholder="e.g. FESTIVE25"
                      className="w-full px-3 py-2 bg-ivory-50 border border-ivory-300 rounded-xl font-mono uppercase focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-charcoal-700 block mb-1">Discount Type</label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                      className="w-full px-3 py-2 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none"
                    >
                      <option value="percentage">Percentage Discount (%)</option>
                      <option value="fixed">Flat Discount (₹)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="font-semibold text-charcoal-700 block mb-1">
                      {formData.type === 'percentage' ? 'Percentage (%)' : 'Amount (₹)'} *
                    </label>
                    <input
                      type="number"
                      required
                      min="1"
                      value={formData.value}
                      onChange={(e) => setFormData({ ...formData, value: Number(e.target.value) })}
                      className="w-full px-3 py-2 bg-ivory-50 border border-ivory-300 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-charcoal-700 block mb-1">Min Purchase (₹)</label>
                    <input
                      type="number"
                      min="0"
                      value={formData.minPurchase}
                      onChange={(e) => setFormData({ ...formData, minPurchase: Number(e.target.value) })}
                      className="w-full px-3 py-2 bg-ivory-50 border border-ivory-300 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-charcoal-700 block mb-1">Max Cap (₹)</label>
                    <input
                      type="number"
                      min="0"
                      value={formData.maxDiscount}
                      onChange={(e) => setFormData({ ...formData, maxDiscount: Number(e.target.value) })}
                      className="w-full px-3 py-2 bg-ivory-50 border border-ivory-300 rounded-xl"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-semibold text-charcoal-700 block mb-1">Offer Description *</label>
                  <input
                    type="text"
                    required
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="e.g. 20% off on signature Awadhi biryanis"
                    className="w-full px-3 py-2 bg-ivory-50 border border-ivory-300 rounded-xl"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="font-semibold text-charcoal-700 block mb-1">Expiry Date</label>
                    <input
                      type="date"
                      required
                      value={formData.expiryDate}
                      onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                      className="w-full px-3 py-2 bg-ivory-50 border border-ivory-300 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-charcoal-700 block mb-1">Total Usage Limit</label>
                    <input
                      type="number"
                      min="1"
                      value={formData.usageLimit}
                      onChange={(e) => setFormData({ ...formData, usageLimit: Number(e.target.value) })}
                      className="w-full px-3 py-2 bg-ivory-50 border border-ivory-300 rounded-xl"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <label className="flex items-center gap-2 p-3 bg-ivory-50 border border-ivory-200 rounded-xl cursor-pointer w-full">
                    <input
                      type="checkbox"
                      checked={formData.isFirstOrderOnly}
                      onChange={(e) => setFormData({ ...formData, isFirstOrderOnly: e.target.checked })}
                      className="rounded text-terracotta-600 focus:ring-0"
                    />
                    <span className="font-semibold text-charcoal-800">
                      Restrict to First Order Only (Welcome Gift)
                    </span>
                  </label>
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-ivory-200">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-4 py-2 rounded-full bg-ivory-200 text-charcoal-700 font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 rounded-full bg-terracotta-500 hover:bg-terracotta-600 text-white font-bold uppercase tracking-wider"
                  >
                    Save Coupon
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};
