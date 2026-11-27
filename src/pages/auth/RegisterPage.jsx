import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  User, 
  Mail, 
  Phone, 
  Lock, 
  Eye, 
  EyeOff, 
  Sparkles, 
  ArrowRight, 
  AlertCircle,
  CheckCircle2
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export const RegisterPage = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const { showToast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    acceptTerms: true
  });

  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errs.name = 'Please enter your royal title and name.';
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      errs.email = 'Please provide a valid email address.';
    }
    const cleanPhone = formData.phone.replace(/\D/g, '');
    if (!cleanPhone || cleanPhone.length < 10) {
      errs.phone = 'Please enter a 10-digit mobile number.';
    }
    if (!formData.password || formData.password.length < 6) {
      errs.password = 'Passcode must be at least 6 characters.';
    }
    if (formData.password !== formData.confirmPassword) {
      errs.confirmPassword = 'Passcodes do not match.';
    }
    if (!formData.acceptTerms) {
      errs.acceptTerms = 'Please accept the royal dining terms of patronage.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);

    setTimeout(() => {
      const result = register({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        password: formData.password
      });

      setIsLoading(false);

      if (result.success) {
        showToast('Welcome to the Royal Family! 100 Shahi points awarded.', 'success');
        navigate('/profile');
      } else {
        setErrors({ general: result.error });
      }
    }, 600);
  };

  return (
    <main className="bg-ivory-100 min-h-[85vh] flex items-center justify-center py-16 px-4">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 sm:p-10 border border-ivory-300 shadow-soft-xl space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-terracotta-50 border border-terracotta-200 text-terracotta-700 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-saffron-500" />
            <span>Join the Royal Feast</span>
          </div>
          <h1 className="font-serif text-3xl font-bold text-charcoal-900 tracking-tight">
            Create Royal Account
          </h1>
          <p className="text-xs text-charcoal-500 leading-relaxed">
            Receive 100 bonus Shahi loyalty points, express table reservations, and exclusive festive tasting menus.
          </p>
        </div>

        {/* General Error */}
        {errors.general && (
          <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
            <p className="leading-snug">{errors.general}</p>
          </div>
        )}

        {/* Registration Form */}
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {/* Full Name */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-charcoal-700 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-terracotta-500" />
              Guest Full Name *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Maharaja Vikramaditya"
              className={`w-full px-4 py-2.5 text-xs bg-ivory-50 border rounded-xl focus:outline-none ${
                errors.name ? 'border-red-500' : 'border-ivory-300 focus:border-terracotta-500'
              }`}
            />
            {errors.name && <p className="text-[11px] text-red-600">{errors.name}</p>}
          </div>

          {/* Email */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-charcoal-700 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-terracotta-500" />
              Email Address *
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="vikram@royaldining.com"
              className={`w-full px-4 py-2.5 text-xs bg-ivory-50 border rounded-xl focus:outline-none ${
                errors.email ? 'border-red-500' : 'border-ivory-300 focus:border-terracotta-500'
              }`}
            />
            {errors.email && <p className="text-[11px] text-red-600">{errors.email}</p>}
          </div>

          {/* Phone */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-charcoal-700 flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-terracotta-500" />
              Phone Number *
            </label>
            <div className="flex">
              <span className="inline-flex items-center px-3 text-xs font-bold bg-ivory-200 border border-r-0 border-ivory-300 rounded-l-xl text-charcoal-700">
                +91
              </span>
              <input
                type="tel"
                maxLength={10}
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '') })}
                placeholder="9811122334"
                className={`w-full px-4 py-2.5 text-xs bg-ivory-50 border rounded-r-xl focus:outline-none ${
                  errors.phone ? 'border-red-500' : 'border-ivory-300 focus:border-terracotta-500'
                }`}
              />
            </div>
            {errors.phone && <p className="text-[11px] text-red-600">{errors.phone}</p>}
          </div>

          {/* Password */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-charcoal-700 flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-terracotta-500" />
              Create Passcode (Min 6 chars) *
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="••••••••••••"
                className={`w-full pl-4 pr-10 py-2.5 text-xs bg-ivory-50 border rounded-xl focus:outline-none ${
                  errors.password ? 'border-red-500' : 'border-ivory-300 focus:border-terracotta-500'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-charcoal-400 hover:text-charcoal-600 p-0.5"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.password && <p className="text-[11px] text-red-600">{errors.password}</p>}
          </div>

          {/* Confirm Password */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-charcoal-700 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-terracotta-500" />
              Confirm Passcode *
            </label>
            <input
              type={showPassword ? 'text' : 'password'}
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              placeholder="••••••••••••"
              className={`w-full px-4 py-2.5 text-xs bg-ivory-50 border rounded-xl focus:outline-none ${
                errors.confirmPassword ? 'border-red-500' : 'border-ivory-300 focus:border-terracotta-500'
              }`}
            />
            {errors.confirmPassword && <p className="text-[11px] text-red-600">{errors.confirmPassword}</p>}
          </div>

          {/* Terms checkbox */}
          <div className="pt-1">
            <label className="flex items-start gap-2 text-xs text-charcoal-600 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.acceptTerms}
                onChange={(e) => setFormData({ ...formData, acceptTerms: e.target.checked })}
                className="w-3.5 h-3.5 rounded text-terracotta-500 focus:ring-terracotta-500 border-ivory-300 mt-0.5"
              />
              <span>
                I agree to the <span className="text-terracotta-600 font-semibold underline">Royal Dining Terms of Hospitality</span> and privacy policies.
              </span>
            </label>
            {errors.acceptTerms && <p className="text-[11px] text-red-600 mt-1">{errors.acceptTerms}</p>}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 rounded-full bg-terracotta-500 hover:bg-terracotta-600 disabled:bg-charcoal-400 text-ivory-50 text-xs font-bold uppercase tracking-widest transition-all shadow-terracotta flex items-center justify-center gap-2 mt-2"
          >
            {isLoading ? (
              <span>Preparing Royal Welcome...</span>
            ) : (
              <>
                <span>Register & Claim 100 Points</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Footer */}
        <div className="text-center pt-4 border-t border-ivory-200 text-xs text-charcoal-500">
          Already have a royal profile?{' '}
          <Link to="/login" className="text-terracotta-600 font-bold hover:underline">
            Sign In Here
          </Link>
        </div>

      </div>
    </main>
  );
};
