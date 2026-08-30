import React from 'react';
import {
  Wheat,
  Plus,
  FileSpreadsheet,
  Layers,
  Clock,
  Sparkles,
  Search,
  LayoutDashboard,
  Flame,
  ClipboardList,
  UtensilsCrossed,
  SlidersHorizontal,
  Bell,
  CheckCircle2,
} from 'lucide-react';

interface NavbarProps {
  activeTab: 'dashboard' | 'production' | 'orders' | 'catalog' | 'inventory';
  setActiveTab: (tab: 'dashboard' | 'production' | 'orders' | 'catalog' | 'inventory') => void;
  onOpenNewOrder: () => void;
  onOpenExport: () => void;
  onOpenInventory: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenNewOrder,
  onOpenExport,
  onOpenInventory,
  searchQuery,
  setSearchQuery,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200/90 shadow-xs transition-all">
      <div className="max-w-[1536px] mx-auto px-4 sm:px-8 py-3.5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        
        {/* Brand & Store Identity */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            {/* Sleek Nexus Logo with rotating diamond center */}
            <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center shadow-sm shrink-0">
              <div className="w-4 h-4 bg-white rounded-xs rotate-45"></div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg tracking-tight text-slate-900">
                  NEXUS ARTISANAL
                </span>
                <span className="px-2.5 py-0.5 text-[10px] font-bold tracking-wider uppercase bg-slate-100 text-slate-700 rounded-full border border-slate-200">
                  v4.2.1 Pro
                </span>
              </div>
              <p className="text-xs text-slate-500 flex items-center gap-2 font-medium">
                <span>Atelier Le Marais</span>
                <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                <span className="text-emerald-600 font-semibold flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  System Online · Morning Shift
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Global Navigation Tabs */}
        <nav className="flex items-center bg-slate-100/90 p-1 rounded-2xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-600 overflow-x-auto">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`px-3.5 py-2 rounded-xl transition-all flex items-center gap-1.5 shrink-0 ${
              activeTab === 'dashboard'
                ? 'bg-blue-600 text-white shadow-sm font-bold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            Overview
          </button>

          <button
            onClick={() => setActiveTab('production')}
            className={`px-3.5 py-2 rounded-xl transition-all flex items-center gap-1.5 shrink-0 ${
              activeTab === 'production'
                ? 'bg-blue-600 text-white shadow-sm font-bold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
            }`}
          >
            <Clock className="w-4 h-4" />
            Ovens & Queue
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`px-3.5 py-2 rounded-xl transition-all flex items-center gap-1.5 shrink-0 ${
              activeTab === 'orders'
                ? 'bg-blue-600 text-white shadow-sm font-bold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
            }`}
          >
            <ClipboardList className="w-4 h-4" />
            Orders & Ledger
          </button>

          <button
            onClick={() => setActiveTab('catalog')}
            className={`px-3.5 py-2 rounded-xl transition-all flex items-center gap-1.5 shrink-0 ${
              activeTab === 'catalog'
                ? 'bg-blue-600 text-white shadow-sm font-bold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
            }`}
          >
            <UtensilsCrossed className="w-4 h-4" />
            Recipe Catalog
          </button>
        </nav>

        {/* Global Controls & Actions */}
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
          {/* Sleek Search Bar */}
          <div className="relative hidden xl:block w-52 2xl:w-64">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search recipes, orders..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs bg-slate-100 border-none rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition font-medium"
            />
          </div>

          {/* Quick Buttons */}
          <button
            onClick={onOpenInventory}
            title="Raw Ingredients Silo"
            className="px-3 py-2 bg-slate-100 hover:bg-slate-200/80 text-slate-700 text-xs font-bold rounded-xl border border-slate-200 flex items-center gap-1.5 transition active:scale-[0.98]"
          >
            <Layers className="w-3.5 h-3.5 text-slate-600" />
            <span className="hidden sm:inline">Flour & Stock</span>
          </button>

          <button
            onClick={onOpenExport}
            title="Export CSV Financial Ledger"
            className="px-3 py-2 bg-slate-100 hover:bg-slate-200/80 text-slate-700 text-xs font-bold rounded-xl border border-slate-200 flex items-center gap-1.5 transition active:scale-[0.98]"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-blue-600" />
            <span className="hidden sm:inline">Export CSV</span>
          </button>

          <button
            onClick={onOpenNewOrder}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition active:scale-[0.98] shadow-sm tracking-wide"
          >
            <Plus className="w-4 h-4 text-blue-400" />
            <span>New Order</span>
          </button>

          {/* Chef / User Profile Badge */}
          <div className="hidden lg:flex items-center gap-2.5 pl-2 border-l border-slate-200">
            <div className="w-8 h-8 bg-slate-200 rounded-full border-2 border-white shadow-xs flex items-center justify-center font-bold text-slate-700 text-xs">
              JD
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold text-slate-900 leading-tight">Jane Doe</span>
              <span className="text-[9px] uppercase text-slate-400 font-bold tracking-wider">Chef de Pâtisserie</span>
            </div>
          </div>

        </div>

      </div>
    </header>
  );
};
