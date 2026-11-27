import React from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';

export const AnalyticsCharts = ({ analyticsData }) => {
  const {
    revenueTimeline,
    categorySales,
    paymentMethods,
    topSellingDishes,
    orderStatusDistribution
  } = analyticsData;

  const COLORS = {
    terracotta: '#C85A32',
    saffron: '#E58E26',
    charcoal: '#1F1C1A',
    emerald: '#059669',
    amber: '#D97706',
    rose: '#E11D48',
    slate: '#64748B'
  };

  const PIE_COLORS = ['#C85A32', '#E58E26', '#1F1C1A', '#059669'];

  return (
    <div className="space-y-6">
      
      {/* Row 1: Revenue Timeline (2 cols) & Category Sales (1 col) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Revenue Trend Area Chart */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 border border-ivory-300 shadow-soft-sm space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-ivory-200">
            <div>
              <h3 className="font-serif font-bold text-base text-charcoal-900">
                Revenue & Sales Trajectory
              </h3>
              <p className="text-xs text-charcoal-500">
                Gross sales in INR based on selected time horizon
              </p>
            </div>
            <span className="text-xs font-bold text-terracotta-600 bg-terracotta-50 px-2.5 py-1 rounded-full border border-terracotta-200">
              ₹ Live Computed
            </span>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueTimeline} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={COLORS.terracotta} stopOpacity={0.4} />
                    <stop offset="95%" stopColor={COLORS.terracotta} stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F4ECE1" vertical={false} />
                <XAxis dataKey="date" stroke="#69615C" fontSize={11} tickLine={false} />
                <YAxis stroke="#69615C" fontSize={11} tickLine={false} tickFormatter={(val) => `₹${val}`} />
                <Tooltip
                  formatter={(val) => [`₹${val}`, 'Gross Revenue']}
                  contentStyle={{
                    backgroundColor: '#1F1C1A',
                    color: '#FAF7F2',
                    borderRadius: '12px',
                    border: 'none',
                    fontSize: '12px'
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke={COLORS.terracotta}
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#colorRev)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category-wise Sales Distribution */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-6 border border-ivory-300 shadow-soft-sm space-y-4 flex flex-col justify-between">
          <div className="pb-2 border-b border-ivory-200">
            <h3 className="font-serif font-bold text-base text-charcoal-900">
              Category Revenue Share
            </h3>
            <p className="text-xs text-charcoal-500">
              Contribution across royal dining sections
            </p>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categorySales}
                  dataKey="revenue"
                  nameKey="category"
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={4}
                >
                  {categorySales.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(val) => [`₹${val}`, 'Category Total']}
                  contentStyle={{
                    backgroundColor: '#1F1C1A',
                    color: '#FAF7F2',
                    borderRadius: '12px',
                    border: 'none',
                    fontSize: '12px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Legend row */}
          <div className="grid grid-cols-2 gap-2 text-[11px] pt-2 border-t border-ivory-100">
            {categorySales.slice(0, 4).map((cat, i) => (
              <div key={i} className="flex items-center gap-1.5 truncate">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: PIE_COLORS[i % PIE_COLORS.length] }} />
                <span className="text-charcoal-700 truncate">{cat.category}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Row 2: Top Selling Dishes (Bar) & Payment Methods (Pie) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Top Selling Dishes Horizontal Bar Chart */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-ivory-300 shadow-soft-sm space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-ivory-200">
            <div>
              <h3 className="font-serif font-bold text-base text-charcoal-900">
                Signature Delicacies Leaderboard
              </h3>
              <p className="text-xs text-charcoal-500">
                Most ordered royal creations during this duration
              </p>
            </div>
            <span className="text-xs font-semibold text-charcoal-500">
              Orders Volume
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={topSellingDishes}
                layout="vertical"
                margin={{ top: 5, right: 20, left: 40, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#F4ECE1" horizontal={false} />
                <XAxis type="number" stroke="#69615C" fontSize={11} tickLine={false} />
                <YAxis dataKey="name" type="category" stroke="#69615C" fontSize={11} tickLine={false} width={100} />
                <Tooltip
                  formatter={(val, name, props) => [`${val} portions`, `Revenue: ₹${props.payload.revenue}`]}
                  contentStyle={{
                    backgroundColor: '#1F1C1A',
                    color: '#FAF7F2',
                    borderRadius: '12px',
                    border: 'none',
                    fontSize: '12px'
                  }}
                />
                <Bar dataKey="count" fill={COLORS.saffron} radius={[0, 6, 6, 0]} barSize={16} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Payment Methods & Order Status Breakdown */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-ivory-300 shadow-soft-sm space-y-4">
          <div className="pb-2 border-b border-ivory-200">
            <h3 className="font-serif font-bold text-base text-charcoal-900">
              Payment Settlement Channels
            </h3>
            <p className="text-xs text-charcoal-500">
              Transaction volumes across digital UPI, Cards & Cash
            </p>
          </div>

          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={paymentMethods}
                  dataKey="count"
                  nameKey="method"
                  cx="50%"
                  cy="50%"
                  outerRadius={65}
                  label={({ name, percent }) => `${name.split(' ')[0]} ${(percent * 100).toFixed(0)}%`}
                  labelLine={false}
                >
                  {paymentMethods.map((entry, index) => (
                    <Cell key={`pm-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(val) => [`${val} orders`, 'Volume']}
                  contentStyle={{
                    backgroundColor: '#1F1C1A',
                    color: '#FAF7F2',
                    borderRadius: '12px',
                    border: 'none',
                    fontSize: '12px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center text-xs pt-2 border-t border-ivory-100">
            {paymentMethods.map((pm, i) => (
              <div key={i} className="p-2 rounded-xl bg-ivory-50">
                <span className="text-[10px] text-charcoal-400 block truncate">{pm.method}</span>
                <strong className="text-sm text-charcoal-900 font-bold">{pm.count} orders</strong>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
