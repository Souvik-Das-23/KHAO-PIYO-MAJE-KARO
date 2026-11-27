import React, { useState } from 'react';
import { Calendar, Users, Clock, Sparkles, CheckCircle2 } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export const ReservationBanner = () => {
  const { showToast } = useToast();
  const [formData, setFormData] = useState({
    date: '2026-11-28',
    time: '20:00',
    guests: '2',
    seating: 'courtyard',
    specialNotes: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    showToast('Your Royal Table request has been received! Our concierge will confirm via phone.', 'success');
  };

  return (
    <section id="reservation" className="py-24 bg-charcoal-900 text-ivory-100 relative overflow-hidden">
      {/* Decorative Warm Backlights */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-terracotta-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-saffron-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Description Column */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 text-saffron-400 text-xs font-semibold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Priority Table Concierge</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-ivory-50 leading-[1.15]">
              Reserve Your Place <br />
              <span className="italic font-normal text-saffron-300">at the Royal</span> <br />
              Dastarkhwan.
            </h2>

            <p className="text-charcoal-300 text-sm sm:text-base leading-relaxed">
              Due to our meticulous slow-cooking process and limited evening courtyard seating, prior reservations are strongly advised.
            </p>

            <div className="space-y-3 pt-2 text-xs text-charcoal-300">
              <div className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-saffron-400" />
                <span>Complimentary Valet Parking at the Haveli entrance</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-saffron-400" />
                <span>Live classical sitar performances every evening from 07:30 PM</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-saffron-400" />
                <span>Special dietary accommodations readily catered</span>
              </div>
            </div>
          </div>

          {/* Right Reservation Form Card */}
          <div className="lg:col-span-7">
            <div className="bg-charcoal-800/90 border border-charcoal-700/80 rounded-3xl p-6 sm:p-10 shadow-soft-xl">
              {isSubmitted ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-saffron-500/20 text-saffron-400 mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif font-bold text-2xl text-ivory-50">
                    Table Request Received
                  </h3>
                  <p className="text-sm text-charcoal-300 max-w-sm mx-auto">
                    Thank you. Our Head Concierge will contact you within 30 minutes to confirm your table arrangements.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="mt-4 px-6 py-2.5 rounded-full bg-terracotta-500 hover:bg-terracotta-600 text-ivory-50 text-xs font-semibold uppercase tracking-wider"
                  >
                    Make Another Booking
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Date */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-charcoal-300 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-terracotta-400" />
                        Reservation Date
                      </label>
                      <input
                        type="date"
                        required
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-charcoal-900 border border-charcoal-700 text-ivory-100 text-sm focus:outline-none focus:border-terracotta-500"
                      />
                    </div>

                    {/* Time Slot */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-charcoal-300 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-terracotta-400" />
                        Time Slot
                      </label>
                      <select
                        value={formData.time}
                        onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-charcoal-900 border border-charcoal-700 text-ivory-100 text-sm focus:outline-none focus:border-terracotta-500"
                      >
                        <option value="12:30">Lunch: 12:30 PM</option>
                        <option value="13:30">Lunch: 01:30 PM</option>
                        <option value="19:30">Dinner: 07:30 PM (Live Sitar)</option>
                        <option value="20:30">Dinner: 08:30 PM (Candlelight)</option>
                        <option value="21:30">Dinner: 09:30 PM</option>
                      </select>
                    </div>

                    {/* Guests */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-charcoal-300 flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-terracotta-400" />
                        Number of Guests
                      </label>
                      <select
                        value={formData.guests}
                        onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-charcoal-900 border border-charcoal-700 text-ivory-100 text-sm focus:outline-none focus:border-terracotta-500"
                      >
                        <option value="1">1 Royal Guest</option>
                        <option value="2">2 Guests (Couple Dining)</option>
                        <option value="4">4 Guests (Family Table)</option>
                        <option value="6">6 Guests (Regal Feast)</option>
                        <option value="8+">8+ Guests (Private Suite)</option>
                      </select>
                    </div>

                    {/* Seating preference */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-charcoal-300 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-terracotta-400" />
                        Seating Ambiance
                      </label>
                      <select
                        value={formData.seating}
                        onChange={(e) => setFormData({ ...formData, seating: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-charcoal-900 border border-charcoal-700 text-ivory-100 text-sm focus:outline-none focus:border-terracotta-500"
                      >
                        <option value="courtyard">The Saffron Courtyard (Open Sky)</option>
                        <option value="diwan">The Royal Diwan (Intimate)</option>
                        <option value="hearth">Open Tandoor Hearth View</option>
                      </select>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-4 rounded-full bg-gradient-to-r from-terracotta-500 to-terracotta-600 hover:from-terracotta-600 hover:to-terracotta-700 text-ivory-50 text-xs font-bold uppercase tracking-widest transition-all shadow-terracotta"
                    >
                      Confirm Table Reservation Request
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
