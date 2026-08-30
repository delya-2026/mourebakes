import React, { useState } from 'react';
import {
  INITIAL_PASTRIES,
  INITIAL_BATCHES,
  INITIAL_ORDERS,
} from './data/mockData';
import { PastryItem, BakingBatch, Order, OrderStatus } from './types';
import { Navbar } from './components/Navbar';
import { MetricCards } from './components/MetricCards';
import { SalesAnalytics } from './components/SalesAnalytics';
import { ProductionDeck } from './components/ProductionDeck';
import { OrderTable } from './components/OrderTable';
import { ArtisanalCatalog } from './components/ArtisanalCatalog';
import { NewOrderModal } from './components/NewOrderModal';
import { PastryDetailModal } from './components/PastryDetailModal';
import { FlourInventoryModal } from './components/FlourInventoryModal';
import { ExportLedgerModal } from './components/ExportLedgerModal';
import { OrderDetailModal } from './components/OrderDetailModal';
import {
  Sparkles,
  Wheat,
  Clock,
  CheckCircle2,
  Layers,
  ShoppingBag,
} from 'lucide-react';

export default function App() {
  // State
  const [activeTab, setActiveTab] = useState<'dashboard' | 'production' | 'orders' | 'catalog' | 'inventory'>('dashboard');
  const [pastries, setPastries] = useState<PastryItem[]>(INITIAL_PASTRIES);
  const [batches, setBatches] = useState<BakingBatch[]>(INITIAL_BATCHES);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [searchQuery, setSearchQuery] = useState('');

  // Modals
  const [isNewOrderOpen, setIsNewOrderOpen] = useState(false);
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [isInventoryOpen, setIsInventoryOpen] = useState(false);
  const [selectedPastry, setSelectedPastry] = useState<PastryItem | null>(null);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // Toast notifications
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 3500);
  };

  // Handlers
  const handleAddOrder = (newOrder: Order) => {
    setOrders((prev) => [newOrder, ...prev]);

    // Automatically decrement stock in boutique for purchased pastries
    setPastries((prev) =>
      prev.map((p) => {
        const matchingItem = newOrder.items.find((i) => i.pastryId === p.id);
        if (matchingItem && p.category !== 'beverage') {
          return {
            ...p,
            stockRemaining: Math.max(0, p.stockRemaining - matchingItem.quantity),
          };
        }
        return p;
      })
    );

    triggerToast(`Order ${newOrder.orderNumber} successfully registered (€${newOrder.totalAmount.toFixed(2)})`);
  };

  const handleUpdateOrderStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
    if (selectedOrder && selectedOrder.id === orderId) {
      setSelectedOrder((curr) => (curr ? { ...curr, status: newStatus } : null));
    }
    triggerToast(`Order status transitioned to "${newStatus}"`);
  };

  const handleTogglePaymentStatus = (orderId: string) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id === orderId) {
          const nextPayment = o.paymentStatus === 'Paid' ? 'Pending' : 'Paid';
          return { ...o, paymentStatus: nextPayment };
        }
        return o;
      })
    );
  };

  const handleUpdateBatchStatus = (batchId: string, newStatus: BakingBatch['status']) => {
    setBatches((prev) =>
      prev.map((b) => {
        if (b.id === batchId) {
          const progress =
            newStatus === 'In Oven'
              ? 50
              : newStatus === 'Glazing'
              ? 85
              : newStatus === 'Ready for Pickup'
              ? 100
              : b.progressPercent;
          return { ...b, status: newStatus, progressPercent: progress };
        }
        return b;
      })
    );

    // If batch reached boutique display, replenish stock
    if (newStatus === 'Ready for Pickup') {
      const batch = batches.find((b) => b.id === batchId);
      if (batch) {
        setPastries((prev) =>
          prev.map((p) =>
            p.id === batch.pastryId
              ? { ...p, stockRemaining: p.stockRemaining + batch.totalPieces }
              : p
          )
        );
      }
    }

    triggerToast(`Batch status updated: ${newStatus}`);
  };

  const handleAddBatch = (newBatchData: Omit<BakingBatch, 'id'>) => {
    const newBatch: BakingBatch = {
      ...newBatchData,
      id: `b-${Date.now()}`,
    };
    setBatches((prev) => [newBatch, ...prev]);
    triggerToast(`Baking batch ${newBatch.batchCode} queued in ${newBatch.ovenDeck}`);
  };

  const handleQuickBake = (pastry: PastryItem) => {
    const now = new Date();
    const startTimeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const readyDate = new Date(now.getTime() + pastry.bakeMinutes * 60000);
    const readyTimeStr = `${String(readyDate.getHours()).padStart(2, '0')}:${String(readyDate.getMinutes()).padStart(2, '0')}`;

    const newBatch: BakingBatch = {
      id: `b-${Date.now()}`,
      batchCode: `BATCH-${pastry.category.substring(0, 2).toUpperCase()}-${Math.floor(10 + Math.random() * 90)}`,
      pastryId: pastry.id,
      pastryName: pastry.name,
      category: pastry.category,
      trayCount: 3,
      totalPieces: pastry.batchSize,
      status: 'In Oven',
      ovenDeck: 'Deck 1 (Top Stone)',
      temperature: pastry.ovenTemp,
      startTime: startTimeStr,
      targetReadyTime: readyTimeStr,
      progressPercent: 15,
    };

    setBatches((prev) => [newBatch, ...prev]);
    triggerToast(`Fresh batch of ${pastry.name} loaded into Deck 1!`);
    setActiveTab('production');
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col font-sans selection:bg-blue-100 selection:text-blue-900">
      
      {/* Top Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenNewOrder={() => setIsNewOrderOpen(true)}
        onOpenExport={() => setIsExportOpen(true)}
        onOpenInventory={() => setIsInventoryOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
        
        {/* View Router */}
        {activeTab === 'dashboard' && (
          <>
            {/* KPI Metrics */}
            <MetricCards
              orders={orders}
              batches={batches}
              onOpenSeasonalSpotlight={() => setSelectedPastry(pastries[3])}
              onNavigateToProduction={() => setActiveTab('production')}
            />

            {/* Financial Velocity & Flavor of Month */}
            <SalesAnalytics
              pastries={pastries}
              onOpenSeasonalModal={(p) => setSelectedPastry(p)}
            />

            {/* Live Oven Decks Preview */}
            <ProductionDeck
              batches={batches}
              pastries={pastries}
              onUpdateBatchStatus={handleUpdateBatchStatus}
              onAddBatch={handleAddBatch}
            />

            {/* Orders Data Table */}
            <OrderTable
              orders={orders}
              onUpdateOrderStatus={handleUpdateOrderStatus}
              onTogglePaymentStatus={handleTogglePaymentStatus}
              onSelectOrder={(ord) => setSelectedOrder(ord)}
            />

            {/* Pastry Catalog Grid */}
            <ArtisanalCatalog
              pastries={pastries}
              onSelectPastry={(p) => setSelectedPastry(p)}
              onQuickBake={handleQuickBake}
              searchQuery={searchQuery}
            />
          </>
        )}

        {activeTab === 'production' && (
          <div className="space-y-6">
            <ProductionDeck
              batches={batches}
              pastries={pastries}
              onUpdateBatchStatus={handleUpdateBatchStatus}
              onAddBatch={handleAddBatch}
            />
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="space-y-6">
            <OrderTable
              orders={orders}
              onUpdateOrderStatus={handleUpdateOrderStatus}
              onTogglePaymentStatus={handleTogglePaymentStatus}
              onSelectOrder={(ord) => setSelectedOrder(ord)}
            />
          </div>
        )}

        {activeTab === 'catalog' && (
          <div className="space-y-6">
            <ArtisanalCatalog
              pastries={pastries}
              onSelectPastry={(p) => setSelectedPastry(p)}
              onQuickBake={handleQuickBake}
              searchQuery={searchQuery}
            />
          </div>
        )}

        {activeTab === 'inventory' && (
          <div className="space-y-6">
            <div className="bg-white rounded-[2.5rem] p-8 sm:p-10 shadow-sm border border-slate-100">
              <h2 className="text-2xl font-bold text-slate-900 mb-2">
                Raw Ingredients Silo Management
              </h2>
              <p className="text-sm text-slate-400 mb-6 font-medium">
                Click below to manage flour stocks, sourdough starter hydration, and butter supplies.
              </p>
              <button
                onClick={() => setIsInventoryOpen(true)}
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-xs transition active:scale-[0.98] shadow-xs"
              >
                Open Stock Monitor
              </button>
            </div>
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 px-4 sm:px-8 mt-12 text-xs text-slate-400">
        <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Wheat className="w-4 h-4 text-blue-600" />
            <span className="font-bold text-slate-900">Artisanal Commerce</span>
            <span>· Patisserie Professional System</span>
          </div>
          <p className="font-medium text-slate-500">
            Maison Du Pain & Pâtisserie Fine · 12 Rue des Rosiers, Paris IV
          </p>
          <div className="flex items-center gap-3">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500"></span>
            <span className="text-slate-700 font-bold">Oven Decks 1-4 Online (230V / 380V)</span>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <NewOrderModal
        pastries={pastries}
        isOpen={isNewOrderOpen}
        onClose={() => setIsNewOrderOpen(false)}
        onSubmitOrder={handleAddOrder}
      />

      <PastryDetailModal
        pastry={selectedPastry}
        isOpen={!!selectedPastry}
        onClose={() => setSelectedPastry(null)}
        onQuickBake={handleQuickBake}
      />

      <FlourInventoryModal
        isOpen={isInventoryOpen}
        onClose={() => setIsInventoryOpen(false)}
      />

      <ExportLedgerModal
        orders={orders}
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
      />

      <OrderDetailModal
        order={selectedOrder}
        isOpen={!!selectedOrder}
        onClose={() => setSelectedOrder(null)}
        onUpdateStatus={handleUpdateOrderStatus}
      />

      {/* Toast Notification Notification Pill */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-xl border border-slate-800 text-xs font-bold flex items-center gap-2.5 animate-in fade-in slide-in-from-bottom-2 duration-200">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

    </div>
  );
}
