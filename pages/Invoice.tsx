import React from 'react';
import { Booking } from '../types';
import { X, Printer } from 'lucide-react';

interface InvoiceProps {
  booking: Booking;
  onClose: () => void;
}

const Invoice: React.FC<InvoiceProps> = ({ booking, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 print:p-0 print:bg-white print:static">
      <div className="bg-white w-full max-w-3xl rounded-xl shadow-2xl overflow-hidden print:shadow-none print:w-full">
        {/* Actions Bar - Hidden on Print */}
        <div className="bg-slate-800 p-4 flex justify-between items-center no-print">
           <h2 className="text-white font-medium">Invoice Preview</h2>
           <div className="flex gap-2">
             <button onClick={() => window.print()} className="flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded text-sm transition-colors">
               <Printer className="w-4 h-4 mr-2" /> Print
             </button>
             <button onClick={onClose} className="flex items-center px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded text-sm transition-colors">
               <X className="w-4 h-4 mr-2" /> Close
             </button>
           </div>
        </div>

        {/* Invoice Content */}
        <div className="p-10 print:p-0">
          {/* Header */}
          <div className="flex justify-between items-start mb-12 border-b-2 border-slate-100 pb-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                 <div className="w-8 h-8 bg-blue-700 rounded flex items-center justify-center text-white font-bold">C</div>
                 <h1 className="text-2xl font-bold text-slate-900">Classic Auto Air</h1>
              </div>
              <p className="text-slate-500 text-sm">
                123 Mechanic Drive<br />
                Automotive District, ST 90210<br />
                (555) 000-0000
              </p>
            </div>
            <div className="text-right">
              <h2 className="text-4xl font-light text-slate-300 mb-2">INVOICE</h2>
              <p className="text-slate-600 font-medium">#{booking.id}</p>
              <p className="text-slate-500 text-sm">Date: {new Date().toLocaleDateString()}</p>
            </div>
          </div>

          {/* Info Grid */}
          <div className="flex justify-between mb-12 gap-8">
            <div className="flex-1">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Bill To</h3>
              <p className="font-bold text-slate-900">{booking.customer.name}</p>
              <p className="text-slate-600 text-sm whitespace-pre-line">{booking.customer.address}</p>
              <p className="text-slate-600 text-sm mt-1">{booking.customer.email}</p>
            </div>
            <div className="flex-1 text-right">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Vehicle Service Info</h3>
              <p className="font-bold text-slate-900">{booking.vehicle.year} {booking.vehicle.make} {booking.vehicle.model}</p>
              <p className="text-slate-600 text-sm">VIN: {booking.vehicle.vin}</p>
              <p className="text-slate-600 text-sm mt-2 font-medium">Issue: {booking.issueDescription}</p>
            </div>
          </div>

          {/* Line Items */}
          <table className="w-full mb-12">
            <thead>
              <tr className="border-b-2 border-slate-800 text-left">
                <th className="py-3 font-bold text-slate-900">Description</th>
                <th className="py-3 font-bold text-slate-900 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="text-slate-700 text-sm">
              {booking.serviceItems.map((item, idx) => (
                <tr key={idx} className="border-b border-slate-100">
                  <td className="py-4">{item.description}</td>
                  <td className="py-4 text-right">${item.cost.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Totals */}
          <div className="flex justify-end mb-12">
            <div className="w-64 space-y-3">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span>${booking.totalCost.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Tax (8%)</span>
                <span>${(booking.totalCost * 0.08).toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-bold text-xl text-slate-900 pt-3 border-t-2 border-slate-900">
                <span>Total</span>
                <span>${(booking.totalCost * 1.08).toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="border-t border-slate-100 pt-8 text-center text-slate-400 text-sm">
            <p>Thank you for choosing Classic Auto Air!</p>
            <p className="mt-1">All repairs guaranteed for 12 months or 12,000 miles.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Invoice;