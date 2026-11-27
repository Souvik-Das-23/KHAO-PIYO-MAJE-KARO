import React, { useState, useMemo } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { useReservations } from '../../context/ReservationContext';
import { useToast } from '../../context/ToastContext';
import { 
  CalendarCheck, 
  Search, 
  Filter, 
  Users, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Eye, 
  Edit3, 
  X, 
  Calendar,
  Sparkles,
  MapPin,
  Utensils
} from 'lucide-react';

const STATUSES = ['All', 'Pending', 'Confirmed', 'Seated', 'Completed', 'Cancelled', 'No Show'];

export const AdminReservationsPage = () => {
  const { 
    reservations, 
    tables, 
    updateReservationStatus, 
    assignTableToReservation 
  } = useReservations();
  const { showToast } = useToast();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [dateFilter, setDateFilter] = useState('all'); // 'all', 'today', 'tomorrow'
  const [selectedRes, setSelectedRes] = useState(null);
  const [assignModal, setAssignModal] = useState({ open: false, res: null });

  const filteredReservations = useMemo(() => {
    return reservations.filter(res => {
      const q = searchTerm.toLowerCase();
      const matchSearch =
        !q ||
        res.id.toLowerCase().includes(q) ||
        res.customerName.toLowerCase().includes(q) ||
        res.phone.includes(q);

      const matchStatus = selectedStatus === 'All' || res.status === selectedStatus;

      let matchDate = true;
      const todayStr = new Date().toISOString().split('T')[0];
      const tomorrowStr = new Date(Date.now() + 86400000).toISOString().split('T')[0];

      if (dateFilter === 'today') matchDate = res.date === todayStr;
      else if (dateFilter === 'tomorrow') matchDate = res.date === tomorrowStr;

      return matchSearch && matchStatus && matchDate;
    });
  }, [reservations, searchTerm, selectedStatus, dateFilter]);

  const handleStatusChange = (id, newStatus) => {
    updateReservationStatus(id, newStatus);
    showToast(`Reservation ${id} updated to ${newStatus}`, 'success');
  };

  const handleTableAssignSubmit = (tableId) => {
    const res = assignTableToReservation(assignModal.res.id, tableId);
    if (res.success) {
      showToast(res.message, 'success');
      setAssignModal({ open: false, res: null });
    } else {
      showToast(res.message, 'error');
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-ivory-300 gap-4">
          <div>
            <h1 className="font-serif font-bold text-2xl sm:text-3xl text-charcoal-900 tracking-tight">
              Table Bookings & Seating Logistics
            </h1>
            <p className="text-xs sm:text-sm text-charcoal-600 mt-1">
              Verify customer reservations, prevent double-bookings, assign floor tables, and track arrival states
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-charcoal-500">
              Total {filteredReservations.length} Bookings
            </span>
          </div>
        </div>

        {/* Toolbar */}
        <div className="bg-white rounded-2xl p-4 border border-ivory-300 shadow-soft-sm flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-charcoal-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by Guest name, Phone, or ID..."
              className="w-full pl-10 pr-4 py-2 bg-ivory-50 border border-ivory-300 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-terracotta-500"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 bg-ivory-50 border border-ivory-300 rounded-xl text-xs font-medium text-charcoal-800 focus:outline-none"
            >
              {STATUSES.map(st => (
                <option key={st} value={st}>{st === 'All' ? 'All Booking Statuses' : st}</option>
              ))}
            </select>

            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="px-3 py-2 bg-ivory-50 border border-ivory-300 rounded-xl text-xs font-medium text-charcoal-800 focus:outline-none"
            >
              <option value="all">All Dates</option>
              <option value="today">Today's Seating</option>
              <option value="tomorrow">Tomorrow's Seating</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl border border-ivory-300 shadow-soft-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-ivory-100/70 border-b border-ivory-300 text-charcoal-700 font-semibold uppercase text-[11px]">
                <tr>
                  <th className="py-3.5 px-4">Booking ID & Date</th>
                  <th className="py-3.5 px-4">Guest of Honor</th>
                  <th className="py-3.5 px-4">Time Slot</th>
                  <th className="py-3.5 px-4">Covers</th>
                  <th className="py-3.5 px-4">Table Assignment</th>
                  <th className="py-3.5 px-4">Occasion</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ivory-200">
                {filteredReservations.map((res) => (
                  <tr key={res.id} className="hover:bg-ivory-50/60 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-charcoal-900">
                      <div>{res.id}</div>
                      <span className="text-[11px] font-sans font-normal text-charcoal-400">{res.date}</span>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-charcoal-900">{res.customerName}</div>
                      <div className="text-[11px] text-charcoal-500">{res.phone}</div>
                    </td>
                    <td className="py-3.5 px-4 font-mono font-semibold text-charcoal-800">
                      {res.timeSlot}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-terracotta-700">
                      {res.guestCount} Guests
                    </td>
                    <td className="py-3.5 px-4">
                      <button
                        onClick={() => setAssignModal({ open: true, res })}
                        className={`px-2.5 py-1 rounded-xl text-xs font-bold border transition-colors flex items-center gap-1.5 ${
                          res.tableId
                            ? 'bg-ivory-100 border-ivory-300 text-charcoal-800 hover:bg-ivory-200'
                            : 'bg-rose-50 border-rose-200 text-rose-700 animate-pulse'
                        }`}
                      >
                        <Utensils className="w-3 h-3 text-terracotta-600" />
                        <span>{res.tableNumber}</span>
                        <Edit3 className="w-2.5 h-2.5 opacity-60" />
                      </button>
                    </td>
                    <td className="py-3.5 px-4 text-charcoal-700">
                      {res.occasion}
                    </td>
                    <td className="py-3.5 px-4">
                      <select
                        value={res.status}
                        onChange={(e) => handleStatusChange(res.id, e.target.value)}
                        className={`text-xs py-1 px-2 rounded-xl font-bold border focus:outline-none ${
                          res.status === 'Confirmed' ? 'bg-emerald-50 text-emerald-800 border-emerald-200' :
                          res.status === 'Seated' ? 'bg-blue-50 text-blue-800 border-blue-200' :
                          res.status === 'Pending' ? 'bg-amber-50 text-amber-800 border-amber-200' :
                          res.status === 'Completed' ? 'bg-purple-50 text-purple-800 border-purple-200' :
                          'bg-rose-50 text-rose-800 border-rose-200'
                        }`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Seated">Seated</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                        <option value="No Show">No Show</option>
                      </select>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => setSelectedRes(res)}
                        className="p-1.5 rounded-lg bg-ivory-100 hover:bg-terracotta-50 hover:text-terracotta-600 text-charcoal-700"
                        title="View Full Booking Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Table Assign Modal */}
        {assignModal.open && assignModal.res && (
          <div className="fixed inset-0 bg-charcoal-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-md w-full p-6 border border-ivory-300 shadow-soft-2xl space-y-4 text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-ivory-300">
                <h3 className="font-serif font-bold text-lg text-charcoal-900">
                  Assign Table for {assignModal.res.customerName}
                </h3>
                <button
                  onClick={() => setAssignModal({ open: false, res: null })}
                  className="p-1 rounded-full hover:bg-ivory-200 text-charcoal-400"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="bg-ivory-50 p-3 rounded-2xl space-y-1">
                <div>Covers Needed: <strong>{assignModal.res.guestCount} Guests</strong></div>
                <div>Slot: <strong>{assignModal.res.date} at {assignModal.res.timeSlot}</strong></div>
              </div>

              <div className="space-y-2">
                <label className="font-semibold text-charcoal-700 block">Select Restaurant Table:</label>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {tables.map(table => (
                    <div
                      key={table.id}
                      onClick={() => handleTableAssignSubmit(table.id)}
                      className={`p-3 rounded-xl border cursor-pointer flex items-center justify-between transition-colors ${
                        assignModal.res.tableId === table.id
                          ? 'bg-emerald-50 border-emerald-400'
                          : 'bg-white hover:bg-ivory-50 border-ivory-200'
                      }`}
                    >
                      <div>
                        <div className="font-bold text-charcoal-900">{table.number} ({table.capacity} Seater)</div>
                        <div className="text-[11px] text-charcoal-500">{table.location}</div>
                      </div>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        table.status === 'Available' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {table.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Full Details Modal */}
        {selectedRes && (
          <div className="fixed inset-0 bg-charcoal-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 border border-ivory-300 shadow-soft-2xl space-y-5 text-xs">
              <div className="flex items-center justify-between pb-3 border-b border-ivory-300">
                <div>
                  <span className="text-[10px] text-terracotta-600 font-bold uppercase tracking-widest">Royal Reservation</span>
                  <h3 className="font-serif font-bold text-xl text-charcoal-900">{selectedRes.id}</h3>
                </div>
                <button
                  onClick={() => setSelectedRes(null)}
                  className="p-1.5 rounded-full hover:bg-ivory-200 text-charcoal-400"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="bg-ivory-50 p-4 rounded-2xl space-y-2">
                <div className="flex justify-between">
                  <span className="text-charcoal-600">Patron Name:</span>
                  <span className="font-bold text-charcoal-900">{selectedRes.customerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-charcoal-600">Phone:</span>
                  <span className="font-mono text-charcoal-800">{selectedRes.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-charcoal-600">Email:</span>
                  <span className="text-charcoal-800">{selectedRes.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-charcoal-600">Seating:</span>
                  <span className="font-bold text-terracotta-600">{selectedRes.guestCount} Guests • {selectedRes.tableNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-charcoal-600">Date & Slot:</span>
                  <span className="text-charcoal-900">{selectedRes.date} at {selectedRes.timeSlot}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-charcoal-600">Occasion:</span>
                  <span className="text-charcoal-900">{selectedRes.occasion}</span>
                </div>
              </div>

              {selectedRes.specialRequests && (
                <div>
                  <span className="font-bold text-charcoal-900 block mb-1">Special Hospitality Requests:</span>
                  <p className="p-3 bg-ivory-100 rounded-xl text-charcoal-800 italic">
                    "{selectedRes.specialRequests}"
                  </p>
                </div>
              )}

              <div className="flex justify-end pt-2">
                <button
                  onClick={() => setSelectedRes(null)}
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
