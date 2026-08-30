import React, { useState } from 'react';
import {
  Flame,
  Sparkles,
  Layers,
  Thermometer,
  Clock,
  Plus,
  Eye,
  Percent,
} from 'lucide-react';
import { PastryItem, PastryCategory } from '../types';

interface ArtisanalCatalogProps {
  pastries: PastryItem[];
  onSelectPastry: (pastry: PastryItem) => void;
  onQuickBake: (pastry: PastryItem) => void;
  searchQuery: string;
}

export const ArtisanalCatalog: React.FC<ArtisanalCatalogProps> = ({
  pastries,
  onSelectPastry,
  onQuickBake,
  searchQuery,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<PastryCategory>('all');

  const filteredPastries = pastries.filter((p) => {
    const matchesCategory =
      selectedCategory === 'all' || p.category === selectedCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.frenchName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.flavorNotes.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-white rounded-[2.5rem] p-6 sm:p-8 shadow-sm border border-slate-100">
      
      {/* Header & Category Tabs */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
              Artisanal Pastry & Bread Catalog
            </h2>
            <span className="px-3 py-0.5 text-xs font-bold rounded-full bg-blue-50 text-blue-600">
              {pastries.length} Recipes
            </span>
          </div>
          <p className="text-sm text-slate-400 mt-1">
            Standardized recipes, ingredient costs, stone-deck baking parameters, and gross margin profiles.
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-bold flex-wrap">
          {[
            { id: 'all', label: 'All Pastries' },
            { id: 'viennoiserie', label: 'Viennoiserie' },
            { id: 'bread', label: 'Sourdough & Breads' },
            { id: 'tarte', label: 'Tartlets' },
            { id: 'entremet', label: 'Entremets' },
            { id: 'beverage', label: 'Coffee Bar' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedCategory(tab.id as PastryCategory)}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                selectedCategory === tab.id
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Pastries */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-6">
        {filteredPastries.map((pastry) => {
          const marginPercent = Math.round(((pastry.price - pastry.cost) / pastry.price) * 100);
          const isLowStock = pastry.stockRemaining <= 10 && pastry.category !== 'beverage';

          return (
            <div
              key={pastry.id}
              className="bg-white rounded-[2rem] border border-slate-100 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Image Header with seasonal chip */}
                <div className="relative h-44 w-full overflow-hidden bg-slate-100">
                  <img
                    src={pastry.imageUrl}
                    alt={pastry.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none" />

                  {pastry.isSeasonal && (
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-purple-500 text-white shadow-xs">
                      <Sparkles className="w-3 h-3" />
                      Seasonal
                    </span>
                  )}

                  {/* Stock remaining pill */}
                  <span
                    className={`absolute top-3 right-3 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold shadow-xs ${
                      isLowStock
                        ? 'bg-amber-500 text-white'
                        : 'bg-slate-900/80 text-white backdrop-blur-xs'
                    }`}
                  >
                    {pastry.category === 'beverage' ? 'On Tap' : `${pastry.stockRemaining} in display`}
                  </span>

                  {/* French title on bottom edge of image */}
                  <div className="absolute bottom-2.5 left-3.5 right-3.5 text-white">
                    <span className="text-[11px] font-medium tracking-wide opacity-90 truncate block">
                      {pastry.frenchName}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-base font-bold text-slate-900 leading-snug">
                      {pastry.name}
                    </h3>
                  </div>

                  <p className="text-xs text-slate-500 mt-1.5 line-clamp-2 leading-relaxed font-medium">
                    {pastry.flavorNotes}
                  </p>

                  {/* Pricing & Margin Bar */}
                  <div className="mt-3.5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 block">Retail Price</span>
                      <span className="font-mono text-base font-bold text-slate-900">
                        €{pastry.price.toFixed(2)}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] uppercase font-bold text-slate-400 block">Unit Margin</span>
                      <span className="font-mono text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-lg">
                        +{marginPercent}% (€{(pastry.price - pastry.cost).toFixed(2)})
                      </span>
                    </div>
                  </div>

                  {/* Baking Specs */}
                  <div className="mt-3 p-2.5 bg-slate-50 rounded-xl text-[11px] text-slate-600 space-y-1 border border-slate-100">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1 text-slate-400">
                        <Thermometer className="w-3 h-3 text-blue-500" />
                        Oven Temp:
                      </span>
                      <span className="font-mono font-bold text-slate-900">
                        {pastry.ovenTemp}°C · {pastry.bakeMinutes} min
                      </span>
                    </div>
                    {pastry.hydration && (
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">Hydration:</span>
                        <span className="font-mono font-bold text-blue-600">
                          {pastry.hydration}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Bar */}
              <div className="p-5 pt-0 flex items-center gap-2">
                <button
                  onClick={() => onSelectPastry(pastry)}
                  className="flex-1 py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Recipe Specs</span>
                </button>

                {pastry.category !== 'beverage' && (
                  <button
                    onClick={() => onQuickBake(pastry)}
                    title="Queue a new bake batch for this item"
                    className="py-2 px-3.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition active:scale-[0.98] shadow-xs"
                  >
                    <Flame className="w-3.5 h-3.5" />
                    <span>Bake</span>
                  </button>
                )}
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
