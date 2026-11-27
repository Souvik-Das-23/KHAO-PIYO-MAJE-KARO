import React, { useState, useMemo } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { useOrders } from '../../context/OrderContext';
import { useToast } from '../../context/ToastContext';
import { HISTORICAL_ORDERS } from '../../data/adminMockData';
import { 
  Search, 
  Filter, 
  Calendar, 
  Eye, 
  Printer, 
  XCircle, 
  CheckCircle2, 
  Clock, 
  ChefHat, 
  Truck, 
  Package, 
  AlertCircle,
  X,
  FileText,
  User,
  Phone,
  MapPin,
  CreditCard,
  Utensils
} from 'lucide-react';

const STATUS_OPTIONS = [
  'All',
  'Pending',
  'Confirmed',
  'Preparing',
  'Ready',
  'Out for Delivery',
  'Delivered',
  'Cancelled'
];

export const AdminOrdersPage = () => {
  const { orders: liveOrders, updateOrderStatus, cancelOrder } = useOrders();
  const { showToast } = useToast();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [dateFilter, setDateFilter] = useState('all'); // 'all', 'today', 'yesterday'
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [cancelModalOrder, setCancelModalOrder] = useState(null);
  const [cancelReason, setCancelReason] = useState('');
  const [invoiceOrder, setInvoiceOrder] = useState(null);

  // Combine live orders (with user modifications) and historical orders
  const allOrders = useMemo(() => {
    // Avoid duplicates if orderId matches
    const liveIds = new Set(liveOrders.map(o => o.orderId));
    const historyFiltered = HISTORICAL_ORDERS.filter(o => !liveIds.has(o.orderId));
    return [...liveOrders, ...historyFiltered];
  }, [liveOrders]);

  // Filtering
  const filteredOrders = useMemo(() => {
    return allOrders.filter(order => {
      // Search
      const search = searchTerm.toLowerCase();
      const matchSearch =
        !search ||
        (order.orderId && order.orderId.toLowerCase().includes(search)) ||
        (order.customer?.name && order.customer.name.toLowerCase().includes(search)) ||
        (order.customer?.phone && order.customer.phone.includes(search));

      // Status
      const matchStatus =
        selectedStatus === 'All' ||
        (selectedStatus === 'Pending' && (order.status === 'Pending' || order.status === 'Order Placed')) ||
        (selectedStatus === 'Preparing' && (order.status === 'Preparing' || order.status === 'Preparing Your Food')) ||
        (selectedStatus === 'Ready' && (order.status === 'Ready' || order.status === 'Ready for Pickup')) ||
        order.status === selectedStatus;

      // Date
      let matchDate = true;
      if (dateFilter === 'today') {
        const orderDate = new Date(order.createdAt).toDateString();
        const today = new Date().toDateString();
        matchDate = orderDate === today;
      } else if (dateFilter === 'yesterday') {
        const orderDate = new Date(order.createdAt).toDateString();
        const yesterday = new Date(Date.now() - 86400000).toDateString();
        matchDate = orderDate === yesterday;
      }

      return matchSearch && matchStatus && matchDate;
    });
  }, [allOrders, searchTerm, selectedStatus, dateFilter]);

  const handleStatusChange = (orderId, newStatus) => {
    if (newStatus === 'Cancelled') {
      const order = allOrders.find(o => o.orderId === orderId);
      setCancelModalOrder(order);
      setCancelReason('Customer requested cancellation / Ingredient unavailable');
      return;
    }
    updateOrderStatus(orderId, newStatus);
    showToast(`Order #${orderId} marked as ${newStatus}`, 'success');
  };

  const confirmCancellation = () => {
    if (!cancelModalOrder) return;
    cancelOrder(cancelModalOrder.orderId, cancelReason);
    showToast(`Order #${cancelModalOrder.orderId} cancelled`, 'info');
    setCancelModalOrder(null);
    setCancelReason('');
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Pending':
      case 'Order Placed':
        return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 border border-amber-200"><Clock className="w-3 h-3" /> Pending</span>;
      case 'Confirmed':
        return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 border border-blue-200"><CheckCircle2 className="w-3 h-3" /> Confirmed</span>;
      case 'Preparing':
      case 'Preparing Your Food':
        return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-orange-100 text-orange-800 border border-orange-200"><ChefHat className="w-3 h-3" /> Preparing</span>;
      case 'Ready':
      case 'Ready for Pickup':
        return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-purple-100 text-purple-800 border border-purple-200"><Package className="w-3 h-3" /> Ready</span>;
      case 'Out for Delivery':
        return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-100 text-indigo-800 border border-indigo-200"><Truck className="w-3 h-3" /> On Way</span>;
      case 'Delivered':
        return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200"><CheckCircle2 className="w-3 h-3" /> Delivered</span>;
      case 'Cancelled':
        return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-100 text-rose-800 border border-rose-200"><XCircle className="w-3 h-3" /> Cancelled</span>;
      default:
        return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-800">{status}</span>;
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-ivory-300 gap-4">
          <div>
            <h1 className="font-serif font-bold text-2xl sm:text-3xl text-charcoal-900 tracking-tight">
              Order Operations & Logistics
            </h1>
            <p className="text-xs sm:text-sm text-charcoal-600 mt-1">
              Real-time dispatch, table deliveries, status progression, and thermal print receipts
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-charcoal-500">
              Total {filteredOrders.length} Feast Orders
            </span>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-white rounded-2xl p-4 border border-ivory-300 shadow-soft-sm flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-charcoal-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by Order ID or Patron..."
              className="w-full pl-10 pr-4 py-2 bg-ivory-50 border border-ivory-300 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-terracotta-500"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {/* Status Filter Dropdown */}
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 bg-ivory-50 border border-ivory-300 rounded-xl text-xs font-medium text-charcoal-800 focus:outline-none"
            >
              {STATUS_OPTIONS.map(st => (
                <option key={st} value={st}>{st === 'All' ? 'All Statuses' : st}</option>
              ))}
            </select>

            {/* Date Filter */}
            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="px-3 py-2 bg-ivory-50 border border-ivory-300 rounded-xl text-xs font-medium text-charcoal-800 focus:outline-none"
            >
              <option value="all">All Dates</option>
              <option value="today">Today's Orders</option>
              <option value="yesterday">Yesterday</option>
            </select>
          </div>
        </div>

        {/* Orders Table */}
        <div className="bg-white rounded-2xl border border-ivory-300 shadow-soft-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-ivory-100/70 border-b border-ivory-300 text-charcoal-700 font-semibold uppercase tracking-wider text-[11px]">
                <tr>
                  <th className="py-3.5 px-4">Order ID & Time</th>
                  <th className="py-3.5 px-4">Patron & Contact</th>
                  <th className="py-3.5 px-4">Ordered Dishes</th>
                  <th className="py-3.5 px-4">Amount</th>
                  <th className="py-3.5 px-4">Payment</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ivory-200">
                {filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="text-center py-12 text-charcoal-400 font-medium">
                      No matching restaurant orders found.
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map(order => {
                    const itemCount = order.items?.reduce((s, i) => s + (i.quantity || 1), 0) || 0;
                    return (
                      <tr key={order.orderId} className="hover:bg-ivory-50/60 transition-colors">
                        <td className="py-3.5 px-4 font-mono font-semibold text-charcoal-900">
                          <div>{order.orderId}</div>
                          <span className="text-[11px] font-sans font-normal text-charcoal-400">
                            {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="font-semibold text-charcoal-900">{order.customer?.name || 'Guest Diner'}</div>
                          <div className="text-[11px] text-charcoal-500">{order.customer?.phone || '+91 98111 22334'}</div>
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="font-medium text-charcoal-800 line-clamp-1">
                            {order.items?.map(i => `${i.quantity}x ${i.name}`).join(', ') || 'Custom Banquet'}
                          </div>
                          <span className="text-[11px] text-terracotta-600 font-medium">
                            {itemCount} item{itemCount > 1 ? 's' : ''} ({order.orderType === 'takeaway' ? 'Takeaway' : 'Delivery'})
                          </span>
                        </td>
                        <td className="py-3.5 px-4 font-serif font-bold text-charcoal-900">
                          ₹{order.pricing?.grandTotal || 0}
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="text-xs text-charcoal-600 block">
                            {order.paymentMethod || 'UPI (Simulated)'}
                          </span>
                          <span className="text-[10px] text-emerald-600 font-medium uppercase tracking-wider">
                            Paid
                          </span>
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-2">
                            {getStatusBadge(order.status)}
                            <select
                              value={order.status}
                              onChange={(e) => handleStatusChange(order.orderId, e.target.value)}
                              className="text-[11px] py-1 px-1.5 bg-ivory-100 border border-ivory-300 rounded-lg text-charcoal-700 focus:outline-none"
                            >
                              <option value="Confirmed">Confirmed</option>
                              <option value="Preparing">Preparing</option>
                              <option value="Ready">Ready</option>
                              <option value="Out for Delivery">Out for Delivery</option>
                              <option value="Delivered">Delivered</option>
                              <option value="Cancelled">Cancel Order...</option>
                            </select>
                          </div>
                          {order.cancelReason && (
                            <div className="text-[10px] text-rose-600 mt-0.5 italic">
                              Reason: {order.cancelReason}
                            </div>
                          )}
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => setSelectedOrder(order)}
                              title="Inspect Order Details"
                              className="p-1.5 rounded-lg bg-ivory-100 hover:bg-terracotta-50 hover:text-terracotta-600 text-charcoal-600 transition-colors"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => setInvoiceOrder(order)}
                              title="Print Thermal Receipt"
                              className="p-1.5 rounded-lg bg-ivory-100 hover:bg-charcoal-800 hover:text-ivory-50 text-charcoal-600 transition-colors"
                            >
                              <Printer className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Order Details Drawer / Modal */}
        {selectedOrder && (
          <div className="fixed inset-0 bg-charcoal-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-ivory-300 shadow-soft-2xl p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-ivory-300">
                <div>
                  <div className="text-xs uppercase tracking-widest text-terracotta-600 font-bold">Palace Order Record</div>
                  <h3 className="font-serif font-bold text-2xl text-charcoal-900">{selectedOrder.orderId}</h3>
                </div>
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="p-2 rounded-full hover:bg-ivory-200 text-charcoal-400 hover:text-charcoal-800"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Patron & Delivery Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-ivory-50 p-4 rounded-2xl border border-ivory-200 text-xs">
                <div>
                  <span className="font-semibold text-charcoal-700 block mb-1">Patron Details:</span>
                  <p className="font-medium text-charcoal-900">{selectedOrder.customer?.name}</p>
                  <p className="text-charcoal-600">{selectedOrder.customer?.phone}</p>
                  <p className="text-charcoal-600">{selectedOrder.customer?.email}</p>
                </div>
                <div>
                  <span className="font-semibold text-charcoal-700 block mb-1">Destination:</span>
                  <p className="text-charcoal-800">{selectedOrder.deliveryAddress?.street}</p>
                  <p className="text-charcoal-600">{selectedOrder.deliveryAddress?.city} - {selectedOrder.deliveryAddress?.pincode}</p>
                  <span className="inline-block mt-1 font-semibold text-terracotta-600 capitalize">
                    Order Type: {selectedOrder.orderType || 'delivery'}
                  </span>
                </div>
              </div>

              {/* Items List */}
              <div className="space-y-3">
                <h4 className="font-serif font-bold text-base text-charcoal-900">Culinary Selections</h4>
                <div className="divide-y divide-ivory-200 border border-ivory-200 rounded-2xl overflow-hidden">
                  {selectedOrder.items?.map((item, idx) => (
                    <div key={idx} className="p-3.5 flex items-center justify-between bg-white text-xs">
                      <div>
                        <div className="font-semibold text-charcoal-900">{item.quantity}x {item.name}</div>
                        {item.portion?.name && (
                          <div className="text-[11px] text-charcoal-500">Portion: {item.portion.name}</div>
                        )}
                        {item.addons && item.addons.length > 0 && (
                          <div className="text-[11px] text-terracotta-600">
                            Add-ons: {item.addons.map(a => a.name).join(', ')}
                          </div>
                        )}
                      </div>
                      <span className="font-serif font-bold text-charcoal-900">₹{(item.price || 0) * (item.quantity || 1)}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bill Breakdown */}
              <div className="bg-ivory-100/60 p-4 rounded-2xl space-y-2 text-xs">
                <div className="flex justify-between text-charcoal-600">
                  <span>Subtotal:</span>
                  <span>₹{selectedOrder.pricing?.subtotal || 0}</span>
                </div>
                <div className="flex justify-between text-charcoal-600">
                  <span>GST & Culinary Taxes (5%):</span>
                  <span>₹{selectedOrder.pricing?.taxes || 0}</span>
                </div>
                {selectedOrder.pricing?.discount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-medium">
                    <span>Royal Discount Applied:</span>
                    <span>-₹{selectedOrder.pricing.discount}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm font-serif font-bold text-charcoal-900 pt-2 border-t border-ivory-300">
                  <span>Grand Total Paid:</span>
                  <span className="text-terracotta-600">₹{selectedOrder.pricing?.grandTotal || 0}</span>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  onClick={() => {
                    setInvoiceOrder(selectedOrder);
                    setSelectedOrder(null);
                  }}
                  className="px-5 py-2.5 rounded-full bg-charcoal-900 hover:bg-charcoal-800 text-ivory-50 text-xs font-bold uppercase tracking-wider flex items-center gap-2"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Receipt</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Cancellation Reason Modal */}
        {cancelModalOrder && (
          <div className="fixed inset-0 bg-charcoal-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-md w-full p-6 border border-ivory-300 shadow-soft-2xl space-y-4">
              <div className="flex items-center gap-3 text-rose-600">
                <AlertCircle className="w-6 h-6" />
                <h3 className="font-serif font-bold text-xl text-charcoal-900">Cancel Royal Order</h3>
              </div>
              <p className="text-xs text-charcoal-600">
                Provide a reason for cancelling order <strong>{cancelModalOrder.orderId}</strong>. This note will be recorded in the guest logs.
              </p>
              <div>
                <label className="text-xs font-semibold text-charcoal-700 block mb-1">Cancellation Reason *</label>
                <textarea
                  value={cancelReason}
                  onChange={(e) => setCancelReason(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 bg-ivory-50 border border-ivory-300 rounded-xl text-xs focus:outline-none focus:border-rose-500"
                  placeholder="e.g. Patron cancelled via phone / Kitchen out of signature lamb"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setCancelModalOrder(null)}
                  className="px-4 py-2 rounded-full bg-ivory-200 text-charcoal-700 text-xs font-semibold"
                >
                  Dismiss
                </button>
                <button
                  type="button"
                  onClick={confirmCancellation}
                  className="px-5 py-2 rounded-full bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold uppercase tracking-wider"
                >
                  Confirm Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Printable Thermal Receipt Modal */}
        {invoiceOrder && (
          <div className="fixed inset-0 bg-charcoal-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-sm w-full p-6 border border-charcoal-200 shadow-2xl space-y-4 font-mono text-xs">
              <div className="text-center space-y-1 pb-3 border-b border-dashed border-charcoal-300">
                <h3 className="font-serif font-bold text-lg text-charcoal-900">KHAO PIYO MAJE KARO</h3>
                <p className="text-[10px] text-charcoal-500">Regal Awadhi Dining & Banquet</p>
                <p className="text-[10px] text-charcoal-500">GSTIN: 07AABCK9928F1Z4</p>
                <p className="text-[10px] text-charcoal-500">Phone: +91 11 4567 8900</p>
              </div>

              <div className="space-y-1 text-[11px] pb-2 border-b border-dashed border-charcoal-300">
                <div className="flex justify-between">
                  <span>Receipt No:</span>
                  <span className="font-bold">{invoiceOrder.orderId}</span>
                </div>
                <div className="flex justify-between">
                  <span>Date:</span>
                  <span>{new Date(invoiceOrder.createdAt).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Guest:</span>
                  <span>{invoiceOrder.customer?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span>Type:</span>
                  <span className="uppercase">{invoiceOrder.orderType || 'Delivery'}</span>
                </div>
              </div>

              {/* Items */}
              <div className="space-y-1.5 pb-2 border-b border-dashed border-charcoal-300 text-[11px]">
                {invoiceOrder.items?.map((item, i) => (
                  <div key={i} className="flex justify-between">
                    <span>{item.quantity}x {item.name}</span>
                    <span>₹{(item.price || 0) * (item.quantity || 1)}</span>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="space-y-1 text-[11px] pb-2 border-b border-dashed border-charcoal-300">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>₹{invoiceOrder.pricing?.subtotal || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span>GST (5%):</span>
                  <span>₹{invoiceOrder.pricing?.taxes || 0}</span>
                </div>
                <div className="flex justify-between font-bold text-charcoal-900 text-xs pt-1">
                  <span>PAID TOTAL:</span>
                  <span>₹{invoiceOrder.pricing?.grandTotal || 0}</span>
                </div>
              </div>

              <div className="text-center text-[10px] text-charcoal-500 pt-2">
                <p>*** THANK YOU FOR DINING WITH US ***</p>
                <p>Taste the Heritage of the Royal Nizams</p>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  onClick={() => window.print()}
                  className="flex-1 py-2 bg-charcoal-900 text-ivory-50 rounded-xl text-center font-bold text-xs"
                >
                  Print Slip
                </button>
                <button
                  onClick={() => setInvoiceOrder(null)}
                  className="px-4 py-2 bg-ivory-200 text-charcoal-800 rounded-xl font-medium text-xs"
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
