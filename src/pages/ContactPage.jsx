import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Sparkles, 
  Send, 
  CheckCircle2, 
  MessageSquare,
  ShieldCheck,
  Building
} from 'lucide-react';
import { useToast } from '../context/ToastContext';

export const ContactPage = () => {
  const { showToast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Private Banquet Inquiry',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      showToast('Please fill all required fields.', 'error');
      return;
    }
    setSubmitted(true);
    showToast('Your inquiry has reached the Royal Concierge desk.', 'success');
  };

  return (
    <main className="bg-ivory-100 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-terracotta-50 text-terracotta-700 text-xs font-bold uppercase tracking-widest border border-terracotta-200">
            <Sparkles className="w-3.5 h-3.5 text-saffron-500" />
            <span>Royal Concierge & Catering</span>
          </div>
          <h1 className="font-serif font-bold text-4xl sm:text-5xl text-charcoal-900 tracking-tight">
            Connect With Our Haveli
          </h1>
          <p className="text-sm sm:text-base text-charcoal-600 leading-relaxed">
            Planning a grand wedding banquet, private diplomatic dinner, or corporate gala? Our Khansama Concierge is at your gracious service.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-ivory-300 shadow-soft-sm space-y-6">
              <h3 className="font-serif font-bold text-xl text-charcoal-900">Haveli Location & Hours</h3>

              <div className="space-y-4 text-xs sm:text-sm text-charcoal-700">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-terracotta-600 mt-0.5 shrink-0" />
                  <div>
                    <strong className="block text-charcoal-900 font-serif">Palace Address:</strong>
                    <span>42 Heritage Lane, Civil Lines, Near Royal Clock Tower, New Delhi - 110054</span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-terracotta-600 mt-0.5 shrink-0" />
                  <div>
                    <strong className="block text-charcoal-900 font-serif">Direct Concierge Hotline:</strong>
                    <span>+91 11 4567 8900 / +91 98111 22334</span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-terracotta-600 mt-0.5 shrink-0" />
                  <div>
                    <strong className="block text-charcoal-900 font-serif">Electronic Mail:</strong>
                    <span>concierge@khaopiyomajekaro.in</span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-terracotta-600 mt-0.5 shrink-0" />
                  <div>
                    <strong className="block text-charcoal-900 font-serif">Banquet & Dining Hours:</strong>
                    <span>Lunch Seating: 12:30 PM – 03:30 PM</span>
                    <span className="block">Dinner Banquet: 07:00 PM – 11:30 PM</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-charcoal-900 text-ivory-50 p-6 sm:p-8 rounded-3xl shadow-soft-md space-y-3">
              <span className="text-[10px] text-saffron-400 uppercase font-bold tracking-widest block">
                Destination Banquets
              </span>
              <h4 className="font-serif font-bold text-xl">Outdoor & Wedding Catering</h4>
              <p className="text-xs text-charcoal-300 leading-relaxed">
                We transport our authentic copper handis, charcoal sigris, and royal culinary brigade to private venues across India.
              </p>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-3xl border border-ivory-300 shadow-soft-xl">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-serif font-bold text-2xl text-charcoal-900">Message Received with Honor</h3>
                <p className="text-xs text-charcoal-600 max-w-sm mx-auto">
                  Our Banquet Concierge Captain will connect with you at <strong>{formData.phone || formData.email}</strong> within 4 business hours.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', phone: '', subject: 'Private Banquet Inquiry', message: '' });
                  }}
                  className="px-6 py-2.5 rounded-full bg-charcoal-900 text-ivory-50 text-xs font-bold uppercase tracking-wider"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 text-xs">
                <h3 className="font-serif font-bold text-2xl text-charcoal-900">Transmit a Royal Missive</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-semibold text-charcoal-700 block mb-1">Your Noble Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Maharaja Vikramaditya"
                      className="w-full px-3.5 py-2.5 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none focus:border-terracotta-500 text-charcoal-900"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-charcoal-700 block mb-1">Electronic Mail Address *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="vikram@royaldining.com"
                      className="w-full px-3.5 py-2.5 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none focus:border-terracotta-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-semibold text-charcoal-700 block mb-1">Direct Phone Number *</label>
                    <input
                      type="text"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98111 22334"
                      className="w-full px-3.5 py-2.5 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none focus:border-terracotta-500"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-charcoal-700 block mb-1">Inquiry Subject</label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none font-medium"
                    >
                      <option value="Private Banquet Inquiry">Private Banquet Inquiry</option>
                      <option value="Wedding / Grand Catering">Wedding / Grand Catering</option>
                      <option value="Diplomatic / Corporate Dining">Diplomatic / Corporate Dining</option>
                      <option value="Press & Media Relations">Press & Media Relations</option>
                      <option value="General Dining Feedback">General Dining Feedback</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="font-semibold text-charcoal-700 block mb-1">Message Details & Requirements *</label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your event date, estimated covers, custom dietary requirements, or inquiries..."
                    className="w-full px-3.5 py-2.5 bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none focus:border-terracotta-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-2xl bg-terracotta-500 hover:bg-terracotta-600 text-white font-bold text-xs uppercase tracking-widest shadow-soft-md transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Concierge Inquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};
