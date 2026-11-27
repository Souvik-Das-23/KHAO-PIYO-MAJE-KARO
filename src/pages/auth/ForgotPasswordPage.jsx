import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { showToast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      showToast('Please enter a valid royal email address.', 'error');
      return;
    }
    setSubmitted(true);
    showToast('A simulated password reset message has been sent to your email.', 'success');
  };

  return (
    <main className="bg-ivory-100 min-h-[85vh] flex items-center justify-center py-16 px-4">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 sm:p-10 border border-ivory-300 shadow-soft-xl space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-terracotta-50 border border-terracotta-200 text-terracotta-700 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-saffron-500" />
            <span>Passcode Recovery</span>
          </div>
          <h1 className="font-serif text-3xl font-bold text-charcoal-900 tracking-tight">
            Reset Royal Access
          </h1>
          <p className="text-xs text-charcoal-500 leading-relaxed">
            Enter your registered email address and our concierge will transmit simulated recovery instructions.
          </p>
        </div>

        {submitted ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="font-serif font-bold text-lg text-charcoal-900">
              Recovery Link Dispatched
            </h3>
            <p className="text-xs text-charcoal-600 leading-relaxed">
              If an account is associated with <strong>{email}</strong>, simulated instructions to renew your access passcode have been sent.
            </p>
            <div className="pt-2">
              <Link
                to="/login"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-terracotta-500 hover:bg-terracotta-600 text-ivory-50 text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <span>Return to Sign In</span>
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-charcoal-700 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-terracotta-500" />
                Registered Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="guest@royaldining.com"
                className="w-full px-4 py-2.5 text-xs bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none focus:border-terracotta-500 text-charcoal-900"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-terracotta-500 hover:bg-terracotta-600 text-ivory-50 text-xs font-bold uppercase tracking-widest transition-all shadow-terracotta flex items-center justify-center gap-2"
            >
              <span>Send Recovery Link</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        <div className="text-center pt-4 border-t border-ivory-200">
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-charcoal-600 hover:text-terracotta-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Sign In</span>
          </Link>
        </div>

      </div>
    </main>
  );
};
