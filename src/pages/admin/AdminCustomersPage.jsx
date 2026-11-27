import React, { useState, useMemo } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { useOrders } from '../../context/OrderContext';
import { useReviews } from '../../context/ReviewContext';
import { HISTORICAL_ORDERS } from '../../data/adminMockData';
import { 
  Users, 
  Search, 
  Star, 
  ShoppingBag, 
  Mail, 
  Phone, 
  Eye, 
  X, 
  DollarSign, 
  Calendar,
  Sparkles,
  Award,
  Filter
} from 'lucide-react';

export const AdminCustomersPage = () => {
  const { orders: liveOrders } = useOrders();
  const { reviews } = useReviews();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSegment, setSelectedSegment] = useState('All');
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  // Combine live and historical orders to calculate real CRM statistics
  const allOrders = useMemo(() => {
    const liveIds = new Set(liveOrders.map(o => o.orderId));
    const historyFiltered = HISTORICAL_ORDERS.filter(o => !liveIds.has(o.orderId));
    return [...liveOrders, ...historyFiltered];
  }, [liveOrders]);

  // Aggregate Customer CRM records from actual orders
  const customers = useMemo(() => {
    const map = {};

    // Seed default patrons if orders are empty
    const defaultPatrons = [
      { name: "Maharaja Vikramaditya", email: "vikram@royaldining.com", phone: "+91 98111 22334", registeredAt: "2025-11-10", notes: "Prefers low spice and authentic Dum Biryani cooked in brass handi." },
      { name: "Rani Gayatri Devi", email: "gayatri@heritage.com", phone: "+91 98222 33445", registeredAt: "2025-12-05", notes: "Frequent patron of Galouti Kebab and Kesari Shahi Tukda." },
      { name: "Ananya Singhania", email: "ananya@singhania.org", phone: "+91 98765 43210", registeredAt: "2026-01-14", notes: "Always requests fragrant ittar seal packaging for takeaway." },
      { name: "Devendra Nath", email: "devendra@nathholdings.in", phone: "+91 99110 55667", registeredAt: "2026-02-01", notes: "Host of corporate and diplomatic private banquets." }
    ];

    defaultPatrons.forEach(p => {
      map[p.email] = {
        name: p.name,
        email: p.email,
        phone: p.phone,
        registeredAt: p.registeredAt,
        notes: p.notes,
        totalOrders: 0,
        totalSpent: 0,
        lastOrderDate: null,
        orders: []
      };
    });

    allOrders.forEach(order => {
      const email = order.customer?.email || 'guest@royaldining.com';
      if (!map[email]) {
        map[email] = {
          name: order.customer?.name || 'Royal Guest',
          email: email,
          phone: order.customer?.phone || '+91 98000 00000',
          registeredAt: new Date(order.createdAt).toISOString().split('T')[0],
          notes: 'Dined via online royal dastarkhwan banquet order.',
          totalOrders: 0,
          totalSpent: 0,
          lastOrderDate: null,
          orders: []
        };
      }

      map[email].totalOrders += 1;
      map[email].totalSpent += (order.pricing?.grandTotal || 0);
      map[email].orders.push(order);

      const orderTime = new Date(order.createdAt).getTime();
      if (!map[email].lastOrderDate || orderTime > new Date(map[email].lastOrderDate).getTime()) {
        map[email].lastOrderDate = order.createdAt;
      }
    });

    // Compute segment and average order value
    return Object.values(map).map(c => {
      const aov = c.totalOrders > 0 ? Math.round(c.totalSpent / c.totalOrders) : 0;
      let segment = 'New';
      if (c.totalSpent >= 5000 || c.totalOrders >= 4) {
        segment = 'VIP';
      } else if (c.totalOrders >= 2) {
        segment = 'Regular';
      } else if (c.lastOrderDate && Date.now() - new Date(c.lastOrderDate).getTime() > 1000 * 60 * 60 * 24 * 60) {
        segment = 'Inactive';
      }

      return {
        ...c,
        aov,
        segment
      };
    });
  }, [allOrders]);

  const filteredCustomers = useMemo(() => {
    return customers.filter(c => {
      const q = searchTerm.toLowerCase();
      const matchSearch =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.phone.includes(q);

      const matchSegment = selectedSegment === 'All' || c.segment === selectedSegment;
      return matchSearch && matchSegment;
    });
  }, [customers, searchTerm, selectedSegment]);

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-ivory-300 gap-4">
          <div>
            <h1 className="font-serif font-bold text-2xl sm:text-3xl text-charcoal-900 tracking-tight">
              Customer CRM & Patron Intelligence
            </h1>
            <p className="text-xs sm:text-sm text-charcoal-600 mt-1">
              Complete customer profiles, RFM spending segments, lifetime order histories, and dining preferences
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-white border border-ivory-300 rounded-2xl px-4 py-2 text-right">
              <span className="text-[10px] text-charcoal-500 uppercase tracking-widest font-bold block">
                Total Patrons
              </span>
              <span className="font-serif font-bold text-lg text-charcoal-900">
                {customers.length} Guests
              </span>
            </div>
          </div>
        </div>

        {/* Segments Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {['VIP', 'Regular', 'New', 'Inactive'].map(seg => {
            const count = customers.filter(c => c.segment === seg).length;
            return (
              <div
                key={seg}
                onClick={() => setSelectedSegment(selectedSegment === seg ? 'All' : seg)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                  selectedSegment === seg
                    ? 'bg-charcoal-900 text-ivory-50 border-charcoal-900 shadow-md scale-102'
                    : 'bg-white hover:bg-ivory-50 border-ivory-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider">{seg} Segment</span>
                  {seg === 'VIP' && <Sparkles className="w-4 h-4 text-saffron-400" />}
                </div>
                <div className="font-serif font-bold text-2xl mt-1">{count}</div>
              </div>
            );
          })}
        </div>

        {/* Toolbar */}
        <div className="bg-white rounded-2xl p-4 border border-ivory-300 shadow-soft-sm flex items-center justify-between">
          <div className="relative w-full max-w-md">
            <Search className="w-4 h-4 text-charcoal-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search patron by name, email, or phone..."
              className="w-full pl-10 pr-4 py-2 bg-ivory-50 border border-ivory-300 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-terracotta-500"
            />
          </div>
          <button
            onClick={() => setSelectedSegment('All')}
            className={`px-4 py-2 rounded-xl text-xs font-bold ${
              selectedSegment === 'All' ? 'bg-terracotta-500 text-white' : 'bg-ivory-100 text-charcoal-700'
            }`}
          >
            Show All Patrons
          </button>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl border border-ivory-300 shadow-soft-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-ivory-100/70 border-b border-ivory-300 text-charcoal-700 font-semibold uppercase text-[11px]">
                <tr>
                  <th className="py-3.5 px-4">Patron Name & Contact</th>
                  <th className="py-3.5 px-4">Segment</th>
                  <th className="py-3.5 px-4">Total Orders</th>
                  <th className="py-3.5 px-4">Lifetime Spend</th>
                  <th className="py-3.5 px-4">Average Order</th>
                  <th className="py-3.5 px-4">Last Feast</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ivory-200">
                {filteredCustomers.map((cust) => (
                  <tr key={cust.email} className="hover:bg-ivory-50/60 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-charcoal-900">{cust.name}</div>
                      <div className="text-[11px] text-charcoal-500">{cust.email} • {cust.phone}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase ${
                        cust.segment === 'VIP' ? 'bg-saffron-100 text-saffron-900 border border-saffron-300' :
                        cust.segment === 'Regular' ? 'bg-emerald-100 text-emerald-800' :
                        cust.segment === 'New' ? 'bg-blue-100 text-blue-800' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {cust.segment}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-mono font-bold text-charcoal-800">
                      {cust.totalOrders} order{cust.totalOrders !== 1 ? 's' : ''}
                    </td>
                    <td className="py-3.5 px-4 font-serif font-bold text-charcoal-900">
                      ₹{cust.totalSpent.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4 font-serif text-charcoal-700">
                      ₹{cust.aov.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4 text-charcoal-500 font-mono text-xs">
                      {cust.lastOrderDate ? new Date(cust.lastOrderDate).toLocaleDateString() : 'No recent order'}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => setSelectedCustomer(cust)}
                        className="px-3 py-1.5 rounded-xl bg-ivory-100 hover:bg-terracotta-50 hover:text-terracotta-600 text-charcoal-700 text-xs font-bold"
                      >
                        Profile
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Customer Profile Modal */}
        {selectedCustomer && (
          <div className="fixed inset-0 bg-charcoal-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-xl w-full max-h-[92vh] overflow-y-auto p-6 sm:p-8 border border-ivory-300 shadow-soft-2xl space-y-5 text-xs">
              <div className="flex items-center justify-between pb-3 border-b border-ivory-300">
                <div>
                  <span className="text-[10px] text-terracotta-600 font-bold uppercase tracking-widest">
                    Patron Profile ({selectedCustomer.segment})
                  </span>
                  <h3 className="font-serif font-bold text-2xl text-charcoal-900">{selectedCustomer.name}</h3>
                </div>
                <button
                  onClick={() => setSelectedCustomer(null)}
                  className="p-1.5 rounded-full hover:bg-ivory-200 text-charcoal-400"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-3 bg-ivory-50 p-4 rounded-2xl text-center">
                <div>
                  <span className="text-[10px] text-charcoal-500 uppercase font-bold block">Lifetime Orders</span>
                  <span className="font-serif font-bold text-lg text-charcoal-900">{selectedCustomer.totalOrders}</span>
                </div>
                <div>
                  <span className="text-[10px] text-charcoal-500 uppercase font-bold block">Total Spent</span>
                  <span className="font-serif font-bold text-lg text-terracotta-600">₹{selectedCustomer.totalSpent.toLocaleString()}</span>
                </div>
                <div>
                  <span className="text-[10px] text-charcoal-500 uppercase font-bold block">Avg Order Value</span>
                  <span className="font-serif font-bold text-lg text-charcoal-900">₹{selectedCustomer.aov.toLocaleString()}</span>
                </div>
              </div>

              <div className="space-y-1">
                <span className="font-bold text-charcoal-900 block">Hospitality & Culinary Notes:</span>
                <p className="p-3 bg-ivory-100 rounded-xl text-charcoal-800">
                  {selectedCustomer.notes}
                </p>
              </div>

              {/* Order History */}
              <div className="space-y-2">
                <h4 className="font-bold text-charcoal-900 uppercase tracking-wider text-[11px]">Past Banquet Orders</h4>
                <div className="divide-y divide-ivory-200 border border-ivory-200 rounded-2xl overflow-hidden max-h-48 overflow-y-auto">
                  {selectedCustomer.orders.length === 0 ? (
                    <div className="p-4 text-center text-charcoal-400">No order records found.</div>
                  ) : (
                    selectedCustomer.orders.map(order => (
                      <div key={order.orderId} className="p-3 bg-white flex justify-between items-center">
                        <div>
                          <div className="font-mono font-bold text-charcoal-900">{order.orderId}</div>
                          <span className="text-[10px] text-charcoal-400">{new Date(order.createdAt).toLocaleString()}</span>
                        </div>
                        <span className="font-serif font-bold text-charcoal-900">₹{order.pricing?.grandTotal || 0}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  onClick={() => setSelectedCustomer(null)}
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
