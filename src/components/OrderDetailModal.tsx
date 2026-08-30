import React from 'react';
import {
  X,
  Printer,
  Clock,
  CheckCircle,
  Phone,
  User,
  ShoppingBag,
  CreditCard,
  Flame,
} from 'lucide-react';
import { Order, OrderStatus } from '../types';

interface OrderDetailModalProps {
  order: Order | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdateStatus: (orderId: string, status: OrderStatus) => void;
}

export const OrderDetailModal: React.FC<OrderDetailModalProps> = ({
  order,
  isOpen,
  onClose,
  onUpdateStatus,
}) => {
  if (!isOpen || !order) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-[2.5rem] max-w-lg w-full shadow-2xl border border-slate-100 my-8 overflow-hidden animate-in fade-in zoom-in-95">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 sm:p-8 bg-slate-50 border-b border-slate-100">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-xs">
              <ShoppingBag className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold text-slate-900">
                  {order.orderNumber}
                </h3>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-blue-50 text-blue-700 border border-blue-200">
                  {order.channel}
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium">
                Placed {order.createdAt} · Target: {order.pickupTime}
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

        {/* Receipt Content */}
        <div className="p-6 sm:p-8 space-y-5 text-xs text-slate-600">
          
          {/* Customer Metadata Card */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1.5 font-medium">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Customer Name:</span>
              <span className="font-bold text-slate-900">{order.customerName}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Account / Type:</span>
              <span className="font-bold text-blue-600">{order.customerType}</span>
            </div>
            {order.customerPhone && (
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Contact Phone:</span>
                <span className="font-mono text-slate-900">{order.customerPhone}</span>
              </div>
            )}
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Payment:</span>
              <span className="font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                {order.paymentStatus}
              </span>
            </div>
          </div>

          {/* Items Breakdown Table */}
          <div>
            <h4 className="font-bold uppercase tracking-wider text-[11px] text-slate-900 mb-2">
              Pastry Breakdown
            </h4>
            <div className="border border-slate-200 rounded-2xl overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-slate-50 border-b border-slate-200 text-[11px] text-slate-400 font-bold uppercase tracking-wider">
                  <tr>
                    <th className="p-3">Item</th>
                    <th className="p-3 text-center">Qty</th>
                    <th className="p-3 text-right">Price</th>
                    <th className="p-3 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {order.items.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/50">
                      <td className="p-3 font-bold text-slate-900">
                        {item.pastryName}
                      </td>
                      <td className="p-3 text-center font-mono font-bold text-blue-600">
                        {item.quantity}
                      </td>
                      <td className="p-3 text-right font-mono text-slate-400 font-medium">
                        €{item.unitPrice.toFixed(2)}
                      </td>
                      <td className="p-3 text-right font-mono font-bold text-slate-900">
                        €{(item.quantity * item.unitPrice).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Special Notes */}
          {order.notes && (
            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
              <span className="font-bold text-blue-600 block text-[11px] uppercase tracking-wider mb-0.5">
                Special Client Request:
              </span>
              <p className="text-slate-700 italic font-medium">{order.notes}</p>
            </div>
          )}

          {/* Total Calculation */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1.5">
            <div className="flex justify-between text-slate-500 font-medium">
              <span>TVA (10% Food / Pastry):</span>
              <span className="font-mono">€{order.taxAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-baseline pt-2 border-t border-slate-200">
              <span className="font-bold text-base text-slate-900">
                Total Amount Due:
              </span>
              <span className="text-xl font-bold text-blue-600 tabular-nums">
                €{order.totalAmount.toFixed(2)}
              </span>
            </div>
          </div>

          {/* Status Changer Bar */}
          <div className="pt-2">
            <span className="block font-bold text-[11px] uppercase tracking-wider text-slate-900 mb-1.5">
              Change Order Stage
            </span>
            <div className="grid grid-cols-3 gap-2">
              {(['Proofing', 'In Oven', 'Glazing', 'Ready for Pickup', 'Delivered'] as OrderStatus[]).map((st) => (
                <button
                  key={st}
                  onClick={() => onUpdateStatus(order.id, st)}
                  className={`py-2 px-2 rounded-xl text-[11px] font-bold border transition active:scale-[0.98] ${
                    order.status === st
                      ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                      : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          {/* Footer Actions */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <button
              onClick={handlePrint}
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold flex items-center gap-1.5 transition text-xs active:scale-[0.98]"
            >
              <Printer className="w-3.5 h-3.5 text-slate-600" />
              <span>Print Ticket Slip</span>
            </button>

            <button
              onClick={onClose}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-xs transition active:scale-[0.98] shadow-xs"
            >
              Close
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
