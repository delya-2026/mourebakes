import React, { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
  Legend,
} from 'recharts';
import {
  Sparkles,
  TrendingUp,
  Award,
  ArrowUpRight,
  Info,
  Calendar,
  Layers,
  Flame,
  AlertCircle,
  Clock,
} from 'lucide-react';
import { HOURLY_SALES_DATA, CATEGORY_PERFORMANCE } from '../data/mockData';
import { PastryItem } from '../types';

interface SalesAnalyticsProps {
  pastries: PastryItem[];
  onOpenSeasonalModal: (pastry: PastryItem) => void;
}

export const SalesAnalytics: React.FC<SalesAnalyticsProps> = ({
  pastries,
  onOpenSeasonalModal,
}) => {
  const [chartMetric, setChartMetric] = useState<'revenue' | 'units'>('revenue');
  const seasonalPastry = pastries.find((p) => p.isSeasonal) || pastries[3];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      
      {/* Main Chart Card: Hourly Revenue & Margin Velocity (8 Cols - rounded-[2.5rem]) */}
      <div className="lg:col-span-8 bg-white rounded-[2.5rem] p-6 sm:p-8 shadow-sm border border-slate-100 flex flex-col justify-between">
        <div>
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-lg text-slate-900">
                  Sales Velocity & Financial Throughput
                </h3>
                <span className="px-3 py-0.5 bg-blue-50 text-blue-600 text-xs font-bold rounded-full">
                  Real-time
                </span>
              </div>
              <p className="text-sm text-slate-400 mt-0.5">
                Hourly revenue curve vs raw ingredients cost allocation (T55/T65 flour & butter)
              </p>
            </div>

            {/* Metric Switcher Toggle */}
            <div className="flex gap-2 self-start sm:self-auto bg-slate-50 p-1 rounded-xl border border-slate-100">
              <button
                onClick={() => setChartMetric('revenue')}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  chartMetric === 'revenue'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Revenue (€)
              </button>
              <button
                onClick={() => setChartMetric('units')}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  chartMetric === 'units'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Output vs Units
              </button>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-3 gap-3 mb-6 p-4 bg-slate-50 rounded-2xl border border-slate-100 text-xs">
            <div>
              <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px] block">Peak Sales Hour</span>
              <span className="font-bold text-sm text-blue-600 mt-0.5 block">09:00 AM (€890.00)</span>
            </div>
            <div>
              <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px] block">Rush Volume</span>
              <span className="font-bold text-sm text-slate-900 mt-0.5 block">284 Pastries Sold</span>
            </div>
            <div>
              <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px] block">Daily Net Margin</span>
              <span className="font-bold text-sm text-emerald-600 mt-0.5 block">75.8% (€3,900.00)</span>
            </div>
          </div>

          {/* Chart Canvas */}
          <div className="h-[280px] sm:h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              {chartMetric === 'revenue' ? (
                <AreaChart
                  data={HOURLY_SALES_DATA}
                  margin={{ top: 10, right: 10, left: -15, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563eb" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#2563eb" stopOpacity={0.0} />
                    </linearGradient>
                    <linearGradient id="colorCost" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#64748b" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#64748b" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis
                    dataKey="time"
                    stroke="#94a3b8"
                    fontSize={11}
                    tickLine={false}
                    axisLine={{ stroke: '#e2e8f0' }}
                  />
                  <YAxis
                    stroke="#94a3b8"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(val) => `€${val}`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      border: '1px solid #1e293b',
                      borderRadius: '16px',
                      boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.3)',
                      fontSize: '12px',
                      color: '#ffffff',
                    }}
                    formatter={(value: any, name: any) => [
                      `€${Number(value).toFixed(2)}`,
                      name === 'revenue' ? 'Gross Sales' : 'Raw Cost',
                    ]}
                  />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    name="revenue"
                    stroke="#2563eb"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorRevenue)"
                  />
                  <Area
                    type="monotone"
                    dataKey="cost"
                    name="cost"
                    stroke="#64748b"
                    strokeWidth={2}
                    strokeDasharray="4 4"
                    fillOpacity={1}
                    fill="url(#colorCost)"
                  />
                </AreaChart>
              ) : (
                <BarChart
                  data={HOURLY_SALES_DATA}
                  margin={{ top: 10, right: 10, left: -15, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis
                    dataKey="time"
                    stroke="#94a3b8"
                    fontSize={11}
                    tickLine={false}
                    axisLine={{ stroke: '#e2e8f0' }}
                  />
                  <YAxis
                    stroke="#94a3b8"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      border: '1px solid #1e293b',
                      borderRadius: '16px',
                      fontSize: '12px',
                      color: '#ffffff',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '12px' }} />
                  <Bar
                    dataKey="bakingOutput"
                    name="Pastries Baked"
                    fill="#2563eb"
                    radius={[6, 6, 0, 0]}
                  />
                  <Bar
                    dataKey="orders"
                    name="Completed Orders"
                    fill="#93c5fd"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Performance Chips */}
        <div className="mt-6 pt-5 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-5 gap-2 text-center text-xs">
          {CATEGORY_PERFORMANCE.map((cat) => (
            <div key={cat.category} className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block truncate">
                {cat.name}
              </span>
              <span className="font-mono font-bold text-slate-900 text-xs mt-0.5 block">
                €{cat.revenue.toLocaleString('fr-FR')}
              </span>
              <span className="text-[10px] text-emerald-600 font-bold block">
                {cat.marginPercent}% margin
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Right Column: Seasonal Spotlight & Live System Alerts (4 Cols - rounded-[2.5rem]) */}
      <div className="lg:col-span-4 flex flex-col gap-6">
        
        {/* Seasonal Feature Card */}
        <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100 flex flex-col justify-between group">
          <div>
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 bg-blue-50 text-blue-600 text-xs font-bold rounded-full">
                Seasonal Spotlight
              </span>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Autumn Edition
              </span>
            </div>

            <div className="mt-5 flex gap-4 items-center">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden shrink-0 border border-slate-100 shadow-xs relative group-hover:scale-105 transition-transform duration-300">
                <img
                  src={seasonalPastry.imageUrl}
                  alt={seasonalPastry.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h4 className="font-bold text-base sm:text-lg text-slate-900 leading-snug">
                  {seasonalPastry.name}
                </h4>
                <p className="text-xs text-slate-400 mt-0.5 italic">
                  {seasonalPastry.frenchName}
                </p>
                <div className="flex items-baseline gap-2 mt-2">
                  <span className="font-mono text-lg font-bold text-slate-900">
                    €{seasonalPastry.price.toFixed(2)}
                  </span>
                  <span className="text-xs text-slate-400">
                    (Cost: €{seasonalPastry.cost.toFixed(2)})
                  </span>
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-600 mt-4 line-clamp-2 leading-relaxed">
              {seasonalPastry.flavorNotes}
            </p>

            <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-2 gap-3 text-xs">
              <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Sell-Through Rate</span>
                <span className="font-mono font-bold text-sm text-blue-600">94.2%</span>
              </div>
              <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Daily Batch Sold</span>
                <span className="font-mono font-bold text-sm text-emerald-600">42 / 48 Units</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => onOpenSeasonalModal(seasonalPastry)}
            className="w-full mt-5 py-2.5 px-4 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition active:scale-[0.98] shadow-xs"
          >
            <span>View Recipe & Batch Specs</span>
            <ArrowUpRight className="w-4 h-4 text-blue-400" />
          </button>
        </div>

        {/* Critical Alerts Card matching Sleek Interface template */}
        <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100 flex flex-col justify-between flex-1">
          <div>
            <h3 className="font-bold text-lg text-slate-900 mb-5">
              Critical Alerts & Decks
            </h3>

            <div className="space-y-4">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-2xl bg-rose-50 flex items-center justify-center shrink-0">
                  <div className="w-3 h-3 rounded-full bg-rose-500"></div>
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900">Deck 1 Stone Temp Peak</div>
                  <div className="text-xs text-slate-400">2 minutes ago · 245°C Stabilized</div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-2xl bg-amber-50 flex items-center justify-center shrink-0">
                  <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900">T55 Flour Silo Stock Low</div>
                  <div className="text-xs text-slate-400">15 minutes ago · 45 kg remaining</div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-2xl bg-blue-50 flex items-center justify-center shrink-0">
                  <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900">Levain Mother Fed (pH 3.8)</div>
                  <div className="text-xs text-slate-400">1 hour ago · 100% Hydration Active</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-slate-100">
            <button
              onClick={() => onOpenSeasonalModal(seasonalPastry)}
              className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl font-bold text-xs tracking-wider uppercase transition active:scale-[0.98]"
            >
              VIEW ALL SYSTEM LOGS
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};
