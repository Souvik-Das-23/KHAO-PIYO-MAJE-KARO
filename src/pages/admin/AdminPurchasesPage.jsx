import React, { useState, useMemo } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { useOperations } from '../../context/OperationsContext';
import { useInventory } from '../../context/InventoryContext';
import { useToast } from '../../context/ToastContext';
import { 
  FileCheck, 
  Search, 
  Plus, 
  Eye, 
  Trash2, 
  X, 
  Printer, 
  CheckCircle2, 
  AlertCircle,
  Clock,
  Layers,
  ArrowRight
} from 'lucide-react';

export const AdminPurchasesPage = () => {
  const { purchases, suppliers, createPurchase, updatePurchaseStatus, deletePurchase } = useOperations();
  const { ingredients } = useInventory();
  const { showToast } = useToast();

  const [searchTerm, setSearchTerm] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPO, setSelectedPO] = useState(null);

  // New PO Form
  const [newPO, setNewPO] = useState({
    supplierId: suppliers[0]?.id || '',
    invoiceNumber: `INV-${Date.now().toString().slice(-6)}`,
    date: new Date().toISOString().split('T')[0],
    status: 'Received',
    paymentStatus: 'Unpaid',
    notes: 'Restock order for upcoming royal weekend banquet',
    items: [
      { ingredientId: ingredients[0]?.id || '', quantity: 10, unitPrice: ingredients[0]?.unitPrice || 100 }
    ]
  });

  const filteredPurchases = useMemo(() => {
    return purchases.filter(po => {
      const q = searchTerm.toLowerCase();
      return (
        !q ||
        po.invoiceNumber.toLowerCase().includes(q) ||
        po.supplierName.toLowerCase().includes(q)
      );
    });
  }, [purchases, searchTerm]);

  const handleAddItemRow = () => {
    const firstIng = ingredients[0];
    setNewPO(prev => ({
      ...prev,
      items: [
        ...prev.items,
        { ingredientId: firstIng?.id || '', quantity: 5, unitPrice: firstIng?.unitPrice || 100 }
      ]
    }));
  };

  const handleRemoveItemRow = (index) => {
    if (newPO.items.length <= 1) return;
    setNewPO(prev => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== index)
    }));
  };

  const handleItemChange = (index, field, value) => {
    setNewPO(prev => {
      const updated = [...prev.items];
      updated[index] = { ...updated[index], [field]: value };

      if (field === 'ingredientId') {
        const found = ingredients.find(i => i.id === value);
        if (found) {
          updated[index].unitPrice = found.unitPrice;
        }
      }
      return { ...prev, items: updated };
    });
  };

  const handleCreateSubmit = (e) => {
    e.preventDefault();
    if (!newPO.supplierId || newPO.items.length === 0) return;

    const sup = suppliers.find(s => s.id === newPO.supplierId);
    const enrichedItems = newPO.items.map(item => {
      const ing = ingredients.find(i => i.id === item.ingredientId);
      return {
        ingredientId: item.ingredientId,
        name: ing?.name || 'Raw Ingredient',
        quantity: Number(item.quantity),
        unit: ing?.unit || 'kg',
        unitPrice: Number(item.unitPrice),
        total: Number(item.quantity) * Number(item.unitPrice)
      };
    });

    createPurchase({
      ...newPO,
      supplierName: sup?.name || 'Preferred Supplier',
      items: enrichedItems
    });

    showToast(`Purchase Order #${newPO.invoiceNumber} recorded & inventory updated!`, 'success');
    setModalOpen(false);
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-ivory-300 gap-4">
          <div>
            <h1 className="font-serif font-bold text-2xl sm:text-3xl text-charcoal-900 tracking-tight">
              Purchase Orders & Invoices
            </h1>
            <p className="text-xs sm:text-sm text-charcoal-600 mt-1">
              Procure raw goods, auto-increment inventory stock on delivery, and record tax invoices
            </p>
          </div>
          <button
            onClick={() => {
              setNewPO({
                supplierId: suppliers[0]?.id || '',
                invoiceNumber: `INV-${Date.now().toString().slice(-6)}`,
                date: new Date().toISOString().split('T')[0],
                status: 'Received',
                paymentStatus: 'Unpaid',
                notes: 'Restock order for upcoming royal weekend banquet',
                items: [
                  { ingredientId: ingredients[0]?.id || '', quantity: 10, unitPrice: ingredients[0]?.unitPrice || 100 }
                ]
              });
              setModalOpen(true);
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-terracotta-500 hover:bg-terracotta-600 text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-soft-sm shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Create Purchase Order</span>
          </button>
        </div>

        {/* Toolbar */}
        <div className="bg-white rounded-2xl p-4 border border-ivory-300 shadow-soft-sm flex items-center justify-between">
          <div className="relative w-full max-w-md">
            <Search className="w-4 h-4 text-charcoal-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by Invoice # or Supplier..."
              className="w-full pl-10 pr-4 py-2 bg-ivory-50 border border-ivory-300 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-terracotta-500"
            />
          </div>
          <span className="text-xs font-semibold text-charcoal-500 hidden sm:inline">
            Total {filteredPurchases.length} Purchase Orders
          </span>
        </div>

        {/* PO Table */}
        <div className="bg-white rounded-2xl border border-ivory-300 shadow-soft-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-ivory-100/70 border-b border-ivory-300 text-charcoal-700 font-semibold uppercase text-[11px]">
                <tr>
                  <th className="py-3.5 px-4">Invoice # & Date</th>
                  <th className="py-3.5 px-4">Supplier Partner</th>
                  <th className="py-3.5 px-4">Raw Materials</th>
                  <th className="py-3.5 px-4">Total Amount</th>
                  <th className="py-3.5 px-4">Delivery Status</th>
                  <th className="py-3.5 px-4">Payment</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ivory-200">
                {filteredPurchases.map((po) => (
                  <tr key={po.id} className="hover:bg-ivory-50/60 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-charcoal-900">
                      <div>{po.invoiceNumber}</div>
                      <span className="text-[11px] font-sans font-normal text-charcoal-400">{po.date}</span>
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-charcoal-900">
                      {po.supplierName}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="line-clamp-1 text-charcoal-700">
                        {po.items.map(i => `${i.quantity} ${i.unit || ''} ${i.name}`).join(', ')}
                      </div>
                      <span className="text-[11px] text-terracotta-600">
                        {po.items.length} line item{po.items.length > 1 ? 's' : ''}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-serif font-bold text-charcoal-900">
                      ₹{po.grandTotal.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                        po.status === 'Received' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        <CheckCircle2 className="w-3 h-3" /> {po.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                        po.paymentStatus === 'Paid'
                          ? 'bg-emerald-100 text-emerald-800'
                          : po.paymentStatus === 'Partial'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}>
                        {po.paymentStatus}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => setSelectedPO(po)}
                          className="p-1.5 rounded-lg bg-ivory-100 hover:bg-terracotta-50 hover:text-terracotta-600 text-charcoal-700 transition-colors"
                          title="View Invoice Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            if (window.confirm(`Delete purchase record #${po.invoiceNumber}?`)) {
                              deletePurchase(po.id);
                              showToast(`Deleted invoice #${po.invoiceNumber}`, 'info');
                            }
                          }}
                          className="p-1.5 rounded-lg text-charcoal-400 hover:text-rose-600 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Create PO Modal */}
        {modalOpen && (
          <div className="fixed inset-0 bg-charcoal-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto p-6 sm:p-8 border border-ivory-300 shadow-soft-2xl space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-ivory-300">
                <h3 className="font-serif font-bold text-xl text-charcoal-900">Create Supplier Purchase Order</h3>
                <button
                  onClick={() => setModalOpen(false)}
                  className="p-1.5 rounded-full hover:bg-ivory-200 text-charcoal-400"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreateSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="font-semibold text-charcoal-700 block mb-1">Supplier *</label>
                    <select
                      value={newPO.supplierId}
                      onChange={(e) => setNewPO({ ...newPO, supplierId: e.target.value })}
                      className="w-full px-3 py-2 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none"
                    >
                      {suppliers.map(s => (
                        <option key={s.id} value={s.id}>{s.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="font-semibold text-charcoal-700 block mb-1">Invoice Number *</label>
                    <input
                      type="text"
                      required
                      value={newPO.invoiceNumber}
                      onChange={(e) => setNewPO({ ...newPO, invoiceNumber: e.target.value })}
                      className="w-full px-3 py-2 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none font-mono"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-charcoal-700 block mb-1">Date *</label>
                    <input
                      type="date"
                      required
                      value={newPO.date}
                      onChange={(e) => setNewPO({ ...newPO, date: e.target.value })}
                      className="w-full px-3 py-2 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none"
                    />
                  </div>
                </div>

                {/* Line Items */}
                <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-charcoal-900 uppercase tracking-wider text-[11px]">
                      Raw Ingredient Line Items
                    </span>
                    <button
                      type="button"
                      onClick={handleAddItemRow}
                      className="inline-flex items-center gap-1 text-terracotta-600 font-bold hover:underline"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Ingredient Line</span>
                    </button>
                  </div>

                  <div className="space-y-2">
                    {newPO.items.map((row, idx) => (
                      <div key={idx} className="flex items-center gap-2 bg-ivory-50 p-2.5 rounded-xl border border-ivory-200">
                        <select
                          value={row.ingredientId}
                          onChange={(e) => handleItemChange(idx, 'ingredientId', e.target.value)}
                          className="flex-1 px-2.5 py-1.5 bg-white border border-ivory-300 rounded-lg text-xs"
                        >
                          {ingredients.map(ing => (
                            <option key={ing.id} value={ing.id}>
                              {ing.name} ({ing.unit})
                            </option>
                          ))}
                        </select>
                        <input
                          type="number"
                          step="0.01"
                          min="0.1"
                          required
                          value={row.quantity}
                          onChange={(e) => handleItemChange(idx, 'quantity', e.target.value)}
                          placeholder="Qty"
                          className="w-20 px-2 py-1.5 bg-white border border-ivory-300 rounded-lg text-xs text-center font-mono"
                        />
                        <input
                          type="number"
                          min="1"
                          required
                          value={row.unitPrice}
                          onChange={(e) => handleItemChange(idx, 'unitPrice', e.target.value)}
                          placeholder="Rate ₹"
                          className="w-24 px-2 py-1.5 bg-white border border-ivory-300 rounded-lg text-xs text-right font-mono"
                        />
                        <button
                          type="button"
                          onClick={() => handleRemoveItemRow(idx)}
                          className="p-1.5 text-charcoal-400 hover:text-rose-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div>
                    <label className="font-semibold text-charcoal-700 block mb-1">Receipt Status</label>
                    <select
                      value={newPO.status}
                      onChange={(e) => setNewPO({ ...newPO, status: e.target.value })}
                      className="w-full px-3 py-2 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none"
                    >
                      <option value="Received">Received (Credit to stock immediately)</option>
                      <option value="Pending">Pending Delivery</option>
                    </select>
                  </div>
                  <div>
                    <label className="font-semibold text-charcoal-700 block mb-1">Payment Status</label>
                    <select
                      value={newPO.paymentStatus}
                      onChange={(e) => setNewPO({ ...newPO, paymentStatus: e.target.value })}
                      className="w-full px-3 py-2 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none"
                    >
                      <option value="Unpaid">Unpaid (Add to Supplier Balance)</option>
                      <option value="Paid">Paid Fully</option>
                      <option value="Partial">Partial Payment</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-3 border-t border-ivory-200">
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
                    Confirm Purchase Order
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* PO Details Modal */}
        {selectedPO && (
          <div className="fixed inset-0 bg-charcoal-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 border border-ivory-300 shadow-soft-2xl space-y-5 text-xs">
              <div className="flex items-center justify-between pb-3 border-b border-ivory-300">
                <div>
                  <span className="text-[10px] text-terracotta-600 font-bold uppercase tracking-widest">Tax Invoice</span>
                  <h3 className="font-serif font-bold text-xl text-charcoal-900">{selectedPO.invoiceNumber}</h3>
                </div>
                <button
                  onClick={() => setSelectedPO(null)}
                  className="p-1.5 rounded-full hover:bg-ivory-200 text-charcoal-400"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="bg-ivory-50 p-4 rounded-2xl space-y-1">
                <div className="flex justify-between">
                  <span className="text-charcoal-600">Supplier:</span>
                  <span className="font-bold text-charcoal-900">{selectedPO.supplierName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-charcoal-600">Date:</span>
                  <span className="text-charcoal-800">{selectedPO.date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-charcoal-600">Payment Status:</span>
                  <span className="font-bold text-charcoal-900">{selectedPO.paymentStatus}</span>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-bold text-charcoal-900 uppercase tracking-wider text-[11px]">Billed Ingredients</h4>
                <div className="divide-y divide-ivory-200 border border-ivory-200 rounded-xl overflow-hidden">
                  {selectedPO.items.map((item, idx) => (
                    <div key={idx} className="p-2.5 flex justify-between bg-white">
                      <span>{item.quantity} {item.unit} {item.name}</span>
                      <span className="font-mono font-bold">₹{item.total || (item.quantity * item.unitPrice)}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-ivory-100/70 p-3 rounded-xl space-y-1 font-mono">
                <div className="flex justify-between text-charcoal-600">
                  <span>Subtotal:</span>
                  <span>₹{selectedPO.subtotal}</span>
                </div>
                <div className="flex justify-between text-charcoal-600">
                  <span>GST (5%):</span>
                  <span>₹{selectedPO.tax}</span>
                </div>
                <div className="flex justify-between font-bold text-charcoal-900 text-sm pt-1 border-t border-ivory-300">
                  <span>Total Payable:</span>
                  <span className="text-terracotta-600 font-serif">₹{selectedPO.grandTotal}</span>
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  onClick={() => setSelectedPO(null)}
                  className="px-5 py-2 rounded-full bg-charcoal-900 text-white font-bold"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};
