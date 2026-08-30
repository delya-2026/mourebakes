import React from 'react';
import {
  X,
  Thermometer,
  Clock,
  Layers,
  Percent,
  Sparkles,
  AlertTriangle,
  Flame,
  Check,
} from 'lucide-react';
import { PastryItem } from '../types';

interface PastryDetailModalProps {
  pastry: PastryItem | null;
  isOpen: boolean;
  onClose: () => void;
  onQuickBake: (pastry: PastryItem) => void;
}

export const PastryDetailModal: React.FC<PastryDetailModalProps> = ({
  pastry,
  isOpen,
  onClose,
  onQuickBake,
}) => {
  if (!isOpen || !pastry) return null;

  const profit = pastry.price - pastry.cost;
  const marginPercent = Math.round((profit / pastry.price) * 100);

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-[2.5rem] max-w-xl w-full shadow-2xl border border-slate-100 my-8 overflow-hidden animate-in fade-in zoom-in-95">
        
        {/* Header Hero Image */}
        <div className="relative h-56 sm:h-64 w-full bg-slate-100">
          <img
            src={pastry.imageUrl}
            alt={pastry.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent" />
          
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-slate-900/60 hover:bg-slate-900/90 text-white transition shadow-sm backdrop-blur-xs"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="absolute bottom-5 left-6 right-6 text-white">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-blue-500 text-white">
                {pastry.category}
              </span>
              {pastry.isSeasonal && (
                <span className="px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-purple-500 text-white">
                  Seasonal Selection
                </span>
              )}
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              {pastry.name}
            </h2>
            <p className="text-xs text-blue-200 font-medium opacity-90">
              {pastry.frenchName}
            </p>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-5 text-xs text-slate-600">
          
          {/* Flavor profile description */}
          <div>
            <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px] mb-1.5">
              Artisanal Flavor Profile & Texture
            </h4>
            <p className="leading-relaxed text-sm text-slate-600 font-medium">
              {pastry.flavorNotes}
            </p>
          </div>

          {/* Financial Breakdown & Margin Box */}
          <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200">
            <h4 className="font-bold text-sm text-slate-900 mb-3">
              Unit Economics & Food Cost Margin
            </h4>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-xs">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Retail Price</span>
                <span className="font-mono text-base font-bold text-slate-900">
                  €{pastry.price.toFixed(2)}
                </span>
              </div>
              <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-xs">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Raw Cost</span>
                <span className="font-mono text-base font-bold text-slate-500">
                  €{pastry.cost.toFixed(2)}
                </span>
              </div>
              <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-xs">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Gross Margin</span>
                <span className="font-mono text-base font-bold text-emerald-600">
                  {marginPercent}% (+€{profit.toFixed(2)})
                </span>
              </div>
            </div>
          </div>

          {/* Technical Baking Parameters */}
          <div>
            <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px] mb-2">
              Bake Parameters & Oven Protocol
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-slate-400 flex items-center gap-1 font-medium">
                  <Thermometer className="w-3.5 h-3.5 text-blue-500" />
                  Oven Deck Temp
                </span>
                <span className="font-mono font-bold text-slate-900 text-sm mt-0.5 block">
                  {pastry.ovenTemp}°C
                </span>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-slate-400 flex items-center gap-1 font-medium">
                  <Clock className="w-3.5 h-3.5 text-blue-500" />
                  Bake Duration
                </span>
                <span className="font-mono font-bold text-slate-900 text-sm mt-0.5 block">
                  {pastry.bakeMinutes} minutes
                </span>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 col-span-2 sm:col-span-1">
                <span className="text-slate-400 flex items-center gap-1 font-medium">
                  <Layers className="w-3.5 h-3.5 text-blue-500" />
                  Standard Batch
                </span>
                <span className="font-mono font-bold text-slate-900 text-sm mt-0.5 block">
                  {pastry.batchSize} units / run
                </span>
              </div>
            </div>
          </div>

          {/* Allergens */}
          <div>
            <span className="font-bold text-slate-900 uppercase tracking-wider text-[11px] block mb-1.5">
              Declared Allergens:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {pastry.allergens.map((allergen) => (
                <span
                  key={allergen}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-bold border border-slate-200"
                >
                  {allergen}
                </span>
              ))}
            </div>
          </div>

          {/* Footer Actions */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl transition"
            >
              Close Card
            </button>

            {pastry.category !== 'beverage' && (
              <button
                onClick={() => {
                  onQuickBake(pastry);
                  onClose();
                }}
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition active:scale-[0.98] shadow-xs"
              >
                <Flame className="w-4 h-4" />
                <span>Launch Bake Batch</span>
              </button>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};
