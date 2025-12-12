import React, { useState } from 'react';
import { Booking, JobStatus, Technician, UserRole, ServiceItem } from '../types';
import { ChevronLeft, Save, Printer, UserCircle2, Calendar, Car, Wrench, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

interface BookingDetailProps {
  booking: Booking;
  technicians: Technician[];
  userRole: UserRole;
  onBack: () => void;
  onUpdate: (updatedBooking: Booking) => void;
  onViewInvoice: (booking: Booking) => void;
}

const BookingDetail: React.FC<BookingDetailProps> = ({ booking, technicians, userRole, onBack, onUpdate, onViewInvoice }) => {
  const [status, setStatus] = useState<JobStatus>(booking.status);
  const [techId, setTechId] = useState<string | undefined>(booking.technicianId);
  const [notes, setNotes] = useState(booking.technicianNotes || '');
  const [serviceItems, setServiceItems] = useState<ServiceItem[]>(booking.serviceItems);
  const [newItemDesc, setNewItemDesc] = useState('');
  const [newItemCost, setNewItemCost] = useState('');

  const handleSave = () => {
    onUpdate({
      ...booking,
      status,
      technicianId: techId,
      technicianNotes: notes,
      serviceItems,
      totalCost: serviceItems.reduce((sum, item) => sum + item.cost, 0)
    });
  };

  const handleAddItem = () => {
    if (newItemDesc && newItemCost) {
      setServiceItems([...serviceItems, { description: newItemDesc, cost: parseFloat(newItemCost) }]);
      setNewItemDesc('');
      setNewItemCost('');
    }
  };

  const handleRemoveItem = (index: number) => {
    setServiceItems(serviceItems.filter((_, i) => i !== index));
  };

  const isAdmin = userRole === UserRole.ADMIN;
  const isCompleted = status === JobStatus.COMPLETED;

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <button onClick={onBack} className="flex items-center text-slate-500 hover:text-blue-600 transition-colors">
          <ChevronLeft className="w-5 h-5 mr-1" /> Back to Dashboard
        </button>
        
        <div className="flex items-center gap-3">
          {isCompleted && (
             <button 
               onClick={() => onViewInvoice(booking)}
               className="flex items-center px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors shadow-sm"
             >
               <Printer className="w-4 h-4 mr-2" />
               View Invoice
             </button>
          )}
          <button 
            onClick={handleSave}
            className="flex items-center px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md"
          >
            <Save className="w-4 h-4 mr-2" />
            Save Changes
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Info Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Job Card */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
             <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center">
                <div className="flex items-center space-x-2">
                   <h2 className="text-lg font-bold text-slate-800">Job #{booking.id}</h2>
                   <span className="text-sm text-slate-500 px-2 py-0.5 bg-white rounded border border-slate-200">
                     {new Date(booking.date).toLocaleDateString()}
                   </span>
                </div>
                <div className="flex items-center">
                  <span className="text-sm text-slate-500 mr-2">Status:</span>
                  <select 
                    value={status}
                    onChange={(e) => setStatus(e.target.value as JobStatus)}
                    className="bg-white border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2"
                  >
                    {Object.values(JobStatus).map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
             </div>
             
             <div className="p-6">
               <div className="mb-6">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Vehicle Details</h3>
                  <div className="flex items-start bg-slate-50 p-4 rounded-lg">
                    <Car className="w-10 h-10 text-blue-600 bg-blue-100 p-2 rounded-lg mr-4" />
                    <div>
                      <h4 className="font-bold text-lg text-slate-900">{booking.vehicle.year} {booking.vehicle.make} {booking.vehicle.model}</h4>
                      <div className="flex gap-4 mt-1 text-sm text-slate-600">
                        <span>VIN: <span className="font-mono text-slate-800">{booking.vehicle.vin}</span></span>
                        <span>Plate: <span className="font-mono text-slate-800">{booking.vehicle.licensePlate}</span></span>
                      </div>
                    </div>
                  </div>
               </div>

               <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Reported Issue</h3>
                  <div className="bg-red-50 text-red-900 p-4 rounded-lg border border-red-100 flex items-start">
                    <AlertTriangle className="w-5 h-5 mr-3 flex-shrink-0 mt-0.5" />
                    <p>{booking.issueDescription}</p>
                  </div>
               </div>
             </div>
          </div>

          {/* Service Items / Billing */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
             <h3 className="font-bold text-slate-900 mb-4 flex items-center">
               <Wrench className="w-5 h-5 mr-2 text-blue-600" /> Service Log & Billing
             </h3>
             
             <div className="overflow-x-auto">
               <table className="w-full text-sm text-left text-slate-600 mb-4">
                 <thead className="text-xs text-slate-700 uppercase bg-slate-50">
                   <tr>
                     <th className="px-4 py-3 rounded-l-lg">Description</th>
                     <th className="px-4 py-3 text-right">Cost</th>
                     <th className="px-4 py-3 rounded-r-lg w-10"></th>
                   </tr>
                 </thead>
                 <tbody>
                    {serviceItems.map((item, idx) => (
                      <tr key={idx} className="border-b border-slate-100 last:border-0">
                        <td className="px-4 py-3 font-medium text-slate-900">{item.description}</td>
                        <td className="px-4 py-3 text-right font-mono">${item.cost.toFixed(2)}</td>
                        <td className="px-4 py-3 text-right">
                          <button onClick={() => handleRemoveItem(idx)} className="text-red-400 hover:text-red-600">×</button>
                        </td>
                      </tr>
                    ))}
                    {serviceItems.length === 0 && (
                      <tr>
                        <td colSpan={3} className="px-4 py-6 text-center text-slate-400 italic">No service items added yet.</td>
                      </tr>
                    )}
                 </tbody>
                 <tfoot className="border-t-2 border-slate-100">
                   <tr>
                     <td className="px-4 py-3 font-bold text-right text-slate-900">Total</td>
                     <td className="px-4 py-3 font-bold text-right text-blue-600 text-lg">
                       ${serviceItems.reduce((acc, i) => acc + i.cost, 0).toFixed(2)}
                     </td>
                     <td></td>
                   </tr>
                 </tfoot>
               </table>
             </div>

             <div className="flex gap-2 items-center bg-slate-50 p-3 rounded-lg">
                <input 
                  type="text" 
                  placeholder="Service description..." 
                  className="flex-1 bg-white border border-slate-300 rounded px-3 py-2 text-sm"
                  value={newItemDesc}
                  onChange={(e) => setNewItemDesc(e.target.value)}
                />
                <input 
                  type="number" 
                  placeholder="0.00" 
                  className="w-24 bg-white border border-slate-300 rounded px-3 py-2 text-sm"
                  value={newItemCost}
                  onChange={(e) => setNewItemCost(e.target.value)}
                />
                <button 
                  onClick={handleAddItem}
                  className="px-4 py-2 bg-slate-800 text-white text-sm rounded hover:bg-slate-700 font-medium"
                >
                  Add
                </button>
             </div>
          </div>
        </div>

        {/* Sidebar Column */}
        <div className="space-y-6">
           {/* Customer Info */}
           <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
             <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">Customer</h3>
             <div className="flex items-center mb-4">
               <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 mr-3">
                 <UserCircle2 className="w-6 h-6" />
               </div>
               <div>
                 <p className="font-bold text-slate-900">{booking.customer.name}</p>
                 <p className="text-xs text-slate-500">Customer ID: {booking.customer.id}</p>
               </div>
             </div>
             <div className="space-y-3 text-sm text-slate-600">
               <div className="flex justify-between border-b border-slate-50 pb-2">
                 <span>Phone</span>
                 <span className="font-medium text-slate-900">{booking.customer.phone}</span>
               </div>
               <div className="flex justify-between border-b border-slate-50 pb-2">
                 <span>Email</span>
                 <span className="font-medium text-slate-900 truncate max-w-[150px]">{booking.customer.email}</span>
               </div>
               <div>
                 <span className="block mb-1">Address</span>
                 <span className="font-medium text-slate-900">{booking.customer.address}</span>
               </div>
             </div>
           </div>

           {/* Assignment */}
           <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
             <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">Assignment</h3>
             
             {isAdmin ? (
               <div className="space-y-4">
                 <div>
                   <label className="block text-sm font-medium text-slate-700 mb-1">Technician</label>
                   <select 
                     value={techId || ''}
                     onChange={(e) => setTechId(e.target.value || undefined)}
                     className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5"
                   >
                     <option value="">Unassigned</option>
                     {technicians.map(t => (
                       <option key={t.id} value={t.id}>{t.name} ({t.activeJobs} active)</option>
                     ))}
                   </select>
                 </div>
               </div>
             ) : (
               <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 text-center">
                  <span className="text-sm text-slate-500">Assigned to you</span>
               </div>
             )}
           </div>

           {/* Tech Notes */}
           <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex-1">
             <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">Technician Notes</h3>
             <textarea 
               value={notes}
               onChange={(e) => setNotes(e.target.value)}
               className="w-full h-40 p-3 bg-yellow-50 border border-yellow-200 rounded-lg text-sm text-slate-800 placeholder-yellow-800/50 focus:ring-2 focus:ring-yellow-400 focus:border-transparent resize-none"
               placeholder="Enter diagnostic details, parts used, or general observations..."
             />
           </div>
        </div>
      </div>
    </div>
  );
};

export default BookingDetail;