import React from 'react';
import { Booking, JobStatus } from '../types';
import { Calendar, User, Car, AlertCircle } from 'lucide-react';

interface BookingCardProps {
  booking: Booking;
  onClick: () => void;
}

const statusColors = {
  [JobStatus.PENDING]: 'bg-yellow-100 text-yellow-800',
  [JobStatus.IN_PROGRESS]: 'bg-blue-100 text-blue-800',
  [JobStatus.WAITING_PARTS]: 'bg-orange-100 text-orange-800',
  [JobStatus.COMPLETED]: 'bg-green-100 text-green-800',
  [JobStatus.CANCELLED]: 'bg-red-100 text-red-800',
};

const BookingCard: React.FC<BookingCardProps> = ({ booking, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-300 transition-all cursor-pointer group"
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <span className="text-xs font-semibold text-slate-400">#{booking.id}</span>
          <h3 className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">{booking.vehicle.year} {booking.vehicle.make} {booking.vehicle.model}</h3>
        </div>
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[booking.status]}`}>
          {booking.status}
        </span>
      </div>
      
      <div className="space-y-2 text-sm text-slate-600">
        <div className="flex items-center">
          <User className="w-4 h-4 mr-2 text-slate-400" />
          {booking.customer.name}
        </div>
        <div className="flex items-center">
           <Car className="w-4 h-4 mr-2 text-slate-400" />
           <span className="truncate">{booking.issueDescription}</span>
        </div>
        <div className="flex items-center pt-2 mt-2 border-t border-slate-100 text-xs text-slate-400">
           <Calendar className="w-3.5 h-3.5 mr-1.5" />
           Booked for {new Date(booking.date).toLocaleDateString()}
        </div>
      </div>
    </div>
  );
};

export default BookingCard;