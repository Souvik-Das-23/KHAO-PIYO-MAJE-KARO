import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Eye, 
  ArrowUpDown, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle2, 
  Clock, 
  Truck, 
  Flame, 
  PackageCheck,
  X,
  Phone,
  MapPin,
  Receipt
} from 'lucide-react';

export const RecentOrdersTable = ({ orders, onUpdateStatus }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortField, setSortField] = useState('date'); // 'date' | 'amount'
  const [sortAsc, setSortAsc] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5;

  const [selectedOrder, setSelectedOrder] = useState(null);

  // Filter & Sort Pipeline
  const filteredOrders = useMemo(() => {
    return orders.filter(order => {
      // Status filter
      if (statusFilter !== 'all') {
        if (statusFilter === 'active' && order.status === 'Delivered') return false;
        if (statusFilter === 'delivered' && order.status !== 'Delivered') return false;
      }

      // Search term
      if (searchTerm.trim()) {
        const query = searchTerm.toLowerCase();
        const matchesId = order.orderId?.toLowerCase().includes(query);
        const matchesName = order.customer?.name?.toLowerCase().includes(query);
        const matchesItem = order.items?.some(i => i.name.toLowerCase().includes(query));
        if (!matchesId && !matchesName && !matchesItem) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortField === 'amount') {
        const valA = a.pricing?.grandTotal || 0;
        const valB = b.pricing?.grandTotal || 0;
        return sortAsc ? valA - valB : valB - valA;
      }
      // 'date'
      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();
      return sortAsc ? dateA - dateB : dateB - dateA;
    });
  }, [orders, statusFilter, searchTerm, sortField, sortAsc]);

  // Pagination slice
  const totalPages = Math.ceil(filteredOrders.length / pageSize) || 1;
  const paginatedOrders = filteredOrders.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Delivered':
        return 'bg-emerald-50 text-emerald-800 border-emerald-300';
      case 'Out for Delivery':
        return 'bg-amber-50 text-amber-800 border-amber-300';
      case 'Preparing Your Food':
        return 'bg-terracotta-50 text-terracotta-800 border-terracotta-300';
      default:
        return 'bg-saffron-50 text-saffron-800 border-saffron-300';
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-ivory-300 shadow-soft-sm space-y-6">
      
      {/* Table Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-ivory-200">
        <div>
          <h3 className="font-serif font-bold text-xl text-charcoal-900">
            Recent Banquet Orders
          </h3>
          <p className="text-xs text-charcoal-500">
            Manage live orders, monitor status transitions, and review patron bills
          </p>
        </div>

        {/* Filter pills & search */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Quick status tabs */}
          <div className="flex rounded-xl bg-ivory-100 p-1 border border-ivory-300 text-xs">
            <button
              onClick={() => { setStatusFilter('all'); setCurrentPage(1); }}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                statusFilter === 'all' ? 'bg-charcoal-900 text-ivory-50 shadow-sm' : 'text-charcoal-600 hover:text-charcoal-900'
              }`}
            >
              All ({orders.length})
            </button>
            <button
              onClick={() => { setStatusFilter('active'); setCurrentPage(1); }}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                statusFilter === 'active' ? 'bg-charcoal-900 text-ivory-50 shadow-sm' : 'text-charcoal-600 hover:text-charcoal-900'
              }`}
            >
              Active
            </button>
            <button
              onClick={() => { setStatusFilter('delivered'); setCurrentPage(1); }}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                statusFilter === 'delivered' ? 'bg-charcoal-900 text-ivory-50 shadow-sm' : 'text-charcoal-600 hover:text-charcoal-900'
              }`}
            >
              Delivered
            </button>
          </div>

          {/* Search box */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-charcoal-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              placeholder="Search ID or patron..."
              className="pl-8 pr-3 py-1.5 text-xs bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none focus:border-terracotta-500 text-charcoal-900 w-44 sm:w-56"
            />
          </div>
        </div>
      </div>

      {/* Orders Table (Desktop) */}
      <div className="overflow-x-auto hidden sm:block">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-ivory-300 text-charcoal-400 font-semibold uppercase tracking-wider text-[11px]">
              <th className="py-3 px-3">Order ID</th>
              <th className="py-3 px-3">Patron Name</th>
              <th 
                className="py-3 px-3 cursor-pointer hover:text-charcoal-800"
                onClick={() => { setSortField('date'); setSortAsc(!sortAsc); }}
              >
                <div className="flex items-center gap-1">
                  <span>Order Time</span>
                  <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>
              <th className="py-3 px-3">Items Summary</th>
              <th 
                className="py-3 px-3 cursor-pointer hover:text-charcoal-800 text-right"
                onClick={() => { setSortField('amount'); setSortAsc(!sortAsc); }}
              >
                <div className="flex items-center justify-end gap-1">
                  <span>Amount</span>
                  <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>
              <th className="py-3 px-3 text-center">Payment</th>
              <th className="py-3 px-3 text-center">Status</th>
              <th className="py-3 px-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ivory-100 font-medium">
            {paginatedOrders.map((ord) => (
              <tr key={ord.orderId} className="hover:bg-ivory-50/80 transition-colors">
                <td className="py-3.5 px-3 font-mono font-bold text-charcoal-900">
                  #{ord.orderId}
                </td>
                <td className="py-3.5 px-3">
                  <span className="font-serif font-bold text-charcoal-900 block">
                    {ord.customer?.name}
                  </span>
                  <span className="text-[10px] text-charcoal-400">
                    {ord.customer?.phone}
                  </span>
                </td>
                <td className="py-3.5 px-3 text-charcoal-600">
                  <span className="block">{new Date(ord.createdAt).toLocaleDateString()}</span>
                  <span className="text-[10px] text-charcoal-400">
                    {new Date(ord.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </td>
                <td className="py-3.5 px-3 max-w-xs truncate text-charcoal-700">
                  {ord.items?.map(i => `${i.quantity}x ${i.name}`).join(', ')}
                </td>
                <td className="py-3.5 px-3 text-right font-serif font-bold text-sm text-charcoal-900">
                  ₹{ord.pricing?.grandTotal}
                </td>
                <td className="py-3.5 px-3 text-center">
                  <span className="text-[11px] font-semibold text-charcoal-700 bg-ivory-100 px-2 py-0.5 rounded border border-ivory-300">
                    {ord.paymentMethod?.split(' ')[0]}
                  </span>
                </td>
                <td className="py-3.5 px-3 text-center">
                  <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold border uppercase tracking-wider ${getStatusBadge(ord.status)}`}>
                    {ord.status}
                  </span>
                </td>
                <td className="py-3.5 px-3 text-right">
                  <button
                    onClick={() => setSelectedOrder(ord)}
                    className="p-1.5 rounded-lg bg-ivory-100 hover:bg-terracotta-500 hover:text-white text-charcoal-600 transition-colors inline-flex items-center gap-1 text-[11px] font-semibold"
                    title="View details"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span className="hidden lg:inline">Inspect</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Orders Card List (Mobile) */}
      <div className="sm:hidden space-y-3">
        {paginatedOrders.map((ord) => (
          <div key={ord.orderId} className="p-4 rounded-2xl border border-ivory-200 bg-ivory-50/50 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono font-bold text-xs text-charcoal-900">
                #{ord.orderId}
              </span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border uppercase ${getStatusBadge(ord.status)}`}>
                {ord.status}
              </span>
            </div>

            <div className="flex justify-between items-baseline">
              <div>
                <strong className="font-serif text-sm text-charcoal-900 block">{ord.customer?.name}</strong>
                <span className="text-[11px] text-charcoal-500">{ord.items?.length} items • {ord.paymentMethod}</span>
              </div>
              <span className="font-serif font-bold text-base text-terracotta-600">
                ₹{ord.pricing?.grandTotal}
              </span>
            </div>

            <div className="pt-2 border-t border-ivory-200 flex justify-end">
              <button
                onClick={() => setSelectedOrder(ord)}
                className="px-4 py-1.5 rounded-full bg-charcoal-900 text-ivory-50 text-xs font-semibold flex items-center gap-1.5"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>View Full Details</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination Footer */}
      <div className="pt-4 border-t border-ivory-200 flex items-center justify-between text-xs text-charcoal-500">
        <span>
          Showing <strong>{paginatedOrders.length}</strong> of <strong>{filteredOrders.length}</strong> banquet orders
        </span>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
            className="p-1.5 rounded-lg border border-ivory-300 disabled:opacity-30 hover:bg-ivory-100"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="font-bold text-charcoal-900">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
            disabled={currentPage === totalPages}
            className="p-1.5 rounded-lg border border-ivory-300 disabled:opacity-30 hover:bg-ivory-100"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Detailed Order Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-charcoal-900/60 backdrop-blur-sm">
          <div className="w-full max-w-xl bg-white rounded-3xl p-6 sm:p-8 border border-ivory-300 shadow-2xl space-y-6 relative max-h-[90vh] overflow-y-auto">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-ivory-200">
              <div className="flex items-center gap-2">
                <Receipt className="w-5 h-5 text-terracotta-600" />
                <h3 className="font-serif font-bold text-lg text-charcoal-900">
                  Banquet Order Details #{selectedOrder.orderId}
                </h3>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="p-1.5 rounded-full hover:bg-ivory-200 text-charcoal-400 hover:text-charcoal-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Status changer pill */}
            <div className="bg-ivory-50 p-4 rounded-2xl border border-ivory-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
              <div>
                <span className="text-charcoal-400 uppercase text-[10px] font-semibold block">Order Status Workflow:</span>
                <strong className="text-sm text-charcoal-900">{selectedOrder.status}</strong>
              </div>

              {/* Status Update Dropdown */}
              <select
                value={selectedOrder.status}
                onChange={(e) => {
                  const newStatus = e.target.value;
                  onUpdateStatus(selectedOrder.orderId, newStatus);
                  setSelectedOrder({ ...selectedOrder, status: newStatus });
                }}
                className="px-3 py-1.5 rounded-xl bg-white border border-ivory-300 text-xs font-bold text-charcoal-900 focus:outline-none focus:border-terracotta-500 cursor-pointer"
              >
                <option value="Order Placed">1. Order Placed</option>
                <option value="Preparing Your Food">2. Preparing Your Food</option>
                <option value="Ready for Pickup">3. Ready for Pickup</option>
                <option value="Out for Delivery">4. Out for Delivery</option>
                <option value="Delivered">5. Delivered</option>
              </select>
            </div>

            {/* Customer & Delivery Information */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-ivory-50 border border-ivory-200 space-y-1">
                <span className="text-charcoal-400 font-semibold uppercase text-[10px] block">Patron Contact</span>
                <strong className="text-sm font-serif text-charcoal-900 block">{selectedOrder.customer?.name}</strong>
                <span className="text-charcoal-600 block">{selectedOrder.customer?.phone}</span>
                <span className="text-charcoal-500 block">{selectedOrder.customer?.email}</span>
              </div>

              <div className="p-4 rounded-2xl bg-ivory-50 border border-ivory-200 space-y-1">
                <span className="text-charcoal-400 font-semibold uppercase text-[10px] block">Destination</span>
                {selectedOrder.deliveryAddress ? (
                  <>
                    <p className="font-medium text-charcoal-800 leading-snug">{selectedOrder.deliveryAddress.street}</p>
                    <span className="text-charcoal-500 block">{selectedOrder.deliveryAddress.city} - {selectedOrder.deliveryAddress.pincode}</span>
                  </>
                ) : (
                  <p className="font-medium text-charcoal-800">Palace Takeaway / Counter Pickup</p>
                )}
              </div>
            </div>

            {/* Dishes list */}
            <div className="space-y-3">
              <span className="text-xs font-serif font-bold text-charcoal-900 block">Ordered Dishes</span>
              <div className="divide-y divide-ivory-100 border border-ivory-200 rounded-2xl p-3 bg-white space-y-2">
                {selectedOrder.items?.map((it, idx) => (
                  <div key={idx} className="pt-2 first:pt-0 flex items-center justify-between text-xs">
                    <div>
                      <strong className="text-charcoal-900 font-serif">{it.quantity}x {it.name}</strong>
                      {it.portion && <span className="text-[10px] text-charcoal-400 block">{it.portion.name}</span>}
                    </div>
                    <span className="font-bold text-charcoal-900">₹{it.price * it.quantity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Financial Summary */}
            <div className="p-4 rounded-2xl bg-ivory-50 border border-ivory-200 space-y-1.5 text-xs text-charcoal-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{selectedOrder.pricing?.subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>GST Taxes (5%)</span>
                <span>₹{selectedOrder.pricing?.taxes}</span>
              </div>
              <div className="flex justify-between">
                <span>Packaging & Hospitality</span>
                <span>₹{selectedOrder.pricing?.serviceCharge}</span>
              </div>
              {selectedOrder.pricing?.discount > 0 && (
                <div className="flex justify-between text-terracotta-600 font-semibold">
                  <span>Coupon Discount</span>
                  <span>-₹{selectedOrder.pricing?.discount}</span>
                </div>
              )}
              <div className="pt-2 border-t border-ivory-300 flex justify-between font-serif font-bold text-base text-charcoal-900">
                <span>Grand Total</span>
                <span className="text-terracotta-600">₹{selectedOrder.pricing?.grandTotal}</span>
              </div>
            </div>

            {/* Close action */}
            <div className="text-right">
              <button
                onClick={() => setSelectedOrder(null)}
                className="px-6 py-2.5 rounded-full bg-charcoal-900 hover:bg-charcoal-800 text-ivory-50 text-xs font-bold uppercase tracking-wider transition-colors"
              >
                Close Inspector
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
