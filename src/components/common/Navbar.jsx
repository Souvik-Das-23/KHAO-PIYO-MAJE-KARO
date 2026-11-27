import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  ShoppingBag, 
  Menu as MenuIcon, 
  X, 
  Phone, 
  Calendar, 
  User, 
  ShieldCheck, 
  Sparkles,
  ChevronDown,
  LogOut
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { RESTAURANT_INFO } from '../../data/mockData';

export const Navbar = ({ onOpenCart }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);

  const { totalItemCount } = useCart();
  const { currentUser, isAuthenticated, isAdmin, switchRole, logout } = useAuth();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Royal Menu', path: '/menu' },
    { name: 'Our Heritage', path: '/about' },
    { name: 'Ambiance', path: '/#ambiance' },
    { name: 'Reservations', path: '/reservation' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Top announcement strip */}
      <div className="bg-charcoal-900 text-ivory-200 text-xs py-2 px-4 border-b border-charcoal-700/60 transition-all">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-saffron-400 font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              Royal Dining Experience
            </span>
            <span className="hidden sm:inline text-charcoal-400">•</span>
            <span className="hidden sm:inline text-charcoal-300">
              Awadhi Dum & Tandoor delicacies cooked over charcoal
            </span>
          </div>

          <div className="flex items-center gap-5">
            <a 
              href={`tel:${RESTAURANT_INFO.phone}`} 
              className="hidden md:flex items-center gap-1.5 text-charcoal-300 hover:text-saffron-400 transition-colors"
            >
              <Phone className="w-3 h-3 text-terracotta-400" />
              <span>Table Concierge: {RESTAURANT_INFO.phone}</span>
            </a>

            {/* Role Demo Pill Switcher */}
            <div className="relative">
              <button
                onClick={() => setRoleMenuOpen(!roleMenuOpen)}
                className={`flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border transition-colors ${
                  isAdmin 
                    ? 'bg-saffron-950/80 border-saffron-600/60 text-saffron-300' 
                    : 'bg-charcoal-800 border-charcoal-600 text-ivory-300'
                }`}
                title="Switch role preview"
              >
                {isAdmin ? <ShieldCheck className="w-3 h-3 text-saffron-400" /> : <User className="w-3 h-3 text-terracotta-400" />}
                <span>Role: <strong className="capitalize">{currentUser?.role || 'Guest'}</strong></span>
                <ChevronDown className="w-2.5 h-2.5 opacity-70" />
              </button>

              {roleMenuOpen && (
                <div 
                  className="absolute right-0 mt-1 w-48 bg-charcoal-900 border border-charcoal-700 rounded-lg shadow-soft-xl py-1.5 z-50 text-xs"
                  onClick={() => setRoleMenuOpen(false)}
                >
                  <div className="px-3 py-1 text-[11px] text-charcoal-400 border-b border-charcoal-800">
                    Switch Demo Persona:
                  </div>
                  <button
                    onClick={() => switchRole('customer')}
                    className="w-full text-left px-3 py-2 hover:bg-charcoal-800 flex items-center justify-between text-ivory-200"
                  >
                    <span>Customer Demo</span>
                    {!isAdmin && <span className="text-saffron-400">✓</span>}
                  </button>
                  <button
                    onClick={() => switchRole('admin')}
                    className="w-full text-left px-3 py-2 hover:bg-charcoal-800 flex items-center justify-between text-ivory-200"
                  >
                    <span className="flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-saffron-400" />
                      Admin Portal
                    </span>
                    {isAdmin && <span className="text-saffron-400">✓</span>}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main sticky navigation */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-ivory-100/95 backdrop-blur-md shadow-soft-md border-b border-ivory-300/80 py-3'
            : 'bg-ivory-100/80 backdrop-blur-sm border-b border-ivory-200 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo brand */}
          <Link to="/" className="group flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-terracotta-500 to-terracotta-600 flex items-center justify-center text-ivory-100 shadow-soft-md group-hover:scale-105 transition-transform">
              <span className="font-serif font-bold text-lg text-saffron-200">क</span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-bold text-xl sm:text-2xl tracking-tight text-charcoal-900 group-hover:text-terracotta-600 transition-colors leading-none">
                KHAO PIYO MAJE KARO
              </span>
              <span className="text-[10px] tracking-widest uppercase font-semibold text-charcoal-500 mt-1">
                Royal Awadhi Dining & Handi
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium tracking-wide transition-colors relative py-1 ${
                  isActive(link.path)
                    ? 'text-terracotta-600 font-semibold'
                    : 'text-charcoal-700 hover:text-terracotta-600'
                }`}
              >
                {link.name}
                {isActive(link.path) && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-terracotta-500 rounded-full" />
                )}
              </Link>
            ))}

            {isAdmin && (
              <Link
                to="/admin"
                className="text-xs uppercase tracking-wider font-bold px-2.5 py-1 rounded bg-charcoal-900 text-saffron-300 hover:bg-charcoal-800 transition-colors flex items-center gap-1"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                Admin Panel
              </Link>
            )}
          </nav>

          {/* Right Action buttons */}
          <div className="flex items-center gap-2.5 sm:gap-4">
            
            {/* User Account / Profile CTA */}
            {isAuthenticated ? (
              <Link
                to="/profile"
                className="flex items-center gap-2 p-1.5 sm:px-3 sm:py-1.5 rounded-full bg-ivory-200/80 hover:bg-ivory-300/80 border border-ivory-300 text-charcoal-800 text-xs font-semibold transition-all group"
                title="View Royal Profile"
              >
                <div className="w-6 h-6 rounded-full bg-terracotta-500 text-ivory-50 flex items-center justify-center font-bold text-[11px]">
                  {currentUser?.name ? currentUser.name.charAt(0) : 'U'}
                </div>
                <span className="hidden sm:inline truncate max-w-[100px]">
                  {currentUser?.name?.split(' ')[0] || 'Profile'}
                </span>
              </Link>
            ) : (
              <Link
                to="/login"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-ivory-200 hover:bg-ivory-300 border border-ivory-300 text-charcoal-800 text-xs font-semibold transition-colors"
              >
                <User className="w-3.5 h-3.5 text-terracotta-600" />
                <span className="hidden sm:inline">Sign In</span>
              </Link>
            )}

            {/* Table reservation CTA button */}
            <Link
              to="/reservation"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-terracotta-500 hover:bg-terracotta-600 text-ivory-50 text-xs font-semibold tracking-wider uppercase transition-all shadow-terracotta hover:shadow-soft-lg transform hover:-translate-y-0.5"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Table</span>
            </Link>

            {/* Cart trigger badge */}
            <button
              onClick={onOpenCart}
              className="relative p-2.5 rounded-full bg-ivory-200/80 hover:bg-ivory-300/80 border border-ivory-300 text-charcoal-800 transition-all group"
              aria-label="View Dastarkhwan Cart"
            >
              <ShoppingBag className="w-5 h-5 text-charcoal-800 group-hover:text-terracotta-600 transition-colors" />
              {totalItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-terracotta-500 text-ivory-50 font-bold text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-ivory-100 shadow-sm animate-pulse">
                  {totalItemCount}
                </span>
              )}
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-charcoal-800 hover:bg-ivory-200 transition-colors"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-ivory-50 border-b border-ivory-300 shadow-soft-xl px-4 pt-4 pb-6 transition-all animate-fadeIn">
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3 py-2 rounded-md text-base font-medium ${
                    isActive(link.path)
                      ? 'bg-terracotta-50 text-terracotta-600 font-semibold'
                      : 'text-charcoal-700 hover:bg-ivory-200'
                  }`}
                >
                  {link.name}
                </Link>
              ))}

              <Link
                to={isAuthenticated ? "/profile" : "/login"}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-md text-base font-medium text-charcoal-700 hover:bg-ivory-200 flex items-center gap-2"
              >
                <User className="w-4 h-4 text-terracotta-500" />
                <span>{isAuthenticated ? `My Profile (${currentUser?.name})` : 'Sign In / Register'}</span>
              </Link>

              {isAdmin && (
                <Link
                  to="/admin"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-md text-base font-semibold bg-charcoal-900 text-saffron-300 flex items-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4" />
                  Admin Dashboard
                </Link>
              )}

              <div className="pt-3 border-t border-ivory-200 flex flex-col gap-2">
                <Link
                  to="/reservation"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-3 rounded-full bg-terracotta-500 text-ivory-50 font-semibold text-sm uppercase tracking-wider"
                >
                  Reserve a Table
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
