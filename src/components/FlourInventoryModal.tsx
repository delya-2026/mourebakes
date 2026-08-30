import React, { useState } from 'react';
import {
  X,
  Wheat,
  Plus,
  RefreshCw,
  CheckCircle,
  AlertTriangle,
  Package,
  Layers,
} from 'lucide-react';
import { IngredientStock } from '../types';
import { INGREDIENT_STOCKS } from '../data/mockData';

interface FlourInventoryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FlourInventoryModal: React.FC<FlourInventoryModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [stocks, setStocks] = useState<IngredientStock[]>(INGREDIENT_STOCKS);
  const [reorderedId, setReorderedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleReorder = (id: string, name: string) => {
    setReorderedId(id);
    setTimeout(() => {
      setStocks((prev) =>
        prev.map((item) =>
          item.id === id
            ? { ...item, currentStock: item.currentStock + 50, status: 'optimal' }
            : item
        )
      );
      setReorderedId(null);
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-[2.5rem] max-w-2xl w-full shadow-2xl border border-slate-100 my-8 overflow-hidden animate-in fade-in zoom-in-95">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 sm:p-8 bg-slate-50 border-b border-slate-100">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-xs">
              <Wheat className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Raw Ingredients & Flour Silo Stock
              </h2>
              <p className="text-xs text-slate-400">
                French Label Rouge flours, AOP tourage butters, Valrhona couverture & Levain cultures.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-900 hover:bg-slate-200/50 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content List */}
        <div className="p-6 sm:p-8 space-y-4">
          <div className="divide-y divide-slate-100">
            {stocks.map((item) => {
              const isLow = item.currentStock <= item.minThreshold;
              const isProcessing = reorderedId === item.id;

              return (
                <div key={item.id} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-sm text-slate-900">
                        {item.name}
                      </h4>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200">
                        {item.category}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5 font-medium">
                      Provenance: {item.origin} · Unit Cost: €{item.costPerUnit}/{item.unit}
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <span className="font-mono text-sm font-bold text-slate-900 block tabular-nums">
                        {item.currentStock} {item.unit}
                      </span>
                      <span className="text-[11px] text-slate-400 font-medium">
                        Min: {item.minThreshold} {item.unit}
                      </span>
                    </div>

                    <button
                      onClick={() => handleReorder(item.id, item.name)}
                      disabled={isProcessing}
                      className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl flex items-center gap-1.5 transition shrink-0 active:scale-[0.98]"
                    >
                      {isProcessing ? (
                        <RefreshCw className="w-3.5 h-3.5 animate-spin text-blue-600" />
                      ) : (
                        <Plus className="w-3.5 h-3.5 text-blue-600" />
                      )}
                      <span>{isProcessing ? 'Dispatched...' : 'Replenish'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sourdough Starter Health Note */}
          <div className="mt-4 p-4 bg-slate-50 rounded-2xl border border-slate-200 flex items-start gap-3 text-xs">
            <Layers className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-slate-900 block">
                Automatic Flour Delivery Cycle:
              </span>
              <p className="text-slate-500 mt-0.5 font-medium">
                Moulins Viron delivers 500kg organic T55/T65 bags every Tuesday & Friday morning before 05:00 AM.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition active:scale-[0.98] shadow-xs"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
};
