import React, { useState } from 'react';
import {
  Flame,
  Clock,
  Thermometer,
  Layers,
  CheckCircle2,
  Play,
  ArrowRight,
  Plus,
  Timer,
  AlertCircle,
} from 'lucide-react';
import { BakingBatch, PastryItem } from '../types';

interface ProductionDeckProps {
  batches: BakingBatch[];
  pastries: PastryItem[];
  onUpdateBatchStatus: (batchId: string, newStatus: BakingBatch['status']) => void;
  onAddBatch: (batch: Omit<BakingBatch, 'id'>) => void;
}

export const ProductionDeck: React.FC<ProductionDeckProps> = ({
  batches,
  pastries,
  onUpdateBatchStatus,
  onAddBatch,
}) => {
  const [showNewBatchModal, setShowNewBatchModal] = useState(false);
  const [selectedPastryId, setSelectedPastryId] = useState(pastries[0]?.id || '');
  const [trayCount, setTrayCount] = useState(3);
  const [targetDeck, setTargetDeck] = useState('Deck 1 (Top Stone)');

  const selectedPastry = pastries.find((p) => p.id === selectedPastryId);

  const handleCreateBatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPastry) return;

    const piecesPerTray = Math.round(selectedPastry.batchSize / 3) || 12;
    const totalPieces = piecesPerTray * trayCount;

    const now = new Date();
    const startTimeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const readyDate = new Date(now.getTime() + selectedPastry.bakeMinutes * 60000);
    const readyTimeStr = `${String(readyDate.getHours()).padStart(2, '0')}:${String(readyDate.getMinutes()).padStart(2, '0')}`;

    onAddBatch({
      batchCode: `BATCH-${selectedPastry.category.substring(0, 2).toUpperCase()}-${Math.floor(10 + Math.random() * 90)}`,
      pastryId: selectedPastry.id,
      pastryName: selectedPastry.name,
      category: selectedPastry.category,
      trayCount,
      totalPieces,
      status: targetDeck.includes('Proofing') ? 'Proofing' : 'In Oven',
      ovenDeck: targetDeck,
      temperature: targetDeck.includes('Proofing') ? 26 : selectedPastry.ovenTemp,
      startTime: startTimeStr,
      targetReadyTime: readyTimeStr,
      progressPercent: 10,
    });

    setShowNewBatchModal(false);
  };

  const getStatusBadge = (status: BakingBatch['status']) => {
    switch (status) {
      case 'Proofing':
        return (
          <span className="px-2.5 py-1 text-xs font-bold rounded-full bg-slate-100 text-slate-700 border border-slate-200">
            Proofing Chamber
          </span>
        );
      case 'In Oven':
        return (
          <span className="px-2.5 py-1 text-xs font-bold rounded-full bg-blue-50 text-blue-700 border border-blue-200 flex items-center gap-1">
            <Flame className="w-3 h-3 text-blue-600 animate-pulse" />
            Baking in Deck
          </span>
        );
      case 'Glazing':
        return (
          <span className="px-2.5 py-1 text-xs font-bold rounded-full bg-purple-50 text-purple-700 border border-purple-200">
            Glaze & Cool
          </span>
        );
      case 'Ready for Pickup':
        return (
          <span className="px-2.5 py-1 text-xs font-bold rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
            Ready for Counter
          </span>
        );
      default:
        return (
          <span className="px-2.5 py-1 text-xs font-bold rounded-full bg-slate-100 text-slate-700">
            {status}
          </span>
        );
    }
  };

  return (
    <div className="bg-white rounded-[2.5rem] p-6 sm:p-8 shadow-sm border border-slate-100">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
              Deck Oven & Proofing Queue
            </h2>
            <span className="px-3 py-0.5 text-xs font-bold rounded-full bg-blue-50 text-blue-600">
              Deck A-D Active
            </span>
          </div>
          <p className="text-sm text-slate-400 mt-1">
            Live stone deck temperature monitoring, proofing chamber humidity, and timed batch rotation.
          </p>
        </div>

        <button
          onClick={() => setShowNewBatchModal(true)}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold rounded-xl flex items-center gap-2 transition active:scale-[0.98] shadow-xs self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Launch New Baking Batch</span>
        </button>
      </div>

      {/* Live Ovens Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mt-6">
        {batches.map((batch) => {
          const isProofing = batch.status === 'Proofing';
          const isInOven = batch.status === 'In Oven';
          const isGlazing = batch.status === 'Glazing';

          return (
            <div
              key={batch.id}
              className={`rounded-[2rem] p-5 border transition-all duration-300 flex flex-col justify-between ${
                isInOven
                  ? 'bg-slate-900 text-white border-slate-800 shadow-md ring-1 ring-blue-500/20'
                  : isProofing
                  ? 'bg-slate-50 text-slate-900 border-slate-100'
                  : 'bg-white text-slate-900 border-slate-100 shadow-sm'
              }`}
            >
              <div>
                {/* Batch Top Metadata */}
                <div className="flex items-center justify-between gap-2">
                  <span className={`font-mono text-xs font-bold tracking-wider uppercase ${
                    isInOven ? 'text-slate-400' : 'text-slate-500'
                  }`}>
                    {batch.batchCode}
                  </span>
                  {getStatusBadge(batch.status)}
                </div>

                {/* Batch Pastry Name */}
                <h3 className={`text-base font-bold mt-3 leading-snug ${
                  isInOven ? 'text-white' : 'text-slate-900'
                }`}>
                  {batch.pastryName}
                </h3>

                {/* Oven & Deck Info */}
                <div className={`mt-3 space-y-1.5 text-xs ${
                  isInOven ? 'text-slate-300' : 'text-slate-600'
                }`}>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1 text-slate-400">
                      <Layers className="w-3.5 h-3.5 text-blue-500" />
                      Location:
                    </span>
                    <span className="font-bold">{batch.ovenDeck}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1 text-slate-400">
                      <Thermometer className="w-3.5 h-3.5 text-blue-500" />
                      Target Temp:
                    </span>
                    <span className="font-mono font-bold text-blue-400">
                      {batch.temperature}°C {isProofing && '(82% rH)'}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1 text-slate-400">
                      <Clock className="w-3.5 h-3.5 text-blue-500" />
                      Ready Target:
                    </span>
                    <span className="font-mono font-semibold">
                      {batch.targetReadyTime}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Volume:</span>
                    <span className="font-medium">
                      {batch.trayCount} Trays ({batch.totalPieces} pcs)
                    </span>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="mt-4">
                  <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1 font-medium">
                    <span>Bake Progress</span>
                    <span className="font-mono font-bold text-blue-500">
                      {batch.progressPercent}%
                    </span>
                  </div>
                  <div className={`w-full h-2 rounded-full overflow-hidden ${
                    isInOven ? 'bg-slate-800' : 'bg-slate-100'
                  }`}>
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isInOven
                          ? 'bg-blue-500'
                          : isProofing
                          ? 'bg-blue-600'
                          : 'bg-emerald-500'
                      }`}
                      style={{ width: `${batch.progressPercent}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Action Buttons to cycle batch */}
              <div className="mt-5 pt-3 border-t border-slate-100/30 flex items-center justify-between gap-2">
                {isProofing && (
                  <button
                    onClick={() => onUpdateBatchStatus(batch.id, 'In Oven')}
                    className="w-full py-2 px-3 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition active:scale-[0.98] shadow-xs"
                  >
                    <Flame className="w-3.5 h-3.5" />
                    <span>Load into Deck Oven</span>
                  </button>
                )}

                {isInOven && (
                  <button
                    onClick={() => onUpdateBatchStatus(batch.id, 'Glazing')}
                    className="w-full py-2 px-3 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition active:scale-[0.98]"
                  >
                    <Timer className="w-3.5 h-3.5 text-blue-400" />
                    <span>Pull to Glaze & Cool</span>
                  </button>
                )}

                {isGlazing && (
                  <button
                    onClick={() => onUpdateBatchStatus(batch.id, 'Ready for Pickup')}
                    className="w-full py-2 px-3 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition active:scale-[0.98]"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Send to Boutique Display</span>
                  </button>
                )}

                {batch.status === 'Ready for Pickup' && (
                  <div className="w-full py-2 text-center text-xs font-bold text-emerald-700 bg-emerald-50 rounded-xl border border-emerald-200">
                    Boutique Stock Replenished
                  </div>
                )}
              </div>

            </div>
          );
        })}
      </div>

      {/* Add New Batch Modal */}
      {showNewBatchModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-[2rem] p-6 sm:p-8 max-w-md w-full shadow-2xl border border-slate-100 relative animate-in fade-in zoom-in-95">
            <h3 className="text-xl font-bold text-slate-900 mb-1">
              Launch Baking Batch
            </h3>
            <p className="text-xs text-slate-400 mb-5">
              Select the pastry recipe and assign to a specific deck oven or proofing chamber.
            </p>

            <form onSubmit={handleCreateBatch} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                  Pastry Recipe
                </label>
                <select
                  value={selectedPastryId}
                  onChange={(e) => setSelectedPastryId(e.target.value)}
                  className="w-full p-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:ring-2 focus:ring-blue-500 outline-none font-medium"
                >
                  {pastries.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.frenchName}) · {p.ovenTemp}°C / {p.bakeMinutes}m
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                  Baking Target Deck / Chamber
                </label>
                <select
                  value={targetDeck}
                  onChange={(e) => setTargetDeck(e.target.value)}
                  className="w-full p-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:ring-2 focus:ring-blue-500 outline-none font-medium"
                >
                  <option value="Deck 1 (Top Stone)">Deck 1 (Top Stone Oven - 190°C to 245°C)</option>
                  <option value="Deck 2 (Steam Injection)">Deck 2 (Steam Injection Deck - Sourdough & Baguettes)</option>
                  <option value="Deck 3 (Gentle Radiant)">Deck 3 (Gentle Radiant - Tartlets & Entremets)</option>
                  <option value="Proofing Chamber #1 (28°C / 80% rH)">Proofing Chamber #1 (Viennoiserie Proofing)</option>
                  <option value="Proofing Chamber #2 (26°C / 82% rH)">Proofing Chamber #2 (Sourdough Levain Retarder)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                  Number of Trays
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min="1"
                    max="6"
                    value={trayCount}
                    onChange={(e) => setTrayCount(Number(e.target.value))}
                    className="w-full accent-blue-600"
                  />
                  <span className="font-mono text-sm font-bold text-blue-600 w-16 text-right">
                    {trayCount} trays
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1">
                  Yield: approximately ~{trayCount * 12} freshly baked units.
                </p>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowNewBatchModal(false)}
                  className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition active:scale-[0.98] shadow-xs"
                >
                  Start Batch
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
