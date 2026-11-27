import React, { useState, useMemo } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { useInventory } from '../../context/InventoryContext';
import { useToast } from '../../context/ToastContext';
import { 
  Boxes, 
  Search, 
  Plus, 
  ArrowDownRight, 
  ArrowUpRight, 
  AlertTriangle, 
  History, 
  X,
  PackageCheck,
  CheckCircle2,
  Trash2,
  Edit
} from 'lucide-react';

export const AdminInventoryPage = () => {
  const { 
    ingredients, 
    history, 
    lowStockIngredients, 
    stockIn, 
    stockOut, 
    addIngredient, 
    updateIngredient, 
    deleteIngredient 
  } = useInventory();
  const { showToast } = useToast();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewHistory, setViewHistory] = useState(false);

  // Stock In / Out Modal
  const [adjustModal, setAdjustModal] = useState({ open: false, type: 'IN', ingredient: null });
  const [adjustAmount, setAdjustAmount] = useState('');
  const [adjustReason, setAdjustReason] = useState('');

  // Add Ingredient Modal
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [newIng, setNewIng] = useState({
    name: '',
    category: 'Spices & Aromatics',
    currentStock: 10,
    unit: 'kg',
    minStock: 5,
    unitPrice: 250
  });

  const categories = useMemo(() => {
    const set = new Set(ingredients.map(i => i.category));
    return ['All', ...Array.from(set)];
  }, [ingredients]);

  const filteredIngredients = useMemo(() => {
    return ingredients.filter(ing => {
      const matchSearch = !searchTerm || ing.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchCat = selectedCategory === 'All' || ing.category === selectedCategory;
      return matchSearch && matchCat;
    });
  }, [ingredients, searchTerm, selectedCategory]);

  const handleAdjustSubmit = (e) => {
    e.preventDefault();
    if (!adjustAmount || Number(adjustAmount) <= 0) return;

    if (adjustModal.type === 'IN') {
      stockIn(adjustModal.ingredient.id, adjustAmount, adjustReason || 'Manual Restock Batch');
      showToast(`Restocked ${adjustAmount} ${adjustModal.ingredient.unit} of ${adjustModal.ingredient.name}`, 'success');
    } else {
      stockOut(adjustModal.ingredient.id, adjustAmount, adjustReason || 'Manual Waste / Audit Adjustment');
      showToast(`Deducted ${adjustAmount} ${adjustModal.ingredient.unit} of ${adjustModal.ingredient.name}`, 'info');
    }

    setAdjustModal({ open: false, type: 'IN', ingredient: null });
    setAdjustAmount('');
    setAdjustReason('');
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!newIng.name.trim()) return;
    addIngredient(newIng);
    showToast(`Added ${newIng.name} to Pantry Inventory!`, 'success');
    setAddModalOpen(false);
    setNewIng({ name: '', category: 'Spices & Aromatics', currentStock: 10, unit: 'kg', minStock: 5, unitPrice: 250 });
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-ivory-300 gap-4">
          <div>
            <h1 className="font-serif font-bold text-2xl sm:text-3xl text-charcoal-900 tracking-tight">
              Pantry & Raw Inventory
            </h1>
            <p className="text-xs sm:text-sm text-charcoal-600 mt-1">
              Ingredient stock tracking, auto-deduction on kitchen prep, supplier replenishment, and alerts
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewHistory(!viewHistory)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-ivory-200 hover:bg-ivory-300 text-charcoal-800 text-xs font-bold transition-colors"
            >
              <History className="w-4 h-4" />
              <span>{viewHistory ? 'View Ingredients' : 'Stock Audit Log'}</span>
            </button>
            <button
              onClick={() => setAddModalOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-terracotta-500 hover:bg-terracotta-600 text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-soft-sm shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Add Ingredient</span>
            </button>
          </div>
        </div>

        {/* Low Stock Warning Banner */}
        {lowStockIngredients.length > 0 && (
          <div className="bg-amber-50 border border-amber-300 rounded-2xl p-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-amber-500 text-white">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-sm text-amber-950">
                  {lowStockIngredients.length} Ingredient{lowStockIngredients.length > 1 ? 's' : ''} Below Minimum Reorder Threshold!
                </h4>
                <p className="text-xs text-amber-800 mt-0.5">
                  {lowStockIngredients.map(i => `${i.name} (${i.currentStock} ${i.unit})`).join(', ')}
                </p>
              </div>
            </div>
            <span className="text-xs font-bold text-amber-900 uppercase tracking-wider shrink-0 bg-amber-200 px-3 py-1 rounded-full">
              Attention Needed
            </span>
          </div>
        )}

        {/* Audit Log View */}
        {viewHistory ? (
          <div className="bg-white rounded-2xl border border-ivory-300 shadow-soft-sm overflow-hidden">
            <div className="p-4 bg-ivory-100/70 border-b border-ivory-300 flex items-center justify-between">
              <h3 className="font-serif font-bold text-base text-charcoal-900">Inventory Transaction History</h3>
              <span className="text-xs text-charcoal-500">Showing last {history.length} transactions</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-ivory-50 border-b border-ivory-200 text-charcoal-700 font-semibold uppercase text-[11px]">
                  <tr>
                    <th className="py-3 px-4">Date & Time</th>
                    <th className="py-3 px-4">Ingredient</th>
                    <th className="py-3 px-4">Movement Type</th>
                    <th className="py-3 px-4">Quantity</th>
                    <th className="py-3 px-4">Reason / Linked Order</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ivory-200">
                  {history.map((tx) => (
                    <tr key={tx.id} className="hover:bg-ivory-50/50">
                      <td className="py-3 px-4 text-charcoal-500 font-mono text-xs">
                        {new Date(tx.date).toLocaleString()}
                      </td>
                      <td className="py-3 px-4 font-semibold text-charcoal-900">
                        {tx.ingredientName}
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          tx.type === 'PURCHASE'
                            ? 'bg-emerald-100 text-emerald-800'
                            : tx.type === 'DEDUCTION'
                            ? 'bg-orange-100 text-orange-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}>
                          {tx.type}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-mono font-bold">
                        {tx.quantity > 0 ? `+${tx.quantity}` : tx.quantity} {tx.unit}
                      </td>
                      <td className="py-3 px-4 text-charcoal-600">
                        {tx.reason} {tx.orderId && <strong className="text-terracotta-600">({tx.orderId})</strong>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          /* Ingredients Table View */
          <div className="space-y-4">
            {/* Toolbar */}
            <div className="bg-white rounded-2xl p-4 border border-ivory-300 shadow-soft-sm flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="relative w-full md:w-80">
                <Search className="w-4 h-4 text-charcoal-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search ingredient by name..."
                  className="w-full pl-10 pr-4 py-2 bg-ivory-50 border border-ivory-300 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-terracotta-500"
                />
              </div>

              <div className="flex items-center gap-2 w-full md:w-auto">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-3 py-2 bg-ivory-50 border border-ivory-300 rounded-xl text-xs font-medium text-charcoal-800 focus:outline-none"
                >
                  {categories.map(c => (
                    <option key={c} value={c}>{c === 'All' ? 'All Pantry Categories' : c}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl border border-ivory-300 shadow-soft-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-ivory-100/70 border-b border-ivory-300 text-charcoal-700 font-semibold uppercase text-[11px]">
                    <tr>
                      <th className="py-3.5 px-4">Ingredient</th>
                      <th className="py-3.5 px-4">Category</th>
                      <th className="py-3.5 px-4">Current Stock</th>
                      <th className="py-3.5 px-4">Min. Threshold</th>
                      <th className="py-3.5 px-4">Unit Cost</th>
                      <th className="py-3.5 px-4">Health Status</th>
                      <th className="py-3.5 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ivory-200">
                    {filteredIngredients.map((ing) => {
                      const isLow = ing.currentStock <= ing.minStock;
                      return (
                        <tr key={ing.id} className="hover:bg-ivory-50/60 transition-colors">
                          <td className="py-3.5 px-4">
                            <div className="font-bold text-charcoal-900">{ing.name}</div>
                            <span className="text-[11px] text-charcoal-400">Last restock: {ing.lastRestocked || 'Recent'}</span>
                          </td>
                          <td className="py-3.5 px-4 text-charcoal-600 font-medium">
                            {ing.category}
                          </td>
                          <td className="py-3.5 px-4 font-mono font-bold text-charcoal-900 text-sm">
                            {ing.currentStock} <span className="text-xs font-normal text-charcoal-500">{ing.unit}</span>
                          </td>
                          <td className="py-3.5 px-4 text-charcoal-600 font-mono">
                            {ing.minStock} {ing.unit}
                          </td>
                          <td className="py-3.5 px-4 font-serif font-semibold text-charcoal-900">
                            ₹{ing.unitPrice} / {ing.unit}
                          </td>
                          <td className="py-3.5 px-4">
                            {isLow ? (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-100 text-rose-800 border border-rose-200">
                                <AlertTriangle className="w-3 h-3" /> Low Stock
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
                                <CheckCircle2 className="w-3 h-3" /> Adequate
                              </span>
                            )}
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={() => setAdjustModal({ open: true, type: 'IN', ingredient: ing })}
                                title="Stock In / Restock"
                                className="px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold text-xs flex items-center gap-1 transition-colors"
                              >
                                <ArrowDownRight className="w-3.5 h-3.5" />
                                <span>Restock</span>
                              </button>
                              <button
                                onClick={() => setAdjustModal({ open: true, type: 'OUT', ingredient: ing })}
                                title="Stock Out / Wastage"
                                className="px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs flex items-center gap-1 transition-colors"
                              >
                                <ArrowUpRight className="w-3.5 h-3.5" />
                                <span>Waste</span>
                              </button>
                              <button
                                onClick={() => {
                                  if (window.confirm(`Delete ${ing.name} from inventory?`)) {
                                    deleteIngredient(ing.id);
                                    showToast(`Deleted ${ing.name}`, 'info');
                                  }
                                }}
                                className="p-1.5 rounded-lg text-charcoal-400 hover:text-rose-600 transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Stock Adjustment Modal */}
        {adjustModal.open && adjustModal.ingredient && (
          <div className="fixed inset-0 bg-charcoal-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-md w-full p-6 border border-ivory-300 shadow-soft-2xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-ivory-300">
                <h3 className="font-serif font-bold text-xl text-charcoal-900">
                  {adjustModal.type === 'IN' ? 'Stock In (Restock)' : 'Stock Out (Waste / Audit)'}
                </h3>
                <button
                  onClick={() => setAdjustModal({ open: false, type: 'IN', ingredient: null })}
                  className="p-1.5 rounded-full hover:bg-ivory-200 text-charcoal-400"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="bg-ivory-50 p-3 rounded-2xl text-xs space-y-1">
                <div className="font-bold text-charcoal-900">{adjustModal.ingredient.name}</div>
                <div className="text-charcoal-600">
                  Current Stock: <strong>{adjustModal.ingredient.currentStock} {adjustModal.ingredient.unit}</strong>
                </div>
              </div>

              <form onSubmit={handleAdjustSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="font-semibold text-charcoal-700 block mb-1">
                    Quantity ({adjustModal.ingredient.unit}) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0.01"
                    required
                    value={adjustAmount}
                    onChange={(e) => setAdjustAmount(e.target.value)}
                    placeholder={`e.g. 10`}
                    className="w-full px-3.5 py-2.5 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none focus:border-terracotta-500"
                  />
                </div>

                <div>
                  <label className="font-semibold text-charcoal-700 block mb-1">Reason / Note</label>
                  <input
                    type="text"
                    value={adjustReason}
                    onChange={(e) => setAdjustReason(e.target.value)}
                    placeholder={adjustModal.type === 'IN' ? 'Supplier Delivery / Fresh Restock' : 'Spoilage / Broken clay seal / Recipe audit'}
                    className="w-full px-3.5 py-2.5 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setAdjustModal({ open: false, type: 'IN', ingredient: null })}
                    className="px-4 py-2 rounded-full bg-ivory-200 text-charcoal-700 font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className={`px-6 py-2 rounded-full font-bold uppercase tracking-wider text-white ${
                      adjustModal.type === 'IN' ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-rose-600 hover:bg-rose-700'
                    }`}
                  >
                    Confirm {adjustModal.type === 'IN' ? 'Restock' : 'Deduction'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Add Ingredient Modal */}
        {addModalOpen && (
          <div className="fixed inset-0 bg-charcoal-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-lg w-full p-6 border border-ivory-300 shadow-soft-2xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-ivory-300">
                <h3 className="font-serif font-bold text-xl text-charcoal-900">Add Raw Ingredient</h3>
                <button
                  onClick={() => setAddModalOpen(false)}
                  className="p-1.5 rounded-full hover:bg-ivory-200 text-charcoal-400"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAddSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="font-semibold text-charcoal-700 block mb-1">Ingredient Name *</label>
                  <input
                    type="text"
                    required
                    value={newIng.name}
                    onChange={(e) => setNewIng({ ...newIng, name: e.target.value })}
                    placeholder="e.g. Star Anise (Chakra Phool)"
                    className="w-full px-3.5 py-2 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="font-semibold text-charcoal-700 block mb-1">Category</label>
                    <select
                      value={newIng.category}
                      onChange={(e) => setNewIng({ ...newIng, category: e.target.value })}
                      className="w-full px-3.5 py-2 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none"
                    >
                      <option value="Spices & Aromatics">Spices & Aromatics</option>
                      <option value="Dairy & Fats">Dairy & Fats</option>
                      <option value="Grains & Flours">Grains & Flours</option>
                      <option value="Meats & Poultry">Meats & Poultry</option>
                      <option value="Packaging & Serveware">Packaging & Serveware</option>
                      <option value="Garnish & Decor">Garnish & Decor</option>
                    </select>
                  </div>
                  <div>
                    <label className="font-semibold text-charcoal-700 block mb-1">Unit of Measure</label>
                    <select
                      value={newIng.unit}
                      onChange={(e) => setNewIng({ ...newIng, unit: e.target.value })}
                      className="w-full px-3.5 py-2 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none"
                    >
                      <option value="kg">kg (Kilograms)</option>
                      <option value="g">g (Grams)</option>
                      <option value="L">L (Litres)</option>
                      <option value="pcs">pcs (Pieces)</option>
                      <option value="sheets">sheets</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="font-semibold text-charcoal-700 block mb-1">Opening Stock</label>
                    <input
                      type="number"
                      min="0"
                      value={newIng.currentStock}
                      onChange={(e) => setNewIng({ ...newIng, currentStock: e.target.value })}
                      className="w-full px-3 py-2 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-charcoal-700 block mb-1">Min Threshold</label>
                    <input
                      type="number"
                      min="1"
                      value={newIng.minStock}
                      onChange={(e) => setNewIng({ ...newIng, minStock: e.target.value })}
                      className="w-full px-3 py-2 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-charcoal-700 block mb-1">Unit Cost (₹)</label>
                    <input
                      type="number"
                      min="0"
                      value={newIng.unitPrice}
                      onChange={(e) => setNewIng({ ...newIng, unitPrice: e.target.value })}
                      className="w-full px-3 py-2 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-ivory-200">
                  <button
                    type="button"
                    onClick={() => setAddModalOpen(false)}
                    className="px-4 py-2 rounded-full bg-ivory-200 text-charcoal-700 font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 rounded-full bg-terracotta-500 hover:bg-terracotta-600 text-white font-bold uppercase tracking-wider"
                  >
                    Save Ingredient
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
