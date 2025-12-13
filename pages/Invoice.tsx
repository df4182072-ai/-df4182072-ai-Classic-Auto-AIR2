import React from 'react';
import { Booking } from '../types';
import { X, Printer, Wrench } from 'lucide-react';

interface InvoiceProps {
  booking: Booking;
  onClose: () => void;
}

const Invoice: React.FC<InvoiceProps> = ({ booking, onClose }) => {
  const subtotal = booking.totalCost;
  const taxRate = 0.08;
  const taxAmount = subtotal * taxRate;
  const totalAmount = subtotal + taxAmount;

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

        {/* Invoice Paper */}
        <div className="print:p-0 min-h-[800px] flex flex-col">
          {/* Header Banner */}
          <div className="bg-blue-700 px-10 py-8 flex justify-between items-center text-white print:bg-white print:text-slate-900 print:px-8 print:py-4 print:border-b-2 print:border-slate-800">
            <div className="flex items-center gap-3">
               <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center print:bg-transparent print:border print:border-slate-900">
                 <Wrench className="w-7 h-7 text-white print:text-slate-900" />
               </div>
               <div>
                 <h1 className="text-2xl font-bold leading-none tracking-tight">Classic Auto Air</h1>
                 <p className="text-blue-100 text-xs mt-1 tracking-wide font-medium print:text-slate-500">PREMIUM AC REPAIR & SERVICE</p>
               </div>
            </div>
            <div className="text-right">
               <h2 className="text-3xl font-bold tracking-tight opacity-90">INVOICE</h2>
               <p className="text-blue-100 font-mono mt-1 print:text-slate-600">#{booking.id}</p>
            </div>
          </div>

          {/* Invoice Body */}
          <div className="px-10 py-10 flex-1 print:px-8 print:py-6">
            
            {/* Address & Meta Info */}
            <div className="flex flex-col md:flex-row justify-between gap-12 mb-12">
               <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Billed To</p>
                  <h3 className="font-bold text-slate-900 text-xl mb-1">{booking.customer.name}</h3>
                  <div className="text-slate-500 text-sm space-y-1">
                     <p>{booking.customer.address}</p>
                     <p>{booking.customer.phone}</p>
                     <p>{booking.customer.email}</p>
                  </div>
               </div>
               <div className="md:text-right">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Vehicle & Service Info</p>
                  <h3 className="font-bold text-slate-900 text-xl mb-1">{booking.vehicle.year} {booking.vehicle.make} {booking.vehicle.model}</h3>
                  <div className="text-slate-500 text-sm space-y-1">
                     <p>VIN: <span className="font-mono text-slate-700">{booking.vehicle.vin}</span></p>
                     <p>Date: <span className="font-medium text-slate-700">{new Date(booking.date).toLocaleDateString()}</span></p>
                  </div>
               </div>
            </div>

            {/* Service Notes / Issue */}
            <div className="bg-slate-50 rounded-lg p-5 mb-10 border border-slate-100 print:bg-transparent print:border-slate-200">
               <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Service Request</p>
               <p className="text-slate-800 italic">"{booking.issueDescription}"</p>
            </div>

            {/* Line Items Table */}
            <table className="w-full mb-10">
              <thead>
                <tr className="border-b-2 border-slate-100">
                  <th className="py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Description</th>
                  <th className="py-4 text-right text-xs font-bold text-slate-500 uppercase tracking-wider w-32">Amount</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {booking.serviceItems.map((item, idx) => (
                  <tr key={idx} className="border-b border-slate-50 last:border-0 print:border-slate-100">
                    <td className="py-4 text-slate-700 font-medium">{item.description}</td>
                    <td className="py-4 text-right text-slate-900 font-mono">${item.cost.toFixed(2)}</td>
                  </tr>
                ))}
                {booking.serviceItems.length === 0 && (
                   <tr>
                     <td colSpan={2} className="py-8 text-center text-slate-400 italic">No billable items recorded.</td>
                   </tr>
                )}
              </tbody>
            </table>

            {/* Totals Section */}
            <div className="flex justify-end">
               <div className="w-full md:w-1/2 lg:w-1/3 space-y-3">
                  <div className="flex justify-between text-slate-500 text-sm font-medium">
                     <span>Subtotal</span>
                     <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-slate-500 text-sm font-medium">
                     <span>Tax (8%)</span>
                     <span>${taxAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between border-t-2 border-blue-600 pt-4 mt-2 print:border-slate-900">
                     <span className="font-bold text-slate-900 text-lg">Total</span>
                     <span className="font-bold text-blue-700 text-2xl print:text-slate-900">${totalAmount.toFixed(2)}</span>
                  </div>
               </div>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-slate-50 px-10 py-8 border-t border-slate-100 text-center print:bg-white print:px-8 print:border-t-2 print:border-slate-100">
             <p className="text-slate-700 font-semibold mb-1">Thank you for choosing Classic Auto Air!</p>
             <p className="text-slate-400 text-xs">All repairs guaranteed for 12 months or 12,000 miles.</p>
             <p className="text-slate-400 text-xs mt-4">123 Mechanic Drive, Automotive District, ST 90210 • (555) 000-0000</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Invoice;