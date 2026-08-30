import React, { useState } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  Clock,
  Sparkles,
  CreditCard,
  Building,
  User,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { PastryItem, Order, CustomerType } from '../types';

interface NewOrderModalProps {
  pastries: PastryItem[];
  isOpen: boolean;
  onClose: () => void;
  onSubmitOrder: (order: Order) => void;
}

export const NewOrderModal: React.FC<NewOrderModalProps> = ({
  pastries,
  isOpen,
  onClose,
  onSubmitOrder,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerType, setCustomerType] = useState<CustomerType>('Counter POS');
  const [pickupTime, setPickupTime] = useState('Immediate (Counter)');
  const [channel, setChannel] = useState<'In-Store' | 'Web Pre-order' | 'B2B Wholesale'>('In-Store');
  const [notes, setNotes] = useState('');
  const [cart, setCart] = useState<{ [pastryId: string]: number }>({
    'p-1': 2, // default 2 croissants
    'p-2': 2, // default 2 pain au chocolat
  });

  if (!isOpen) return null;

  const updateQuantity = (pastryId: string, delta: number) => {
    setCart((prev) => {
      const current = prev[pastryId] || 0;
      const next = Math.max(0, current + delta);
      const copy = { ...prev };
      if (next === 0) {
        delete copy[pastryId];
      } else {
        copy[pastryId] = next;
      }
      return copy;
    });
  };

  const selectedItems: {
    pastryId: string;
    pastryName: string;
    quantity: number;
    unitPrice: number;
  }[] = Object.entries(cart).map(([pastryId, quantity]) => {
    const pastry = pastries.find((p) => p.id === pastryId)!;
    return {
      pastryId,
      pastryName: pastry.name,
      quantity: Number(quantity),
      unitPrice: pastry.price,
    };
  });

  const subtotal = selectedItems.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );
  const taxAmount = subtotal * 0.1; // 10% French patisserie TVA
  const grandTotal = subtotal;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedItems.length === 0) return;

    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const randomOrderNum = `#BKP-${Math.floor(1000 + Math.random() * 9000)}`;

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber: randomOrderNum,
      customerName: customerName.trim() || (customerType === 'Counter POS' ? 'Walk-in Guest' : 'Client Pre-order'),
      customerPhone: customerPhone.trim() || undefined,
      customerType,
      items: selectedItems,
      totalAmount: grandTotal,
      taxAmount,
      status: customerType === 'Counter POS' ? 'Ready for Pickup' : 'Proofing',
      paymentStatus: 'Paid',
      createdAt: timeStr,
      pickupTime: pickupTime,
      channel,
      notes: notes.trim() || undefined,
    };

    onSubmitOrder(newOrder);

    // Fire celebration confetti
    try {
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#2563eb', '#0f172a', '#38bdf8', '#6366f1'],
      });
    } catch {
      // ignore if unavailable
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-[2.5rem] max-w-2xl w-full shadow-2xl border border-slate-100 my-8 overflow-hidden animate-in fade-in zoom-in-95">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 sm:p-8 bg-slate-50 border-b border-slate-100">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-xs">
              <ShoppingBag className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                New Order Entry
              </h2>
              <p className="text-xs text-slate-400">
                Counter POS register, web pre-order reservation, or B2B wholesale order.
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

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5">
          
          {/* Customer & Channel Details */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                Channel
              </label>
              <select
                value={channel}
                onChange={(e) => {
                  const ch = e.target.value as any;
                  setChannel(ch);
                  if (ch === 'In-Store') setCustomerType('Counter POS');
                  if (ch === 'Web Pre-order') setCustomerType('Online Pre-order');
                  if (ch === 'B2B Wholesale') setCustomerType('Wholesale Café');
                }}
                className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:ring-2 focus:ring-blue-500 outline-none font-medium"
              >
                <option value="In-Store">In-Store Counter POS</option>
                <option value="Web Pre-order">Web Pre-order</option>
                <option value="B2B Wholesale">B2B Wholesale Café</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                Customer / Business Name
              </label>
              <input
                type="text"
                placeholder={channel === 'B2B Wholesale' ? 'e.g. Café Flore' : 'e.g. Jean Dupont'}
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-blue-500 outline-none font-medium"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                Pickup / Delivery Time
              </label>
              <input
                type="text"
                placeholder="Immediate or 11:30 AM"
                value={pickupTime}
                onChange={(e) => setPickupTime(e.target.value)}
                className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-blue-500 outline-none font-medium"
              />
            </div>
          </div>

          {/* Pastry Selector Grid */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                Select Pastries & Breads
              </label>
              <span className="text-xs text-slate-400 font-medium">
                Click items to add to ticket
              </span>
            </div>

            <div className="max-h-48 overflow-y-auto p-2 bg-slate-50 border border-slate-200 rounded-2xl grid grid-cols-1 sm:grid-cols-2 gap-2">
              {pastries.map((pastry) => {
                const qtyInCart = cart[pastry.id] || 0;
                return (
                  <div
                    key={pastry.id}
                    className={`p-2 rounded-xl border transition flex items-center justify-between gap-2 ${
                      qtyInCart > 0
                        ? 'bg-white border-blue-500 shadow-xs ring-1 ring-blue-500/20'
                        : 'bg-white/80 border-slate-200 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <img
                        src={pastry.imageUrl}
                        alt={pastry.name}
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-lg object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <span className="text-xs font-bold text-slate-900 block truncate">
                          {pastry.name}
                        </span>
                        <span className="font-mono text-xs font-bold text-blue-600">
                          €{pastry.price.toFixed(2)}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {qtyInCart > 0 && (
                        <button
                          type="button"
                          onClick={() => updateQuantity(pastry.id, -1)}
                          className="w-6 h-6 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center font-bold text-xs"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                      )}
                      {qtyInCart > 0 && (
                        <span className="font-mono font-bold text-xs w-5 text-center text-slate-900">
                          {qtyInCart}
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => updateQuantity(pastry.id, 1)}
                        className="w-6 h-6 rounded-lg bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center font-bold text-xs"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Ticket Breakdown & Notes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                Order Notes / Special Packaging
              </label>
              <textarea
                rows={3}
                placeholder="e.g. Pack with ribbon, sliced sourdough loaf, courier instructions..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full p-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:ring-2 focus:ring-blue-500 outline-none resize-none font-medium"
              />
            </div>

            {/* Financial Summary Box */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex flex-col justify-between text-xs">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-slate-600 font-medium">
                  <span>Items Selected:</span>
                  <span className="font-mono font-bold text-slate-900">
                    {selectedItems.reduce((s, i) => s + i.quantity, 0)} pieces
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-600 font-medium">
                  <span>TVA / Tax (10%):</span>
                  <span className="font-mono font-bold text-slate-400">
                    €{taxAmount.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="pt-3 mt-2 border-t border-slate-200 flex items-baseline justify-between">
                <span className="font-bold text-sm text-slate-900">
                  Grand Total
                </span>
                <span className="text-2xl font-bold text-blue-600 tabular-nums">
                  €{grandTotal.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={selectedItems.length === 0}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-bold rounded-xl flex items-center gap-2 transition active:scale-[0.98] shadow-xs"
            >
              <CreditCard className="w-4 h-4 text-white" />
              <span>Record & Dispatch Ticket</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};
