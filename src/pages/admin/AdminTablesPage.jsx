import React, { useState } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { useReservations } from '../../context/ReservationContext';
import { useOrders } from '../../context/OrderContext';
import { useToast } from '../../context/ToastContext';
import { 
  Grid, 
  Plus, 
  Trash2, 
  Edit3, 
  Users, 
  MapPin, 
  Utensils, 
  CheckCircle2, 
  X, 
  Clock, 
  Link as LinkIcon,
  Sparkles
} from 'lucide-react';

export const AdminTablesPage = () => {
  const { tables, addTable, updateTable, deleteTable, linkDineInOrderToTable } = useReservations();
  const { orders } = useOrders();
  const { showToast } = useToast();

  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editingTable, setEditingTable] = useState(null);
  const [selectedTable, setSelectedTable] = useState(null);

  // Form
  const [formData, setFormData] = useState({
    number: '',
    capacity: 4,
    location: 'The Saffron Hall'
  });

  const handleOpenAdd = () => {
    setEditingTable(null);
    setFormData({
      number: `Table ${tables.length + 1}`,
      capacity: 4,
      location: 'The Saffron Hall'
    });
    setAddModalOpen(true);
  };

  const handleOpenEdit = (t) => {
    setEditingTable(t);
    setFormData({
      number: t.number,
      capacity: t.capacity,
      location: t.location
    });
    setAddModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.number.trim()) return;

    if (editingTable) {
      updateTable(editingTable.id, formData);
      showToast(`Updated ${formData.number}`, 'success');
    } else {
      addTable(formData);
      showToast(`Added ${formData.number} to floor plan!`, 'success');
    }
    setAddModalOpen(false);
  };

  const handleStatusChange = (id, newStatus) => {
    updateTable(id, { status: newStatus });
    showToast(`Table status changed to ${newStatus}`, 'info');
  };

  const handleLinkOrder = (tableId, orderId) => {
    linkDineInOrderToTable(tableId, orderId);
    showToast(`Linked order #${orderId} to table!`, 'success');
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-ivory-300 gap-4">
          <div>
            <h1 className="font-serif font-bold text-2xl sm:text-3xl text-charcoal-900 tracking-tight">
              Interactive Restaurant Floor Plan
            </h1>
            <p className="text-xs sm:text-sm text-charcoal-600 mt-1">
              Visual seat mapping: manage table capacities, track live dining occupancy, and link dine-in tickets
            </p>
          </div>
          <button
            onClick={handleOpenAdd}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-terracotta-500 hover:bg-terracotta-600 text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-soft-sm shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Add Dining Table</span>
          </button>
        </div>

        {/* Legend */}
        <div className="bg-white rounded-2xl p-4 border border-ivory-300 shadow-soft-sm flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-3.5 rounded-full bg-emerald-500" />
              <span className="font-semibold text-charcoal-800">Available ({tables.filter(t => t.status === 'Available').length})</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-3.5 rounded-full bg-rose-500" />
              <span className="font-semibold text-charcoal-800">Occupied / Dining ({tables.filter(t => t.status === 'Occupied').length})</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-3.5 rounded-full bg-amber-500" />
              <span className="font-semibold text-charcoal-800">Reserved ({tables.filter(t => t.status === 'Reserved').length})</span>
            </div>
          </div>
          <span className="text-charcoal-500 font-medium">Total Capacity: {tables.reduce((sum, t) => sum + t.capacity, 0)} Covers</span>
        </div>

        {/* Interactive Floor Plan Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {tables.map((table) => {
            const isAvailable = table.status === 'Available';
            const isOccupied = table.status === 'Occupied';
            const isReserved = table.status === 'Reserved';

            return (
              <div
                key={table.id}
                className={`rounded-3xl border-2 p-6 transition-all flex flex-col justify-between space-y-4 shadow-soft-sm ${
                  isOccupied
                    ? 'bg-rose-50/60 border-rose-300'
                    : isReserved
                    ? 'bg-amber-50/60 border-amber-300'
                    : 'bg-white border-emerald-300'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-wider text-charcoal-500">
                        {table.location}
                      </span>
                      <h3 className="font-serif font-bold text-xl text-charcoal-900 mt-0.5">
                        {table.number}
                      </h3>
                    </div>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      isOccupied ? 'bg-rose-600 text-white' :
                      isReserved ? 'bg-amber-500 text-white' :
                      'bg-emerald-600 text-white'
                    }`}>
                      {table.status}
                    </span>
                  </div>

                  <div className="pt-4 space-y-2 text-xs text-charcoal-600">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-terracotta-600" />
                      <span>Capacity: <strong className="text-charcoal-900">{table.capacity} Guests</strong></span>
                    </div>

                    {table.currentOrderId && (
                      <div className="p-2.5 bg-white/80 rounded-xl border border-charcoal-200 text-xs">
                        <span className="text-charcoal-500 block text-[10px] uppercase font-bold">Active Dine-in Order</span>
                        <strong className="font-mono text-charcoal-900">{table.currentOrderId}</strong>
                      </div>
                    )}
                  </div>
                </div>

                {/* Footer Controls */}
                <div className="pt-3 border-t border-charcoal-200/60 flex items-center justify-between text-xs">
                  <select
                    value={table.status}
                    onChange={(e) => handleStatusChange(table.id, e.target.value)}
                    className="py-1 px-2 bg-white border border-charcoal-300 rounded-lg text-xs font-bold text-charcoal-800 focus:outline-none"
                  >
                    <option value="Available">Available</option>
                    <option value="Occupied">Occupied</option>
                    <option value="Reserved">Reserved</option>
                  </select>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleOpenEdit(table)}
                      className="p-1.5 rounded-lg bg-white hover:bg-terracotta-50 hover:text-terracotta-600 text-charcoal-700 border border-charcoal-200"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => {
                        if (window.confirm(`Delete ${table.number}?`)) {
                          deleteTable(table.id);
                          showToast(`Removed table`, 'info');
                        }
                      }}
                      className="p-1.5 rounded-lg bg-white hover:bg-rose-50 hover:text-rose-600 text-charcoal-700 border border-charcoal-200"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Add/Edit Table Modal */}
        {addModalOpen && (
          <div className="fixed inset-0 bg-charcoal-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-md w-full p-6 border border-ivory-300 shadow-soft-2xl space-y-4 text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-ivory-300">
                <h3 className="font-serif font-bold text-lg text-charcoal-900">
                  {editingTable ? 'Edit Table Settings' : 'Add New Floor Table'}
                </h3>
                <button
                  onClick={() => setAddModalOpen(false)}
                  className="p-1 rounded-full hover:bg-ivory-200 text-charcoal-400"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="font-semibold text-charcoal-700 block mb-1">Table Number / Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.number}
                    onChange={(e) => setFormData({ ...formData, number: e.target.value })}
                    placeholder="e.g. Table 9"
                    className="w-full px-3 py-2 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="font-semibold text-charcoal-700 block mb-1">Capacity (Covers) *</label>
                    <input
                      type="number"
                      min="1"
                      max="20"
                      required
                      value={formData.capacity}
                      onChange={(e) => setFormData({ ...formData, capacity: Number(e.target.value) })}
                      className="w-full px-3 py-2 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-charcoal-700 block mb-1">Hall Location</label>
                    <select
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full px-3 py-2 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none"
                    >
                      <option value="The Saffron Hall">The Saffron Hall</option>
                      <option value="Courtyard Sigri View">Courtyard Sigri View</option>
                      <option value="Royal Diwan Alcove">Royal Diwan Alcove</option>
                      <option value="Maharaja Private Banquet">Maharaja Private Banquet</option>
                    </select>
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
                    Save Table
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
