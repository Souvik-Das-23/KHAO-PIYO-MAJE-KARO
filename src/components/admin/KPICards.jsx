import React from 'react';
import { 
  IndianRupee, 
  ShoppingBag, 
  Users, 
  TrendingUp, 
  Clock, 
  CheckCircle2,
  ArrowUpRight
} from 'lucide-react';

export const KPICards = ({ kpiData }) => {
  const cards = [
    {
      title: "Gross Revenue",
      value: `₹${kpiData.revenue.toLocaleString()}`,
      trend: "+16.8%",
      period: "vs previous period",
      icon: IndianRupee,
      bg: "bg-terracotta-50",
      accent: "text-terracotta-600"
    },
    {
      title: "Total Banquet Orders",
      value: kpiData.totalOrders,
      trend: "+12.4%",
      period: "total fulfilled & pending",
      icon: ShoppingBag,
      bg: "bg-saffron-50",
      accent: "text-saffron-600"
    },
    {
      title: "Patrons & Guests",
      value: kpiData.uniqueCustomers,
      trend: "+8.5%",
      period: "unique registered patrons",
      icon: Users,
      bg: "bg-emerald-50",
      accent: "text-emerald-700"
    },
    {
      title: "Average Order Value (AOV)",
      value: `₹${kpiData.averageOrderValue}`,
      trend: "+5.2%",
      period: "per customer feast",
      icon: TrendingUp,
      bg: "bg-amber-50",
      accent: "text-amber-700"
    },
    {
      title: "Active / Preparing Orders",
      value: kpiData.pendingOrders,
      trend: kpiData.pendingOrders > 0 ? "Live in Sigri" : "All Clear",
      period: "under slow fire or carriage",
      icon: Clock,
      bg: "bg-rose-50",
      accent: "text-rose-600"
    },
    {
      title: "Delivered Banquets",
      value: kpiData.completedOrders,
      trend: "100% Satisfaction",
      period: "delivered with floral seal",
      icon: CheckCircle2,
      bg: "bg-teal-50",
      accent: "text-teal-700"
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <div
            key={idx}
            className="bg-white rounded-2xl p-5 border border-ivory-300 shadow-soft-sm hover:shadow-soft-md transition-shadow flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-semibold text-charcoal-500 uppercase tracking-wider">
                {card.title}
              </span>
              <div className={`w-8 h-8 rounded-xl ${card.bg} ${card.accent} flex items-center justify-center`}>
                <Icon className="w-4 h-4" />
              </div>
            </div>

            <div className="space-y-1">
              <span className="font-serif font-bold text-2xl text-charcoal-900 block tracking-tight">
                {card.value}
              </span>
              <div className="flex items-center gap-1.5 text-[11px]">
                <span className="inline-flex items-center text-emerald-700 font-bold">
                  <ArrowUpRight className="w-3 h-3" />
                  {card.trend}
                </span>
                <span className="text-charcoal-400 truncate">{card.period}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
