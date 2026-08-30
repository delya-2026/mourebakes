import React from 'react';
import {
  TrendingUp,
  Flame,
  PieChart,
  ShoppingBag,
  ArrowUpRight,
  Sparkles,
  ChevronRight,
} from 'lucide-react';
import { Order, BakingBatch } from '../types';

interface MetricCardsProps {
  orders: Order[];
  batches: BakingBatch[];
  onOpenSeasonalSpotlight: () => void;
  onNavigateToProduction: () => void;
}

export const MetricCards: React.FC<MetricCardsProps> = ({
  orders,
  batches,
  onOpenSeasonalSpotlight,
  onNavigateToProduction,
}) => {
  // Compute metrics from actual orders
  const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const targetRevenue = 5200;
  const targetProgress = Math.min(100, Math.round((totalRevenue / targetRevenue) * 100));

  const activeInOven = batches.filter((b) => b.status === 'In Oven').length;
  const activeProofing = batches.filter((b) => b.status === 'Proofing').length;
  const totalBatchesPlanned = 14;
  const batchesBakedSoFar = 10;

  const grossMarginPercent = 75.8;
  const foodCostRatio = 24.2;

  const pendingPickup = orders.filter((o) => o.status === 'Ready for Pickup').length;
  const totalOrderCount = orders.length + 38; // cumulative day count

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      
      {/* Metric 1: Daily Revenue */}
      <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 relative overflow-hidden group hover:shadow-md transition-all duration-300">
        <div className="flex items-start justify-between">
          <div className="text-slate-400 text-xs font-bold uppercase tracking-widest">
            Gross Revenue
          </div>
          <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
            <TrendingUp className="w-4 h-4" />
          </div>
        </div>

        <div className="mt-3">
          <div className="text-3xl font-bold text-slate-900 tabular-nums">
            €{totalRevenue.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>

          <div className="mt-2 text-emerald-500 text-xs font-bold flex items-center gap-1">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>+12.5% vs yesterday (€4,745)</span>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Goal: €{targetRevenue.toLocaleString()}</span>
            <span className="font-bold text-slate-900">{targetProgress}%</span>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full mt-1.5 overflow-hidden">
            <div
              className="bg-blue-600 h-full rounded-full transition-all duration-500"
              style={{ width: `${targetProgress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Metric 2: Deck Ovens & Production */}
      <div 
        onClick={onNavigateToProduction}
        className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 relative overflow-hidden cursor-pointer group hover:shadow-md transition-all duration-300"
      >
        <div className="flex items-start justify-between">
          <div className="text-slate-400 text-xs font-bold uppercase tracking-widest">
            Oven & Batch Queue
          </div>
          <div className="w-8 h-8 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
            <Flame className="w-4 h-4" />
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-slate-900 tabular-nums">
              {activeInOven + activeProofing}
            </span>
            <span className="text-xs font-bold text-slate-400">Batches Active</span>
          </div>

          <div className="mt-2 text-blue-600 text-xs font-bold flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
            <span>{activeInOven} in stone decks · {activeProofing} proofing</span>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Shift Output: {batchesBakedSoFar}/{totalBatchesPlanned}</span>
            <span className="text-blue-600 font-bold flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
              Deck Controls <ChevronRight className="w-3 h-3" />
            </span>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full mt-1.5 overflow-hidden">
            <div
              className="bg-blue-600 h-full rounded-full transition-all duration-500"
              style={{ width: `${(batchesBakedSoFar / totalBatchesPlanned) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Metric 3: Gross Profit & Food Cost Index */}
      <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 relative overflow-hidden group hover:shadow-md transition-all duration-300">
        <div className="flex items-start justify-between">
          <div className="text-slate-400 text-xs font-bold uppercase tracking-widest">
            Gross Margin
          </div>
          <div className="w-8 h-8 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600">
            <PieChart className="w-4 h-4" />
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-slate-900 tabular-nums">
              {grossMarginPercent}%
            </span>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              Optimal
            </span>
          </div>

          <div className="mt-2 text-slate-500 text-xs font-bold">
            Raw Ingredient Cost: <span className="text-slate-900">{foodCostRatio}%</span>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Valrhona & Isigny Index</span>
            <span className="text-emerald-500 font-bold">+1.8% vs target</span>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full mt-1.5 overflow-hidden flex">
            <div className="bg-blue-600 h-full" style={{ width: `${grossMarginPercent}%` }} />
            <div className="bg-slate-300 h-full" style={{ width: `${foodCostRatio}%` }} />
          </div>
        </div>
      </div>

      {/* Metric 4: Orders & Pickups */}
      <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 relative overflow-hidden group hover:shadow-md transition-all duration-300">
        <div className="flex items-start justify-between">
          <div className="text-slate-400 text-xs font-bold uppercase tracking-widest">
            Fulfillment Rate
          </div>
          <div className="w-8 h-8 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
            <ShoppingBag className="w-4 h-4" />
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-slate-900 tabular-nums">
              {totalOrderCount}
            </span>
            <span className="text-xs font-bold text-slate-400">Total Tickets</span>
          </div>

          <div className="mt-2 text-emerald-500 text-xs font-bold">
            {pendingPickup} Ready at Counter · 100% on-time
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Average Ticket: €{(totalRevenue / (orders.length || 1)).toFixed(1)}</span>
            <span className="font-bold text-slate-900">98.4%</span>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full mt-1.5 overflow-hidden">
            <div className="bg-blue-600 h-full rounded-full" style={{ width: '98.4%' }} />
          </div>
        </div>
      </div>

    </div>
  );
};
