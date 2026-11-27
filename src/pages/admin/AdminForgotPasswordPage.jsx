import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Mail, ArrowLeft, ArrowRight, KeyRound } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export const AdminForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { showToast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      showToast('Please provide your administrative email.', 'error');
      return;
    }
    setSubmitted(true);
    showToast('Admin recovery protocol initiated (simulated).', 'success');
  };

  return (
    <main className="bg-charcoal-900 min-h-screen flex items-center justify-center py-16 px-4">
      <div className="max-w-md w-full bg-charcoal-800 rounded-3xl p-8 sm:p-10 border border-charcoal-700 shadow-2xl space-y-6 text-ivory-100">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-xl bg-charcoal-700 text-saffron-400 mx-auto flex items-center justify-center border border-charcoal-600">
            <KeyRound className="w-6 h-6" />
          </div>
          <h1 className="font-serif text-2xl font-bold text-ivory-50">
            Admin Key Recovery
          </h1>
          <p className="text-xs text-charcoal-400 leading-relaxed">
            Enter your administrative email to dispatch simulated recovery instructions.
          </p>
        </div>

        {submitted ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-950 border border-emerald-500 text-emerald-400 mx-auto flex items-center justify-center">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h3 className="font-serif font-bold text-base text-ivory-50">
              Clearance Dispatch Sent
            </h3>
            <p className="text-xs text-charcoal-300 leading-relaxed">
              If <strong>{email}</strong> is a registered administrative user, recovery token has been transmitted.
            </p>
            <div className="pt-2">
              <Link
                to="/admin/login"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-saffron-500 hover:bg-saffron-400 text-charcoal-900 text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <span>Return to Admin Login</span>
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-charcoal-300 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-saffron-400" />
                Administrative ID
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@khaopiyo.com"
                className="w-full px-4 py-2.5 text-xs bg-charcoal-900 border border-charcoal-700 rounded-xl focus:outline-none focus:border-saffron-400 text-ivory-100 placeholder:text-charcoal-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-saffron-500 hover:bg-saffron-400 text-charcoal-900 text-xs font-bold uppercase tracking-widest transition-all shadow-md flex items-center justify-center gap-2"
            >
              <span>Dispatch Recovery Protocol</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        <div className="text-center pt-4 border-t border-charcoal-700">
          <Link
            to="/admin/login"
            className="inline-flex items-center gap-1.5 text-xs text-charcoal-400 hover:text-saffron-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Admin Sign In</span>
          </Link>
        </div>

      </div>
    </main>
  );
};
