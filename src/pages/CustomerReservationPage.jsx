import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  Users, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight, 
  ShieldCheck, 
  HeartHandshake, 
  Utensils, 
  Phone, 
  Mail, 
  User, 
  Wine, 
  Flame,
  Award
} from 'lucide-react';
import { useReservations } from '../context/ReservationContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Link } from 'react-router-dom';

const TIME_SLOTS = [
  '12:30 PM', '01:00 PM', '01:30 PM', '02:00 PM',
  '07:00 PM', '07:30 PM', '08:00 PM', '08:30 PM', '09:00 PM', '09:30 PM'
];

const OCCASIONS = [
  'Royal Dining Experience',
  'Birthday Celebration',
  'Anniversary & Romance',
  'Family Dastarkhwan Banquet',
  'Corporate & Diplomatic Luncheon',
  'Traditional Sangeet Feast'
];

export const CustomerReservationPage = () => {
  const { currentUser } = useAuth();
  const { createReservation, reservations, cancelReservation } = useReservations();
  const { showToast } = useToast();

  const [date, setDate] = useState(() => {
    const tomorrow = new Date(Date.now() + 86400000);
    return tomorrow.toISOString().split('T')[0];
  });
  const [timeSlot, setTimeSlot] = useState('08:00 PM');
  const [guestCount, setGuestCount] = useState(2);
  const [occasion, setOccasion] = useState(OCCASIONS[0]);
  const [specialRequests, setSpecialRequests] = useState('');

  const [contactName, setContactName] = useState(currentUser?.name || 'Maharaja Vikramaditya');
  const [contactPhone, setContactPhone] = useState(currentUser?.phone || '+91 98111 22334');
  const [contactEmail, setContactEmail] = useState(currentUser?.email || 'vikram@royaldining.com');

  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [viewMyBookings, setViewMyBookings] = useState(false);

  // User's own reservations
  const myReservations = reservations.filter(
    r => r.email === (currentUser?.email || contactEmail) || r.phone === (currentUser?.phone || contactPhone)
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!contactName || !contactPhone || !date || !timeSlot) {
      showToast('Please fill all required reservation details.', 'error');
      return;
    }

    const booking = createReservation({
      customerName: contactName,
      phone: contactPhone,
      email: contactEmail,
      date,
      timeSlot,
      guestCount,
      occasion,
      specialRequests
    });

    setConfirmedBooking(booking);
    showToast(`Table confirmed for ${booking.guestCount} guests on ${booking.date} at ${booking.timeSlot}!`, 'success');
  };

  return (
    <main className="min-h-screen bg-ivory-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-10">
        
        {/* Page Hero */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-terracotta-50 text-terracotta-700 text-xs font-bold uppercase tracking-widest border border-terracotta-200">
            <Sparkles className="w-3.5 h-3.5 text-saffron-500" />
            <span>Nawabi Dastarkhwan Seating</span>
          </div>
          <h1 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-charcoal-900 tracking-tight">
            Reserve a Royal Table
          </h1>
          <p className="text-sm sm:text-base text-charcoal-600 leading-relaxed">
            Experience our 200-year-old culinary lineage under candlelit chandeliers, pure silver settings, and live sitar ragas.
          </p>

          <div className="flex justify-center gap-3 pt-2">
            <button
              onClick={() => { setViewMyBookings(false); setConfirmedBooking(null); }}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
                !viewMyBookings
                  ? 'bg-charcoal-900 text-ivory-50 shadow-soft-sm'
                  : 'bg-ivory-200 text-charcoal-700 hover:bg-ivory-300'
              }`}
            >
              Book New Seating
            </button>
            <button
              onClick={() => setViewMyBookings(true)}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
                viewMyBookings
                  ? 'bg-charcoal-900 text-ivory-50 shadow-soft-sm'
                  : 'bg-ivory-200 text-charcoal-700 hover:bg-ivory-300'
              }`}
            >
              My Bookings ({myReservations.length})
            </button>
          </div>
        </div>

        {/* View: User Reservations List */}
        {viewMyBookings ? (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-ivory-300 shadow-soft-xl space-y-6">
            <h2 className="font-serif font-bold text-2xl text-charcoal-900">Your Reserved Banquets</h2>
            {myReservations.length === 0 ? (
              <div className="text-center py-12 space-y-3">
                <Utensils className="w-12 h-12 text-charcoal-300 mx-auto" />
                <p className="text-sm text-charcoal-500 font-medium">You have no upcoming royal table bookings.</p>
                <button
                  onClick={() => setViewMyBookings(false)}
                  className="px-6 py-2.5 rounded-full bg-terracotta-500 text-white text-xs font-bold uppercase tracking-wider"
                >
                  Book a Table Now
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {myReservations.map(res => (
                  <div key={res.id} className="p-5 rounded-2xl bg-ivory-50 border border-ivory-200 flex flex-col justify-between space-y-3">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono font-bold text-xs text-charcoal-500">{res.id}</span>
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          res.status === 'Confirmed' ? 'bg-emerald-100 text-emerald-800' :
                          res.status === 'Seated' ? 'bg-blue-100 text-blue-800' :
                          res.status === 'Cancelled' ? 'bg-rose-100 text-rose-800' :
                          'bg-amber-100 text-amber-800'
                        }`}>
                          {res.status}
                        </span>
                      </div>
                      <h3 className="font-serif font-bold text-lg text-charcoal-900 mt-1">{res.occasion}</h3>
                      <div className="text-xs text-charcoal-600 space-y-1 mt-2">
                        <div className="flex items-center gap-2">
                          <CalendarIcon className="w-3.5 h-3.5 text-terracotta-600" />
                          <span>{res.date} at <strong>{res.timeSlot}</strong></span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="w-3.5 h-3.5 text-terracotta-600" />
                          <span>{res.guestCount} Guests • {res.tableNumber}</span>
                        </div>
                        {res.specialRequests && (
                          <div className="p-2 rounded-xl bg-white border border-ivory-200 text-[11px] text-charcoal-700 mt-2">
                            "{res.specialRequests}"
                          </div>
                        )}
                      </div>
                    </div>

                    {res.status !== 'Cancelled' && res.status !== 'Completed' && (
                      <div className="pt-2 border-t border-ivory-200 flex justify-end">
                        <button
                          onClick={() => {
                            if (window.confirm('Are you sure you wish to cancel this royal reservation?')) {
                              cancelReservation(res.id);
                              showToast('Your reservation has been cancelled.', 'info');
                            }
                          }}
                          className="text-xs font-semibold text-rose-600 hover:text-rose-700"
                        >
                          Cancel Reservation
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : confirmedBooking ? (
          /* View: Booking Success Confirmation */
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl p-8 sm:p-12 border border-ivory-300 shadow-soft-2xl max-w-xl mx-auto text-center space-y-6"
          >
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <span className="text-xs uppercase tracking-widest text-terracotta-600 font-bold">Royal Reservation Confirmed</span>
              <h2 className="font-serif font-bold text-3xl text-charcoal-900 mt-1">Dastarkhwan is Reserved</h2>
              <p className="text-xs text-charcoal-600 mt-2">
                Booking ID: <strong className="font-mono text-charcoal-900">{confirmedBooking.id}</strong>
              </p>
            </div>

            <div className="bg-ivory-50 p-5 rounded-2xl border border-ivory-200 text-xs text-left space-y-2 font-medium">
              <div className="flex justify-between">
                <span className="text-charcoal-500">Guest of Honor:</span>
                <span className="text-charcoal-900 font-bold">{confirmedBooking.customerName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-charcoal-500">Date & Time:</span>
                <span className="text-charcoal-900">{confirmedBooking.date} at {confirmedBooking.timeSlot}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-charcoal-500">Seating:</span>
                <span className="text-charcoal-900 font-bold">{confirmedBooking.guestCount} Guests ({confirmedBooking.tableNumber})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-charcoal-500">Occasion:</span>
                <span className="text-charcoal-900">{confirmedBooking.occasion}</span>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setConfirmedBooking(null)}
                className="flex-1 py-3 rounded-full bg-ivory-200 hover:bg-ivory-300 text-charcoal-800 font-bold text-xs uppercase tracking-wider"
              >
                Book Another Table
              </button>
              <Link
                to="/menu"
                className="flex-1 py-3 rounded-full bg-charcoal-900 hover:bg-charcoal-800 text-ivory-50 font-bold text-xs uppercase tracking-wider text-center"
              >
                Pre-View Menu
              </Link>
            </div>
          </motion.div>
        ) : (
          /* View: Booking Form */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Form */}
            <form onSubmit={handleSubmit} className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-ivory-300 shadow-soft-xl space-y-6">
              <h2 className="font-serif font-bold text-2xl text-charcoal-900">Banquet & Seating Selection</h2>

              {/* Guest Count */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-charcoal-700 block mb-2">
                  Number of Royal Guests *
                </label>
                <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                  {[1, 2, 3, 4, 5, 6, 8, 10].map(num => (
                    <button
                      type="button"
                      key={num}
                      onClick={() => setGuestCount(num)}
                      className={`py-2.5 rounded-xl text-xs font-bold transition-all ${
                        guestCount === num
                          ? 'bg-terracotta-500 text-white shadow-sm scale-105'
                          : 'bg-ivory-100 text-charcoal-800 hover:bg-ivory-200'
                      }`}
                    >
                      {num} {num === 1 ? 'Guest' : 'Guests'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Date & Occasion */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-charcoal-700 block mb-1">
                    Reservation Date *
                  </label>
                  <input
                    type="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-ivory-50 border border-ivory-300 rounded-xl text-xs sm:text-sm font-semibold focus:outline-none focus:border-terracotta-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-charcoal-700 block mb-1">
                    Occasion
                  </label>
                  <select
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-ivory-50 border border-ivory-300 rounded-xl text-xs sm:text-sm font-semibold focus:outline-none"
                  >
                    {OCCASIONS.map(occ => (
                      <option key={occ} value={occ}>{occ}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Available Time Slots */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-charcoal-700 block mb-2">
                  Preferred Time Slot *
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {TIME_SLOTS.map(slot => (
                    <button
                      type="button"
                      key={slot}
                      onClick={() => setTimeSlot(slot)}
                      className={`py-2 px-3 rounded-xl text-xs font-bold transition-all text-center ${
                        timeSlot === slot
                          ? 'bg-charcoal-900 text-ivory-50 shadow-md scale-105'
                          : 'bg-ivory-100 text-charcoal-800 hover:bg-ivory-200'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              {/* Patron Contact Details */}
              <div className="pt-4 border-t border-ivory-200 space-y-4">
                <h3 className="font-serif font-bold text-lg text-charcoal-900">Patron Information</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-charcoal-700 block mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="e.g. Maharaja Vikramaditya"
                      className="w-full px-3 py-2 bg-ivory-50 border border-ivory-300 rounded-xl text-xs focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-charcoal-700 block mb-1">Phone Number *</label>
                    <input
                      type="text"
                      required
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      placeholder="+91 98111 22334"
                      className="w-full px-3 py-2 bg-ivory-50 border border-ivory-300 rounded-xl text-xs focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-charcoal-700 block mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="vikram@royaldining.com"
                      className="w-full px-3 py-2 bg-ivory-50 border border-ivory-300 rounded-xl text-xs focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-charcoal-700 block mb-1">
                    Special Hospitality Requests & Dietary Preferences
                  </label>
                  <textarea
                    rows={2}
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    placeholder="e.g. Traditional rose petal welcome, anniversary candle setup, Jain dietary requirements..."
                    className="w-full px-3 py-2 bg-ivory-50 border border-ivory-300 rounded-xl text-xs focus:outline-none"
                  />
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full py-4 rounded-2xl bg-terracotta-500 hover:bg-terracotta-600 text-white font-bold text-xs uppercase tracking-widest shadow-soft-lg flex items-center justify-center gap-2 transition-all"
              >
                <Sparkles className="w-4 h-4" />
                <span>Confirm Royal Reservation</span>
              </button>
            </form>

            {/* Sidebar Hospitality Info */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white rounded-3xl p-6 border border-ivory-300 shadow-soft-sm space-y-4">
                <h3 className="font-serif font-bold text-lg text-charcoal-900">Hospitality Pillars</h3>
                <div className="space-y-3 text-xs text-charcoal-600">
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="w-4 h-4 text-terracotta-600 mt-0.5 shrink-0" />
                    <span><strong>15-Minute Grace Period:</strong> We hold tables for up to 15 minutes past your reserved slot time.</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Award className="w-4 h-4 text-terracotta-600 mt-0.5 shrink-0" />
                    <span><strong>Traditional Attire Welcome:</strong> Royal kurta, bandhgalas, or smart evening casuals are recommended.</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Wine className="w-4 h-4 text-terracotta-600 mt-0.5 shrink-0" />
                    <span><strong>Bespoke Curations:</strong> Complementary Shahi Gulab Sherbet on seating for all verified patrons.</span>
                  </div>
                </div>
              </div>

              <div className="bg-charcoal-900 text-ivory-50 rounded-3xl p-6 shadow-soft-md space-y-3">
                <span className="text-[10px] text-saffron-400 font-bold uppercase tracking-widest block">
                  Private Royal Dinings
                </span>
                <h4 className="font-serif font-bold text-xl text-ivory-50">Grand Banquet Hall</h4>
                <p className="text-xs text-charcoal-300 leading-relaxed">
                  Planning a soiree for over 10 guests? Connect directly with our Royal Khansama Concierge.
                </p>
                <div className="pt-2 text-xs font-bold text-saffron-300 flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5" />
                  <span>+91 11 4567 8900</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
};
