import React, { useState, useRef, useEffect } from 'react';
import { 
  Bell, 
  Search, 
  Menu as MenuIcon, 
  Calendar, 
  ShieldCheck, 
  CheckCircle2, 
  Clock, 
  X,
  ExternalLink
} from 'lucide-react';
import { ADMIN_NOTIFICATIONS } from '../../data/adminMockData';

export const AdminHeader = ({ 
  onToggleSidebar, 
  dateRange, 
  setDateRange,
  searchTerm,
  setSearchTerm
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState(ADMIN_NOTIFICATIONS);
  const notifRef = useRef(null);

  const unreadCount = notifications.filter(n => n.unread).length;

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
  };

  const handleDismiss = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-ivory-300 py-3.5 px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between gap-4">
        
        {/* Left: Mobile hamburger & Search bar */}
        <div className="flex items-center gap-3 flex-1 max-w-md">
          <button
            onClick={onToggleSidebar}
            className="lg:hidden p-2 rounded-xl bg-ivory-100 hover:bg-ivory-200 text-charcoal-700 transition-colors"
            aria-label="Toggle Navigation Drawer"
          >
            <MenuIcon className="w-5 h-5" />
          </button>

          <div className="relative w-full">
            <Search className="w-4 h-4 absolute left-3.5 top-3 text-charcoal-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search orders, dishes, customers, reservations..."
              className="w-full pl-9 pr-4 py-2 text-xs bg-ivory-100/80 border border-ivory-300 rounded-xl focus:outline-none focus:border-terracotta-500 text-charcoal-900"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-2.5 text-charcoal-400 hover:text-charcoal-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Right: Date Filter & Notifications */}
        <div className="flex items-center gap-3">
          
          {/* Dynamic Date Filter Dropdown */}
          <div className="flex items-center gap-2 bg-ivory-100 border border-ivory-300 rounded-xl px-3 py-1.5 shadow-sm">
            <Calendar className="w-3.5 h-3.5 text-terracotta-600 shrink-0" />
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="bg-transparent text-xs font-bold text-charcoal-900 focus:outline-none cursor-pointer"
            >
              <option value="today">Today</option>
              <option value="yesterday">Yesterday</option>
              <option value="7days">Last 7 Days</option>
              <option value="30days">Last 30 Days</option>
              <option value="this_month">This Month</option>
              <option value="all">All Time Records</option>
            </select>
          </div>

          {/* Notifications Trigger */}
          <div ref={notifRef} className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 rounded-xl bg-ivory-100 hover:bg-ivory-200 border border-ivory-300 text-charcoal-700 transition-colors"
              title="Admin Alerts"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-terracotta-500 text-white font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Notifications Dropdown Panel */}
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white border border-ivory-300 rounded-2xl shadow-soft-xl overflow-hidden z-50 text-left animate-fadeIn">
                <div className="p-4 border-b border-ivory-200 bg-ivory-50 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-serif font-bold text-sm text-charcoal-900">
                      Kitchen & Console Alerts
                    </span>
                    {unreadCount > 0 && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-terracotta-100 text-terracotta-700">
                        {unreadCount} unread
                      </span>
                    )}
                  </div>
                  {unreadCount > 0 && (
                    <button
                      onClick={handleMarkAllRead}
                      className="text-[11px] text-terracotta-600 hover:underline font-semibold"
                    >
                      Mark all read
                    </button>
                  )}
                </div>

                <div className="max-h-80 overflow-y-auto divide-y divide-ivory-100">
                  {notifications.length === 0 ? (
                    <div className="p-8 text-center text-xs text-charcoal-400">
                      No active notifications.
                    </div>
                  ) : (
                    notifications.map((n) => (
                      <div
                        key={n.id}
                        className={`p-3.5 flex items-start gap-3 transition-colors ${
                          n.unread ? 'bg-saffron-50/50' : 'hover:bg-ivory-50'
                        }`}
                      >
                        <div className="w-2 h-2 rounded-full bg-terracotta-500 shrink-0 mt-1.5" />
                        <div className="flex-1 min-w-0">
                          <h5 className="font-serif font-bold text-xs text-charcoal-900 truncate">
                            {n.title}
                          </h5>
                          <p className="text-[11px] text-charcoal-600 mt-0.5 leading-snug">
                            {n.message}
                          </p>
                          <span className="text-[10px] text-charcoal-400 mt-1 block">
                            {n.time}
                          </span>
                        </div>
                        <button
                          onClick={() => handleDismiss(n.id)}
                          className="text-charcoal-300 hover:text-charcoal-600 p-1"
                          title="Dismiss alert"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

        </div>

      </div>
    </header>
  );
};
