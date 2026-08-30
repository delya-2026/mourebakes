import React, { useState } from 'react';
import {
  X,
  FileSpreadsheet,
  Download,
  Printer,
  CheckCircle,
  Calendar,
  Layers,
} from 'lucide-react';
import { Order } from '../types';

interface ExportLedgerModalProps {
  orders: Order[];
  isOpen: boolean;
  onClose: () => void;
}

export const ExportLedgerModal: React.FC<ExportLedgerModalProps> = ({
  orders,
  isOpen,
  onClose,
}) => {
  const [downloaded, setDownloaded] = useState(false);

  if (!isOpen) return null;

  const totalSales = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const totalTax = orders.reduce((sum, o) => sum + o.taxAmount, 0);
  const netSales = totalSales - totalTax;

  const handleDownloadCSV = () => {
    // Generate real CSV string
    const headers = [
      'Order Number',
      'Created Time',
      'Customer Name',
      'Channel',
      'Customer Type',
      'Status',
      'Payment Status',
      'Items Count',
      'Gross Total (€)',
      'Tax Amount (€)',
    ];

    const rows = orders.map((o) => [
      `"${o.orderNumber}"`,
      `"${o.createdAt}"`,
      `"${o.customerName}"`,
      `"${o.channel}"`,
      `"${o.customerType}"`,
      `"${o.status}"`,
      `"${o.paymentStatus}"`,
      o.items.reduce((s, i) => s + i.quantity, 0),
      o.totalAmount.toFixed(2),
      o.taxAmount.toFixed(2),
    ]);

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `artisanal_commerce_daily_ledger_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-[2.5rem] max-w-xl w-full shadow-2xl border border-slate-100 my-8 overflow-hidden animate-in fade-in zoom-in-95">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 sm:p-8 bg-slate-50 border-b border-slate-100">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-xs">
              <FileSpreadsheet className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">
                Export Daily Financial Statement
              </h3>
              <p className="text-xs text-slate-400">
                Audited transaction ledger for accounting, TVA reconciliation & point-of-sale audits.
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

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-5 text-xs text-slate-600">
          
          {/* Summary Box */}
          <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-medium">
              <span className="text-slate-500 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-blue-500" />
                Audit Period:
              </span>
              <span className="font-mono font-bold text-slate-900">
                Today (Shift 04:30 - Present)
              </span>
            </div>
            <div className="flex items-center justify-between text-xs font-medium">
              <span className="text-slate-500">Total Transactions:</span>
              <span className="font-mono font-bold text-slate-900">
                {orders.length} orders recorded
              </span>
            </div>
            <div className="flex items-center justify-between text-xs font-medium">
              <span className="text-slate-500">Estimated Net Sales (HT):</span>
              <span className="font-mono font-bold text-slate-900">
                €{netSales.toFixed(2)}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs font-medium">
              <span className="text-slate-500">Collected TVA (10%):</span>
              <span className="font-mono font-bold text-slate-400">
                €{totalTax.toFixed(2)}
              </span>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-slate-200 text-sm font-bold">
              <span className="text-slate-900">Gross Total Revenue (TTC):</span>
              <span className="text-xl text-blue-600 tabular-nums">
                €{totalSales.toFixed(2)}
              </span>
            </div>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-[11px] text-slate-500 font-medium">
            Compatible with standard accounting packages (QuickBooks, Sage, Xero, Excel, and French FEC formats).
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <button
              onClick={() => window.print()}
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold text-xs flex items-center gap-1.5 transition active:scale-[0.98]"
            >
              <Printer className="w-4 h-4 text-slate-600" />
              <span>Print PDF Ledger</span>
            </button>

            <button
              onClick={handleDownloadCSV}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-xs flex items-center gap-2 transition active:scale-[0.98] shadow-xs"
            >
              {downloaded ? (
                <>
                  <CheckCircle className="w-4 h-4 text-emerald-300" />
                  <span>CSV Downloaded!</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 text-white" />
                  <span>Download .CSV File</span>
                </>
              )}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
