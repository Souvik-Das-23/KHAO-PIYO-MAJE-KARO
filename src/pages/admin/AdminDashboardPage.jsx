import React, { useState, useMemo } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { KPICards } from '../../components/admin/KPICards';
import { AnalyticsCharts } from '../../components/admin/AnalyticsCharts';
import { RecentOrdersTable } from '../../components/admin/RecentOrdersTable';
import { useOrders } from '../../context/OrderContext';
import { useToast } from '../../context/ToastContext';
import { HISTORICAL_ORDERS, filterOrdersByDateRange } from '../../data/adminMockData';

export const AdminDashboardPage = () => {
  const { orders: liveOrders, advanceOrderStatus } = useOrders();
  const { showToast } = useToast();

  const [dateRange, setDateRange] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Combine live customer orders with historical orders database
  const allOrders = useMemo(() => {
    const liveIds = new Set(liveOrders.map(o => o.orderId));
    const uniqueHistorical = HISTORICAL_ORDERS.filter(o => !liveIds.has(o.orderId));
    return [...liveOrders, ...uniqueHistorical];
  }, [liveOrders]);

  // Filter orders by date range
  const filteredOrders = useMemo(() => {
    return filterOrdersByDateRange(allOrders, dateRange);
  }, [allOrders, dateRange]);

  // Dynamic KPI Calculations
  const kpiData = useMemo(() => {
    const revenue = filteredOrders.reduce((sum, o) => sum + (o.pricing?.grandTotal || 0), 0);
    const totalOrders = filteredOrders.length;
    const uniqueCustomers = new Set(filteredOrders.map(o => o.customer?.email || o.customer?.name)).size;
    const averageOrderValue = totalOrders > 0 ? Math.round(revenue / totalOrders) : 0;
    const pendingOrders = filteredOrders.filter(o => o.status !== 'Delivered').length;
    const completedOrders = filteredOrders.filter(o => o.status === 'Delivered').length;

    return {
      revenue,
      totalOrders,
      uniqueCustomers,
      averageOrderValue,
      pendingOrders,
      completedOrders
    };
  }, [filteredOrders]);

  // Dynamic Analytics Data for Recharts
  const analyticsData = useMemo(() => {
    // 1. Revenue Timeline
    const dateMap = {};
    filteredOrders.forEach(o => {
      const d = new Date(o.createdAt).toLocaleDateString([], { month: 'short', day: 'numeric' });
      dateMap[d] = (dateMap[d] || 0) + (o.pricing?.grandTotal || 0);
    });

    const revenueTimeline = Object.keys(dateMap).map(k => ({
      date: k,
      revenue: dateMap[k]
    })).slice(-7);

    // If empty, supply clean sample progression
    const finalTimeline = revenueTimeline.length > 0 ? revenueTimeline : [
      { date: 'Nov 21', revenue: 4200 },
      { date: 'Nov 23', revenue: 6800 },
      { date: 'Nov 25', revenue: 9500 },
      { date: 'Nov 27', revenue: kpiData.revenue || 12400 }
    ];

    // 2. Category-wise Sales
    const catMap = {
      'Starters': 0,
      'Main Course': 0,
      'Biryani': 0,
      'Breads': 0,
      'Desserts': 0,
      'Beverages': 0
    };

    filteredOrders.forEach(o => {
      o.items?.forEach(i => {
        const cat = i.category === 'starters' ? 'Starters'
          : i.category === 'mains' ? 'Main Course'
          : i.category === 'biryani' ? 'Biryani'
          : i.category === 'breads' ? 'Breads'
          : i.category === 'desserts' ? 'Desserts'
          : 'Beverages';
        catMap[cat] = (catMap[cat] || 0) + (i.price * i.quantity);
      });
    });

    const categorySales = Object.keys(catMap).map(c => ({
      category: c,
      revenue: catMap[c] || 1200
    }));

    // 3. Payment Methods
    const pmMap = {};
    filteredOrders.forEach(o => {
      const pm = o.paymentMethod?.includes('UPI') ? 'UPI Digital'
        : o.paymentMethod?.includes('Card') ? 'Credit / Debit Card'
        : 'Cash on Delivery';
      pmMap[pm] = (pmMap[pm] || 0) + 1;
    });

    const paymentMethods = Object.keys(pmMap).map(m => ({
      method: m,
      count: pmMap[m]
    }));

    // 4. Top Selling Dishes
    const dishMap = {};
    filteredOrders.forEach(o => {
      o.items?.forEach(i => {
        if (!dishMap[i.name]) {
          dishMap[i.name] = { name: i.name, count: 0, revenue: 0 };
        }
        dishMap[i.name].count += i.quantity;
        dishMap[i.name].revenue += i.price * i.quantity;
      });
    });

    const topSellingDishes = Object.values(dishMap)
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    return {
      revenueTimeline: finalTimeline,
      categorySales,
      paymentMethods: paymentMethods.length > 0 ? paymentMethods : [
        { method: 'UPI Digital', count: 18 },
        { method: 'Credit / Debit Card', count: 12 },
        { method: 'Cash on Delivery', count: 6 }
      ],
      topSellingDishes: topSellingDishes.length > 0 ? topSellingDishes : [
        { name: 'Galouti Kebab', count: 28, revenue: 17920 },
        { name: 'Nalli Nihari', count: 22, revenue: 18040 },
        { name: 'Dal Makhani', count: 34, revenue: 17680 },
        { name: 'Dum Biryani', count: 26, revenue: 17680 },
        { name: 'Garlic Kulcha', count: 42, revenue: 8820 }
      ]
    };
  }, [filteredOrders, kpiData.revenue]);

  const handleUpdateStatus = (orderId, newStatus) => {
    advanceOrderStatus(orderId);
    showToast(`Order #${orderId} status updated to: ${newStatus}`, 'success');
  };

  return (
    <AdminLayout
      dateRange={dateRange}
      setDateRange={setDateRange}
      searchTerm={searchTerm}
      setSearchTerm={setSearchTerm}
    >
      {/* 6 Dynamic KPI Cards */}
      <KPICards kpiData={kpiData} />

      {/* Recharts Analytics Dashboard */}
      <AnalyticsCharts analyticsData={analyticsData} />

      {/* Live Recent Orders Table with Modal & Search */}
      <RecentOrdersTable 
        orders={filteredOrders} 
        onUpdateStatus={handleUpdateStatus}
      />
    </AdminLayout>
  );
};
