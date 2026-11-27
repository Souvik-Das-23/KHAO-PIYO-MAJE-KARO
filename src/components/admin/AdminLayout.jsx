import React, { useState } from 'react';
import { AdminSidebar } from './AdminSidebar';
import { AdminHeader } from './AdminHeader';

export const AdminLayout = ({ 
  children, 
  dateRange, 
  setDateRange, 
  searchTerm, 
  setSearchTerm 
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-ivory-100 flex text-charcoal-900 selection:bg-terracotta-500 selection:text-white">
      {/* Collapsible Responsive Sidebar */}
      <AdminSidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

      {/* Main Content Area (shifted on desktop) */}
      <div className="flex-1 lg:pl-72 flex flex-col min-w-0">
        <AdminHeader 
          onToggleSidebar={() => setMobileOpen(!mobileOpen)}
          dateRange={dateRange}
          setDateRange={setDateRange}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-8">
          {children}
        </main>
      </div>
    </div>
  );
};
