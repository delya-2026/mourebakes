import React, { useState } from 'react';
import {
  Search,
  Filter,
  Eye,
  CheckCircle,
  Clock,
  Flame,
  ShoppingBag,
  Truck,
  CreditCard,
  Check,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { Order, OrderStatus, PaymentStatus } from '../types';

interface OrderTableProps {
  orders: Order[];
  onUpdateOrderStatus: (orderId: string, newStatus: OrderStatus) => void;
  onTogglePaymentStatus: (orderId: string) => void;
  onSelectOrder: (order: Order) => void;
}

export const OrderTable: React.FC<OrderTableProps> = ({
  orders,
  onUpdateOrderStatus,
  onTogglePaymentStatus,
  onSelectOrder,
}) => {
  const [filterChannel, setFilterChannel] = useState<'All' | 'In-Store' | 'Web Pre-order' | 'B2B Wholesale'>('All');
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredOrders = orders.filter((order) => {
    const matchesChannel =
      filterChannel === 'All' || order.channel === filterChannel;
    const matchesStatus =
      filterStatus === 'All' || order.status === filterStatus;
    const matchesSearch =
      order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.items.some((i) => i.pastryName.toLowerCase().includes(searchTerm.toLowerCase()));

    return matchesChannel && matchesStatus && matchesSearch;
  });

  const getStatusChip = (status: OrderStatus) => {
    switch (status) {
      case 'Proofing':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200">
            <Clock className="w-3 h-3 text-slate-500" />
            Proofing
          </span>
        );
      case 'In Oven':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
            <Flame className="w-3 h-3 text-blue-600 animate-pulse" />
            In Deck Oven
          </span>
        );
      case 'Glazing':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-purple-50 text-purple-700 border border-purple-200">
            <Sparkles className="w-3 h-3 text-purple-600" />
            Glaze & Cool
          </span>
        );
      case 'Ready for Pickup':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle className="w-3 h-3 text-emerald-600" />
            Ready for Pickup
          </span>
        );
      case 'Delivered':
      case 'Completed':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-600">
            <Check className="w-3 h-3 text-slate-500" />
            Delivered
          </span>
        );
      default:
        return (
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700">
            {status}
          </span>
        );
    }
  };

  const getPaymentBadge = (status: PaymentStatus) => {
    switch (status) {
      case 'Paid':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <Check className="w-3 h-3 text-emerald-600" />
            Paid
          </span>
        );
      case 'Pending':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200">
            Pending
          </span>
        );
      case 'Invoice (Net 14)':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
            B2B Net 14
          </span>
        );
    }
  };

  return (
    <div className="bg-white rounded-[2.5rem] p-6 sm:p-8 shadow-sm border border-slate-100">
      
      {/* Table Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">
            Live Orders & Financial Ledger
          </h2>
          <p className="text-sm text-slate-400 mt-0.5">
            Real-time tracking of counter POS, pre-orders, and wholesale dispatch.
          </p>
        </div>

        {/* Filter Pills & Search */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {/* Channel Tabs */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-bold">
            {(['All', 'In-Store', 'Web Pre-order', 'B2B Wholesale'] as const).map((channel) => (
              <button
                key={channel}
                onClick={() => setFilterChannel(channel)}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  filterChannel === channel
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {channel}
              </button>
            ))}
          </div>

          {/* Status Dropdown */}
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:ring-2 focus:ring-blue-500 outline-none font-medium"
          >
            <option value="All">All Statuses</option>
            <option value="Proofing">Proofing</option>
            <option value="In Oven">In Oven</option>
            <option value="Glazing">Glaze & Cool</option>
            <option value="Ready for Pickup">Ready for Pickup</option>
            <option value="Delivered">Delivered</option>
          </select>

          {/* Search Box */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search order #, customer..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-blue-500 outline-none w-44 sm:w-52 font-medium"
            />
          </div>
        </div>
      </div>

      {/* Orders Data Table */}
      <div className="overflow-x-auto mt-4 -mx-6 sm:mx-0">
        <table className="w-full text-left border-collapse min-w-[760px]">
          <thead>
            <tr className="border-b border-slate-100 text-[11px] font-bold tracking-wider uppercase text-slate-400">
              <th className="py-3.5 px-4">Order / Ref</th>
              <th className="py-3.5 px-4">Client & Channel</th>
              <th className="py-3.5 px-4">Items Breakdown</th>
              <th className="py-3.5 px-4">Pickup Target</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-4 text-right">Gross Total (€)</th>
              <th className="py-3.5 px-4 text-center">Payment</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="text-xs divide-y divide-slate-100">
            {filteredOrders.length === 0 ? (
              <tr>
                <td colSpan={8} className="py-12 text-center text-slate-400 font-medium">
                  No orders match the selected filters.
                </td>
              </tr>
            ) : (
              filteredOrders.map((order) => {
                const totalItemCount = order.items.reduce((sum, i) => sum + i.quantity, 0);

                return (
                  <tr
                    key={order.id}
                    className="hover:bg-slate-50/80 transition-colors duration-150 group"
                  >
                    {/* Order Ref */}
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-xs text-slate-900">
                          {order.orderNumber}
                        </span>
                      </div>
                      <span className="text-[11px] text-slate-400 block mt-0.5 font-medium">
                        {order.createdAt}
                      </span>
                    </td>

                    {/* Customer */}
                    <td className="py-4 px-4">
                      <span className="font-bold text-slate-900 block text-xs">
                        {order.customerName}
                      </span>
                      <span className="text-[11px] text-blue-600 font-medium">
                        {order.customerType}
                      </span>
                    </td>

                    {/* Items */}
                    <td className="py-4 px-4 max-w-[220px]">
                      <div className="truncate text-xs text-slate-600 font-medium">
                        {order.items.map((i) => `${i.quantity}x ${i.pastryName}`).join(', ')}
                      </div>
                      <span className="text-[11px] text-slate-400">
                        {totalItemCount} pastries total
                      </span>
                    </td>

                    {/* Pickup Time */}
                    <td className="py-4 px-4 whitespace-nowrap">
                      <span className="font-mono text-xs text-slate-900 font-bold flex items-center gap-1">
                        <Clock className="w-3 h-3 text-blue-500" />
                        {order.pickupTime}
                      </span>
                    </td>

                    {/* Status Chip */}
                    <td className="py-4 px-4 whitespace-nowrap">
                      {getStatusChip(order.status)}
                    </td>

                    {/* Gross Total */}
                    <td className="py-4 px-4 text-right whitespace-nowrap">
                      <span className="font-mono font-bold text-sm text-slate-900 block tabular-nums">
                        €{order.totalAmount.toFixed(2)}
                      </span>
                      <span className="text-[10px] text-slate-400 block tabular-nums">
                        incl. €{order.taxAmount.toFixed(2)} VAT
                      </span>
                    </td>

                    {/* Payment Status */}
                    <td className="py-4 px-4 text-center whitespace-nowrap">
                      <button
                        onClick={() => onTogglePaymentStatus(order.id)}
                        title="Click to toggle payment state"
                        className="transition hover:scale-105"
                      >
                        {getPaymentBadge(order.paymentStatus)}
                      </button>
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-4 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1.5">
                        {order.status === 'In Oven' && (
                          <button
                            onClick={() => onUpdateOrderStatus(order.id, 'Glazing')}
                            className="px-2.5 py-1 bg-purple-50 hover:bg-purple-100 text-purple-700 font-bold text-[11px] rounded-lg transition"
                          >
                            Glaze
                          </button>
                        )}

                        {order.status === 'Glazing' && (
                          <button
                            onClick={() => onUpdateOrderStatus(order.id, 'Ready for Pickup')}
                            className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] rounded-lg transition shadow-xs"
                          >
                            Ready
                          </button>
                        )}

                        {order.status === 'Ready for Pickup' && (
                          <button
                            onClick={() => onUpdateOrderStatus(order.id, 'Delivered')}
                            className="px-2.5 py-1 bg-blue-600 hover:bg-blue-500 text-white font-bold text-[11px] rounded-lg transition shadow-xs"
                          >
                            Deliver
                          </button>
                        )}

                        <button
                          onClick={() => onSelectOrder(order)}
                          className="p-1.5 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition"
                          title="View Order Details & Invoice Slip"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </div>
                    </td>

                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Footer Info */}
      <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-2 font-medium">
        <span>Showing {filteredOrders.length} of {orders.length} active orders</span>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-blue-600"></span>
            Real-time Synced
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            POS Payment Gateway Active
          </span>
        </div>
      </div>

    </div>
  );
};
