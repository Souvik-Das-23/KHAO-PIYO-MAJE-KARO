import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  Eye, 
  EyeOff, 
  Lock, 
  Mail, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  AlertCircle,
  UserCheck
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, demoCredentials } = useAuth();
  const { showToast } = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const from = location.state?.from?.pathname || '/profile';

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password) {
      setError('Please provide both your registered email and password.');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      const result = login({ email, password, requiredRole: 'customer' });
      setIsLoading(false);

      if (result.success) {
        showToast(`Welcome back, ${result.user.name}!`, 'success');
        navigate(from, { replace: true });
      } else {
        setError(result.error);
      }
    }, 500);
  };

  const handleFillDemo = () => {
    setEmail(demoCredentials.customer.email);
    setPassword(demoCredentials.customer.password);
    setError('');
  };

  return (
    <main className="bg-ivory-100 min-h-[85vh] flex items-center justify-center py-16 px-4">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 sm:p-10 border border-ivory-300 shadow-soft-xl space-y-7">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-terracotta-50 border border-terracotta-200 text-terracotta-700 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-saffron-500" />
            <span>Royal Guest Portal</span>
          </div>
          <h1 className="font-serif text-3xl font-bold text-charcoal-900 tracking-tight">
            Sign In to Dastarkhwan
          </h1>
          <p className="text-xs text-charcoal-500 leading-relaxed">
            Access your dining reservations, banquet orders, and Shahi loyalty points.
          </p>
        </div>

        {/* Demo Credentials Quick-Fill Banner */}
        <div className="p-3.5 rounded-2xl bg-saffron-50/80 border border-saffron-300/80 text-xs text-saffron-900 flex items-center justify-between">
          <div>
            <span className="font-bold block">Demo Customer Credentials:</span>
            <span className="text-[11px] text-saffron-800">guest@royaldining.com • RoyalFeast2026</span>
          </div>
          <button
            type="button"
            onClick={handleFillDemo}
            className="px-3 py-1.5 rounded-lg bg-saffron-500 hover:bg-saffron-600 text-charcoal-900 font-bold text-[11px] uppercase tracking-wider transition-colors shrink-0 shadow-sm"
          >
            Fill Demo
          </button>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
            <p className="leading-snug">{error}</p>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {/* Email */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-charcoal-700 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-terracotta-500" />
              Royal Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="guest@royaldining.com"
              className="w-full px-4 py-2.5 text-xs bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none focus:border-terracotta-500 text-charcoal-900"
            />
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-charcoal-700 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-terracotta-500" />
                Access Passcode
              </label>
              <Link
                to="/forgot-password"
                className="text-[11px] text-terracotta-600 hover:underline font-medium"
              >
                Forgot Passcode?
              </Link>
            </div>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-4 pr-10 py-2.5 text-xs bg-ivory-50 border border-ivory-300 rounded-xl focus:outline-none focus:border-terracotta-500 text-charcoal-900"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-charcoal-400 hover:text-charcoal-600 p-0.5"
                title={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Remember me */}
          <div className="flex items-center justify-between pt-1">
            <label className="flex items-center gap-2 text-xs text-charcoal-600 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-3.5 h-3.5 rounded text-terracotta-500 focus:ring-terracotta-500 border-ivory-300"
              />
              <span>Remember this royal device</span>
            </label>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 rounded-full bg-terracotta-500 hover:bg-terracotta-600 disabled:bg-charcoal-400 text-ivory-50 text-xs font-bold uppercase tracking-widest transition-all shadow-terracotta flex items-center justify-center gap-2 mt-2"
          >
            {isLoading ? (
              <span>Authenticating Royal Guest...</span>
            ) : (
              <>
                <span>Sign In to Platter</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Footer Link to Register */}
        <div className="text-center pt-4 border-t border-ivory-200 text-xs text-charcoal-500 space-y-3">
          <p>
            First time at Khao Piyo Maje Karo?{' '}
            <Link to="/register" className="text-terracotta-600 font-bold hover:underline">
              Create a Royal Account
            </Link>
          </p>

          <div className="pt-2">
            <Link
              to="/admin/login"
              className="text-[11px] text-charcoal-400 hover:text-charcoal-700 flex items-center justify-center gap-1.5"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Are you a Restaurant Manager or Chef? Admin Sign In</span>
            </Link>
          </div>
        </div>

      </div>
    </main>
  );
};
