import React, { useState, useMemo } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { useOperations } from '../../context/OperationsContext';
import { useToast } from '../../context/ToastContext';
import { 
  Receipt, 
  Search, 
  Plus, 
  Trash2, 
  Edit3, 
  X, 
  DollarSign, 
  TrendingDown, 
  Calendar,
  Layers,
  Wallet,
  Building,
  Zap,
  Wrench
} from 'lucide-react';

export const AdminExpensesPage = () => {
  const { expenses, addExpense, deleteExpense } = useOperations();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState('All'); // 'All', 'Regular', 'Extra'
  const [searchTerm, setSearchTerm] = useState('');
  const [modalOpen, setModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    category: 'Regular', // 'Regular' | 'Extra'
    type: 'Rent & Lease',
    amount: 15000,
    date: new Date().toISOString().split('T')[0],
    paymentMethod: 'Bank Transfer (NEFT)',
    receiptNo: `REC-${Date.now().toString().slice(-4)}`,
    notes: ''
  });

  const filteredExpenses = useMemo(() => {
    return expenses.filter(exp => {
      const matchTab = activeTab === 'All' || exp.category === activeTab;
      const q = searchTerm.toLowerCase();
      const matchSearch =
        !q ||
        exp.title.toLowerCase().includes(q) ||
        exp.type.toLowerCase().includes(q) ||
        exp.receiptNo?.toLowerCase().includes(q);
      return matchTab && matchSearch;
    });
  }, [expenses, activeTab, searchTerm]);

  const totalRegular = useMemo(() => {
    return expenses.filter(e => e.category === 'Regular').reduce((sum, e) => sum + (e.amount || 0), 0);
  }, [expenses]);

  const totalExtra = useMemo(() => {
    return expenses.filter(e => e.category === 'Extra').reduce((sum, e) => sum + (e.amount || 0), 0);
  }, [expenses]);

  const grandTotal = totalRegular + totalExtra;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.amount) return;

    addExpense(formData);
    showToast(`Recorded expense "${formData.title}" of ₹${formData.amount}`, 'success');
    setModalOpen(false);
    setFormData({
      title: '',
      category: 'Regular',
      type: 'Rent & Lease',
      amount: 15000,
      date: new Date().toISOString().split('T')[0],
      paymentMethod: 'Bank Transfer (NEFT)',
      receiptNo: `REC-${Date.now().toString().slice(-4)}`,
      notes: ''
    });
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-ivory-300 gap-4">
          <div>
            <h1 className="font-serif font-bold text-2xl sm:text-3xl text-charcoal-900 tracking-tight">
              Palace Expenditure & Overheads
            </h1>
            <p className="text-xs sm:text-sm text-charcoal-600 mt-1">
              Monthly recurring operational costs (lease, payroll, utilities) and incidentals
            </p>
          </div>
          <button
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-terracotta-500 hover:bg-terracotta-600 text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-soft-sm shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Record Expense</span>
          </button>
        </div>

        {/* Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-ivory-300 shadow-soft-sm space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-charcoal-500">
              Total Expenses Recorded
            </span>
            <div className="font-serif font-bold text-2xl text-charcoal-900">
              ₹{grandTotal.toLocaleString()}
            </div>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-ivory-300 shadow-soft-sm space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700">
              Regular / Fixed Overheads
            </span>
            <div className="font-serif font-bold text-2xl text-blue-900">
              ₹{totalRegular.toLocaleString()}
            </div>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-ivory-300 shadow-soft-sm space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-orange-700">
              Extra / Variable Incidentals
            </span>
            <div className="font-serif font-bold text-2xl text-orange-900">
              ₹{totalExtra.toLocaleString()}
            </div>
          </div>
        </div>

        {/* Toolbar & Tabs */}
        <div className="bg-white rounded-2xl p-4 border border-ivory-300 shadow-soft-sm flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-charcoal-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search expenses..."
              className="w-full pl-10 pr-4 py-2 bg-ivory-50 border border-ivory-300 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-terracotta-500"
            />
          </div>

          <div className="flex items-center gap-2">
            {['All', 'Regular', 'Extra'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                  activeTab === tab
                    ? 'bg-charcoal-900 text-ivory-50 shadow-sm'
                    : 'bg-ivory-100 text-charcoal-700 hover:bg-ivory-200'
                }`}
              >
                {tab === 'All' ? 'All Expenses' : tab === 'Regular' ? 'Regular Overhead' : 'Extra / Incidentals'}
              </button>
            ))}
          </div>
        </div>

        {/* Expenses Table */}
        <div className="bg-white rounded-2xl border border-ivory-300 shadow-soft-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-ivory-100/70 border-b border-ivory-300 text-charcoal-700 font-semibold uppercase text-[11px]">
                <tr>
                  <th className="py-3.5 px-4">Title & Receipt</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Expense Type</th>
                  <th className="py-3.5 px-4">Amount</th>
                  <th className="py-3.5 px-4">Date</th>
                  <th className="py-3.5 px-4">Payment Method</th>
                  <th className="py-3.5 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ivory-200">
                {filteredExpenses.map((exp) => (
                  <tr key={exp.id} className="hover:bg-ivory-50/60 transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-charcoal-900">
                      <div>{exp.title}</div>
                      <span className="text-[11px] font-mono text-charcoal-400 font-normal">{exp.receiptNo}</span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase ${
                        exp.category === 'Regular' ? 'bg-blue-100 text-blue-800' : 'bg-orange-100 text-orange-800'
                      }`}>
                        {exp.category}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-charcoal-700">
                      {exp.type}
                    </td>
                    <td className="py-3.5 px-4 font-serif font-bold text-charcoal-900">
                      ₹{exp.amount.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4 text-charcoal-500 font-mono text-xs">
                      {exp.date}
                    </td>
                    <td className="py-3.5 px-4 text-charcoal-600">
                      {exp.paymentMethod}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => {
                          if (window.confirm(`Delete expense "${exp.title}"?`)) {
                            deleteExpense(exp.id);
                            showToast(`Deleted expense entry`, 'info');
                          }
                        }}
                        className="p-1.5 rounded-lg text-charcoal-400 hover:text-rose-600 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Record Expense Modal */}
        {modalOpen && (
          <div className="fixed inset-0 bg-charcoal-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 border border-ivory-300 shadow-soft-2xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-ivory-300">
                <h3 className="font-serif font-bold text-xl text-charcoal-900">Record Restaurant Expense</h3>
                <button
                  onClick={() => setModalOpen(false)}
                  className="p-1.5 rounded-full hover:bg-ivory-200 text-charcoal-400"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="font-semibold text-charcoal-700 block mb-1">Expense Title *</label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g. Haveli Property Monthly Lease"
                    className="w-full px-3.5 py-2.5 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="font-semibold text-charcoal-700 block mb-1">Category</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-3.5 py-2 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none"
                    >
                      <option value="Regular">Regular / Overhead</option>
                      <option value="Extra">Extra / Incidentals</option>
                    </select>
                  </div>
                  <div>
                    <label className="font-semibold text-charcoal-700 block mb-1">Expense Type</label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                      className="w-full px-3.5 py-2 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none"
                    >
                      <option value="Rent & Lease">Rent & Lease</option>
                      <option value="Staff Salaries">Staff Salaries</option>
                      <option value="Electricity & Power">Electricity & Power</option>
                      <option value="Water Supply">Water Supply</option>
                      <option value="Internet & POS Cloud">Internet & POS Cloud</option>
                      <option value="Commercial LPG Cylinder">Commercial LPG Cylinder</option>
                      <option value="Equipment Repairs">Equipment Repairs</option>
                      <option value="Emergency Transport">Emergency Transport</option>
                      <option value="Packaging & Print">Packaging & Print</option>
                      <option value="Sanitation & Pest Control">Sanitation & Pest Control</option>
                      <option value="Miscellaneous">Miscellaneous</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="font-semibold text-charcoal-700 block mb-1">Amount (₹) *</label>
                    <input
                      type="number"
                      min="1"
                      required
                      value={formData.amount}
                      onChange={(e) => setFormData({ ...formData, amount: Number(e.target.value) })}
                      className="w-full px-3.5 py-2 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none font-bold"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-charcoal-700 block mb-1">Date *</label>
                    <input
                      type="date"
                      required
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full px-3.5 py-2 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="font-semibold text-charcoal-700 block mb-1">Payment Method</label>
                    <select
                      value={formData.paymentMethod}
                      onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                      className="w-full px-3.5 py-2 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none"
                    >
                      <option value="Bank Transfer (NEFT)">Bank Transfer (NEFT)</option>
                      <option value="Corporate NetBanking">Corporate NetBanking</option>
                      <option value="Corporate Card">Corporate Card</option>
                      <option value="UPI">UPI</option>
                      <option value="Cash / Cheque">Cash / Cheque</option>
                    </select>
                  </div>
                  <div>
                    <label className="font-semibold text-charcoal-700 block mb-1">Receipt / Voucher #</label>
                    <input
                      type="text"
                      value={formData.receiptNo}
                      onChange={(e) => setFormData({ ...formData, receiptNo: e.target.value })}
                      className="w-full px-3.5 py-2 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none font-mono"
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
                    Save Expense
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
