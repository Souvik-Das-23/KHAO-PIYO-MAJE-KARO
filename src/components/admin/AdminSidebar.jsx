import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  ChefHat,
  UtensilsCrossed, 
  Layers, 
  Boxes, 
  Building2,
  FileCheck,
  Receipt,
  CalendarCheck, 
  Users, 
  Tag, 
  BarChart3, 
  Settings, 
  LogOut, 
  ExternalLink,
  ShieldCheck,
  Sparkles,
  X
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const AdminSidebar = ({ mobileOpen, setMobileOpen }) => {
  const location = useLocation();
  const { currentUser, logout } = useAuth();

  const navItems = [
    { name: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
    { name: "Live Orders", path: "/admin/orders", icon: ShoppingBag },
    { name: "Kitchen (KDS)", path: "/admin/kitchen", icon: ChefHat },
    { name: "Table Seating", path: "/admin/tables", icon: LayoutDashboard },
    { name: "Reservations", path: "/admin/reservations", icon: CalendarCheck },
    { name: "Patrons CRM", path: "/admin/customers", icon: Users },
    { name: "Loyalty Rewards", path: "/admin/loyalty", icon: BarChart3 },
    { name: "Offers & Coupons", path: "/admin/offers", icon: Tag },
    { name: "Guest Reviews", path: "/admin/reviews", icon: Sparkles },
    { name: "Menu Management", path: "/admin/menu", icon: UtensilsCrossed },
    { name: "Pantry Inventory", path: "/admin/inventory", icon: Boxes },
    { name: "Suppliers Guild", path: "/admin/suppliers", icon: Building2 },
    { name: "Purchase Orders", path: "/admin/purchases", icon: FileCheck },
    { name: "Expenses & Bills", path: "/admin/expenses", icon: Receipt },
    { name: "Categories", path: "/admin/categories", icon: Layers },
    { name: "Console Settings", path: "/admin/settings", icon: Settings },
  ];

  const isActive = (path) => {
    if (path === "/admin/dashboard") {
      return location.pathname === "/admin" || location.pathname === "/admin/dashboard";
    }
    return location.pathname.startsWith(path);
  };

  const handleLinkClick = () => {
    if (setMobileOpen) setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 bg-charcoal-900/70 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 w-72 bg-charcoal-900 text-ivory-100 border-r border-charcoal-800 z-50 flex flex-col justify-between transition-transform duration-300 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div>
          {/* Brand Header */}
          <div className="p-6 border-b border-charcoal-800 flex items-center justify-between">
            <Link to="/admin/dashboard" onClick={handleLinkClick} className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-terracotta-500 to-terracotta-600 flex items-center justify-center text-ivory-100 shadow-md">
                <span className="font-serif font-bold text-lg text-saffron-300">क</span>
              </div>
              <div>
                <h2 className="font-serif font-bold text-base text-ivory-50 tracking-tight leading-none group-hover:text-saffron-400 transition-colors">
                  KHAO PIYO MAJE KARO
                </h2>
                <span className="text-[10px] text-saffron-400 uppercase tracking-widest font-semibold block mt-1">
                  Management Console
                </span>
              </div>
            </Link>

            {/* Mobile close button */}
            <button
              onClick={() => setMobileOpen(false)}
              className="lg:hidden p-1 rounded-lg text-charcoal-400 hover:text-ivory-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1 overflow-y-auto max-h-[calc(100vh-220px)]">
            {navItems.map((item) => {
              const active = isActive(item.path);
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={handleLinkClick}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wider transition-all ${
                    active
                      ? 'bg-gradient-to-r from-terracotta-500 to-terracotta-600 text-ivory-50 shadow-md'
                      : 'text-charcoal-300 hover:bg-charcoal-800 hover:text-ivory-100'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? 'text-ivory-50' : 'text-saffron-400'}`} />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer: Admin Profile & Actions */}
        <div className="p-4 border-t border-charcoal-800 space-y-3 bg-charcoal-950/50">
          {/* Admin user info */}
          <div className="flex items-center gap-3 px-2">
            <div className="w-9 h-9 rounded-xl bg-charcoal-800 border border-saffron-500/40 text-saffron-400 flex items-center justify-center font-serif font-bold text-sm shrink-0">
              FQ
            </div>
            <div className="min-w-0 flex-1">
              <span className="font-serif font-bold text-xs text-ivory-100 block truncate">
                {currentUser?.name || 'Ustad Farooq Qureshi'}
              </span>
              <span className="text-[10px] text-charcoal-400 block truncate">
                {currentUser?.roleTitle || 'Executive Master Sommelier'}
              </span>
            </div>
          </div>

          {/* Quick links */}
          <div className="grid grid-cols-2 gap-2 pt-1 text-xs">
            <Link
              to="/menu"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl bg-charcoal-800 hover:bg-charcoal-700 text-charcoal-300 hover:text-ivory-100 font-medium text-[11px] transition-colors"
              title="Open Guest Menu in New Window"
            >
              <span>Guest Site</span>
              <ExternalLink className="w-3 h-3 text-terracotta-400" />
            </Link>

            <button
              onClick={logout}
              className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl bg-charcoal-800 hover:bg-red-950 text-red-400 font-medium text-[11px] transition-colors"
            >
              <LogOut className="w-3 h-3" />
              <span>Log Out</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
