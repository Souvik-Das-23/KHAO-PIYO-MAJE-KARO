import React from 'react';
import { Navigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ShieldAlert, ArrowLeft, Lock } from 'lucide-react';

/**
 * Route wrapper that strictly requires an authenticated Admin user.
 * Redirects unauthenticated users to /admin/login.
 * Displays an explicit access denied page for customers attempting to access admin routes.
 */
export const AdminRoute = ({ children }) => {
  const { isAuthenticated, isAdmin } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  if (!isAdmin) {
    return (
      <main className="min-h-[75vh] flex items-center justify-center py-20 px-4 bg-charcoal-900 text-ivory-100">
        <div className="max-w-md w-full text-center p-8 sm:p-10 bg-charcoal-800 rounded-3xl border border-charcoal-700 shadow-soft-xl space-y-6">
          <div className="w-16 h-16 rounded-full bg-red-950/80 border border-red-500/40 text-red-400 mx-auto flex items-center justify-center shadow-lg">
            <ShieldAlert className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-950/60 border border-red-500/30 text-red-300 text-xs font-semibold uppercase tracking-wider">
              <Lock className="w-3.5 h-3.5 text-red-400" />
              <span>Admin Authorization Required</span>
            </div>
            <h2 className="font-serif font-bold text-2xl text-ivory-50">
              Access Restricted
            </h2>
            <p className="text-xs sm:text-sm text-charcoal-400 leading-relaxed">
              The Back-of-House Management Console is restricted to executive chefs, managers, and kitchen sommelier personnel.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/admin/login"
              className="w-full sm:w-auto px-6 py-3 rounded-full bg-saffron-500 hover:bg-saffron-600 text-charcoal-900 text-xs font-bold uppercase tracking-wider transition-colors shadow-soft-sm"
            >
              Sign In as Admin
            </Link>
            <Link
              to="/"
              className="w-full sm:w-auto px-6 py-3 rounded-full bg-charcoal-700 hover:bg-charcoal-600 text-ivory-100 text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              Return to Dining
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return children;
};
