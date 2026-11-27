import React, { useState, useMemo } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { useOperations } from '../../context/OperationsContext';
import { useToast } from '../../context/ToastContext';
import { 
  Building2, 
  Search, 
  Plus, 
  Phone, 
  Mail, 
  MapPin, 
  CreditCard, 
  Trash2, 
  Edit3, 
  X, 
  DollarSign,
  FileSpreadsheet,
  CheckCircle2
} from 'lucide-react';

export const AdminSuppliersPage = () => {
  const { suppliers, addSupplier, updateSupplier, deleteSupplier, recordSupplierPayment } = useOperations();
  const { showToast } = useToast();

  const [searchTerm, setSearchTerm] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingSupId, setEditingSupId] = useState(null);

  // Payment modal state
  const [payModal, setPayModal] = useState({ open: false, supplier: null });
  const [payAmount, setPayAmount] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    contactPerson: '',
    phone: '',
    email: '',
    category: 'Spices & Vark',
    address: '',
    gstin: '',
    balance: 0
  });

  const filteredSuppliers = useMemo(() => {
    return suppliers.filter(s => {
      const q = searchTerm.toLowerCase();
      return (
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.contactPerson.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q)
      );
    });
  }, [suppliers, searchTerm]);

  const handleOpenAdd = () => {
    setEditingSupId(null);
    setFormData({
      name: '',
      contactPerson: '',
      phone: '',
      email: '',
      category: 'Spices & Vark',
      address: '',
      gstin: '',
      balance: 0
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (sup) => {
    setEditingSupId(sup.id);
    setFormData({
      name: sup.name,
      contactPerson: sup.contactPerson || '',
      phone: sup.phone || '',
      email: sup.email || '',
      category: sup.category || 'General Supplies',
      address: sup.address || '',
      gstin: sup.gstin || '',
      balance: sup.balance || 0
    });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    if (editingSupId) {
      updateSupplier(editingSupId, formData);
      showToast(`Supplier ${formData.name} updated!`, 'success');
    } else {
      addSupplier(formData);
      showToast(`Added ${formData.name} to Guild Suppliers!`, 'success');
    }
    setModalOpen(false);
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    const amt = Number(payAmount);
    if (!amt || amt <= 0) return;

    recordSupplierPayment(payModal.supplier.id, amt);
    showToast(`Recorded payment of ₹${amt} to ${payModal.supplier.name}`, 'success');
    setPayModal({ open: false, supplier: null });
    setPayAmount('');
  };

  const totalOutstanding = suppliers.reduce((sum, s) => sum + (s.balance || 0), 0);

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-ivory-300 gap-4">
          <div>
            <h1 className="font-serif font-bold text-2xl sm:text-3xl text-charcoal-900 tracking-tight">
              Supplier Directory & Ledger
            </h1>
            <p className="text-xs sm:text-sm text-charcoal-600 mt-1">
              Trusted farm partnerships, spice guilds, meat purveyors, and outstanding credit balances
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-white border border-ivory-300 rounded-2xl px-4 py-2 text-right">
              <span className="text-[10px] text-charcoal-500 uppercase tracking-widest font-bold block">
                Total Outstanding Payable
              </span>
              <span className="font-serif font-bold text-lg text-terracotta-600">
                ₹{totalOutstanding.toLocaleString()}
              </span>
            </div>
            <button
              onClick={handleOpenAdd}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-terracotta-500 hover:bg-terracotta-600 text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-soft-sm shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Add Supplier</span>
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="bg-white rounded-2xl p-4 border border-ivory-300 shadow-soft-sm flex items-center justify-between">
          <div className="relative w-full max-w-md">
            <Search className="w-4 h-4 text-charcoal-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by supplier name, contact person, or category..."
              className="w-full pl-10 pr-4 py-2 bg-ivory-50 border border-ivory-300 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-terracotta-500"
            />
          </div>
          <span className="text-xs font-semibold text-charcoal-500 hidden sm:inline">
            {filteredSuppliers.length} Guild Partners
          </span>
        </div>

        {/* Suppliers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSuppliers.map((sup) => (
            <div
              key={sup.id}
              className="bg-white rounded-3xl border border-ivory-300 shadow-soft-sm p-6 flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-terracotta-600 bg-terracotta-50 px-2.5 py-0.5 rounded-full inline-block mb-1.5">
                      {sup.category}
                    </span>
                    <h3 className="font-serif font-bold text-lg text-charcoal-900 leading-snug">
                      {sup.name}
                    </h3>
                  </div>
                  <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                    Active
                  </span>
                </div>

                <div className="pt-3 space-y-2 text-xs text-charcoal-600">
                  <div className="flex items-center gap-2">
                    <Building2 className="w-3.5 h-3.5 text-charcoal-400 shrink-0" />
                    <span>Contact: <strong className="text-charcoal-800">{sup.contactPerson}</strong></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-charcoal-400 shrink-0" />
                    <span>{sup.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-charcoal-400 shrink-0" />
                    <span className="truncate">{sup.email}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="w-3.5 h-3.5 text-charcoal-400 shrink-0 mt-0.5" />
                    <span className="line-clamp-2">{sup.address}</span>
                  </div>
                  {sup.gstin && (
                    <div className="text-[11px] text-charcoal-400 font-mono">
                      GSTIN: {sup.gstin}
                    </div>
                  )}
                </div>
              </div>

              {/* Outstanding Balance & Actions */}
              <div className="pt-3 border-t border-ivory-200 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-charcoal-500 uppercase tracking-widest block font-bold">
                    Balance Due
                  </span>
                  <span className={`font-serif font-bold text-base ${
                    sup.balance > 0 ? 'text-rose-600' : 'text-emerald-700'
                  }`}>
                    ₹{sup.balance.toLocaleString()}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setPayModal({ open: true, supplier: sup })}
                    className="px-3 py-1.5 rounded-xl bg-charcoal-900 hover:bg-charcoal-800 text-ivory-50 text-xs font-bold transition-colors"
                  >
                    Pay
                  </button>
                  <button
                    onClick={() => handleOpenEdit(sup)}
                    className="p-1.5 rounded-xl bg-ivory-100 hover:bg-ivory-200 text-charcoal-700"
                    title="Edit Supplier"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      if (window.confirm(`Delete supplier ${sup.name}?`)) {
                        deleteSupplier(sup.id);
                        showToast(`Removed supplier ${sup.name}`, 'info');
                      }
                    }}
                    className="p-1.5 rounded-xl bg-ivory-100 hover:bg-rose-50 hover:text-rose-600 text-charcoal-700"
                    title="Delete Supplier"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Add/Edit Supplier Modal */}
        {modalOpen && (
          <div className="fixed inset-0 bg-charcoal-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 border border-ivory-300 shadow-soft-2xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-ivory-300">
                <h3 className="font-serif font-bold text-xl text-charcoal-900">
                  {editingSupId ? 'Edit Supplier Details' : 'Add New Guild Supplier'}
                </h3>
                <button
                  onClick={() => setModalOpen(false)}
                  className="p-1.5 rounded-full hover:bg-ivory-200 text-charcoal-400"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="font-semibold text-charcoal-700 block mb-1">Company / Guild Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Kashmir Saffron & Spice Guild"
                    className="w-full px-3.5 py-2.5 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="font-semibold text-charcoal-700 block mb-1">Contact Person</label>
                    <input
                      type="text"
                      value={formData.contactPerson}
                      onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                      placeholder="e.g. Mirza Bashir"
                      className="w-full px-3.5 py-2 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-charcoal-700 block mb-1">Phone Number *</label>
                    <input
                      type="text"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98111 22334"
                      className="w-full px-3.5 py-2 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="font-semibold text-charcoal-700 block mb-1">Email</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="info@supplier.com"
                      className="w-full px-3.5 py-2 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-charcoal-700 block mb-1">Supply Category</label>
                    <input
                      type="text"
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      placeholder="Dairy, Spices, Grains, Meats"
                      className="w-full px-3.5 py-2 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-semibold text-charcoal-700 block mb-1">Address & Origin</label>
                  <textarea
                    rows={2}
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="Physical farm or warehouse address"
                    className="w-full px-3.5 py-2 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="font-semibold text-charcoal-700 block mb-1">GSTIN Number</label>
                    <input
                      type="text"
                      value={formData.gstin}
                      onChange={(e) => setFormData({ ...formData, gstin: e.target.value })}
                      placeholder="01AABCK1234F1Z8"
                      className="w-full px-3.5 py-2 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none uppercase font-mono"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-charcoal-700 block mb-1">Opening Balance (₹)</label>
                    <input
                      type="number"
                      min="0"
                      value={formData.balance}
                      onChange={(e) => setFormData({ ...formData, balance: Number(e.target.value) })}
                      className="w-full px-3.5 py-2 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none"
                    />
                  </div>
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
                    Save Supplier
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Record Payment Modal */}
        {payModal.open && payModal.supplier && (
          <div className="fixed inset-0 bg-charcoal-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-sm w-full p-6 border border-ivory-300 shadow-soft-2xl space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-ivory-300">
                <h3 className="font-serif font-bold text-lg text-charcoal-900">Record Supplier Payment</h3>
                <button
                  onClick={() => setPayModal({ open: false, supplier: null })}
                  className="p-1 rounded-full hover:bg-ivory-200 text-charcoal-400"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="bg-ivory-50 p-3 rounded-2xl text-xs space-y-1">
                <div className="font-bold text-charcoal-900">{payModal.supplier.name}</div>
                <div className="text-charcoal-600">
                  Current Balance: <strong className="text-rose-600">₹{payModal.supplier.balance.toLocaleString()}</strong>
                </div>
              </div>

              <form onSubmit={handlePaymentSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="font-semibold text-charcoal-700 block mb-1">Payment Amount (₹) *</label>
                  <input
                    type="number"
                    min="1"
                    max={payModal.supplier.balance || undefined}
                    required
                    value={payAmount}
                    onChange={(e) => setPayAmount(e.target.value)}
                    placeholder="Enter paid amount"
                    className="w-full px-3.5 py-2.5 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none focus:border-emerald-600 text-sm font-semibold"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setPayModal({ open: false, supplier: null })}
                    className="px-4 py-2 rounded-full bg-ivory-200 text-charcoal-700 font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold uppercase tracking-wider"
                  >
                    Confirm Payment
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
