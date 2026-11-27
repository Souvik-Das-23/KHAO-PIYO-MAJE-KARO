import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  ShieldCheck, 
  Lock, 
  Mail, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  AlertCircle,
  KeyRound,
  ChefHat
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export const AdminLoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, demoCredentials } = useAuth();
  const { showToast } = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const from = location.state?.from?.pathname || '/admin';

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password) {
      setError('Please enter admin staff email and authentication key.');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      const result = login({ email, password, requiredRole: 'admin' });
      setIsLoading(false);

      if (result.success) {
        showToast(`Executive Session verified: Welcome ${result.user.name}`, 'success');
        navigate(from, { replace: true });
      } else {
        setError(result.error);
      }
    }, 500);
  };

  const handleFillAdminDemo = () => {
    setEmail(demoCredentials.admin.email);
    setPassword(demoCredentials.admin.password);
    setError('');
  };

  return (
    <main className="bg-charcoal-900 min-h-screen flex items-center justify-center py-16 px-4 selection:bg-saffron-500 selection:text-charcoal-900">
      <div className="max-w-md w-full bg-charcoal-800 rounded-3xl p-8 sm:p-10 border border-charcoal-700 shadow-2xl space-y-7 text-ivory-100">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="w-14 h-14 rounded-2xl bg-charcoal-700 border border-saffron-500/40 text-saffron-400 mx-auto flex items-center justify-center shadow-lg">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-saffron-950/80 border border-saffron-600/50 text-saffron-300 text-[10px] font-bold uppercase tracking-widest mb-1.5">
              <span>Back-of-House Console</span>
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-ivory-50 tracking-tight">
              Management Portal
            </h1>
            <p className="text-xs text-charcoal-400 mt-1">
              Restricted clearance for executive chefs, inventory managers, and general sommelier.
            </p>
          </div>
        </div>

        {/* Demo Credentials Quick-Fill Banner */}
        <div className="p-3.5 rounded-2xl bg-charcoal-900 border border-saffron-500/30 text-xs flex items-center justify-between">
          <div>
            <span className="font-bold text-saffron-300 block">Demo Admin Credentials:</span>
            <span className="text-[11px] text-charcoal-400 font-mono">admin@khaopiyo.com • RoyalAdmin2026</span>
          </div>
          <button
            type="button"
            onClick={handleFillAdminDemo}
            className="px-3 py-1.5 rounded-lg bg-saffron-500 hover:bg-saffron-400 text-charcoal-900 font-bold text-[11px] uppercase tracking-wider transition-colors shrink-0 shadow-sm"
          >
            Fill Demo
          </button>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="p-3.5 rounded-xl bg-red-950/80 border border-red-500/50 text-xs text-red-200 flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
            <p className="leading-snug">{error}</p>
          </div>
        )}

        {/* Admin Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {/* Email */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-charcoal-300 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-saffron-400" />
              Administrative ID / Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@khaopiyo.com"
              className="w-full px-4 py-2.5 text-xs bg-charcoal-900 border border-charcoal-700 rounded-xl focus:outline-none focus:border-saffron-400 text-ivory-100 placeholder:text-charcoal-500 font-medium"
            />
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-charcoal-300 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-saffron-400" />
                Security Access Passcode
              </label>
              <Link
                to="/admin/forgot-password"
                className="text-[11px] text-saffron-400 hover:underline"
              >
                Lost Key?
              </Link>
            </div>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-4 pr-10 py-2.5 text-xs bg-charcoal-900 border border-charcoal-700 rounded-xl focus:outline-none focus:border-saffron-400 text-ivory-100 placeholder:text-charcoal-500 font-medium"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-charcoal-400 hover:text-charcoal-200 p-0.5"
                title={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 rounded-full bg-saffron-500 hover:bg-saffron-400 disabled:bg-charcoal-700 text-charcoal-900 text-xs font-bold uppercase tracking-widest transition-all shadow-md flex items-center justify-center gap-2 mt-2"
          >
            {isLoading ? (
              <span>Verifying Management Credentials...</span>
            ) : (
              <>
                <span>Access Management Console</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Footer */}
        <div className="text-center pt-4 border-t border-charcoal-700 text-xs text-charcoal-400 space-y-2">
          <p>
            Looking for customer dining?{' '}
            <Link to="/login" className="text-saffron-400 hover:underline font-semibold">
              Customer Sign In Here
            </Link>
          </p>
          <div>
            <Link to="/" className="text-[11px] text-charcoal-500 hover:text-charcoal-300">
              ← Return to Main Restaurant Homepage
            </Link>
          </div>
        </div>

      </div>
    </main>
  );
};
