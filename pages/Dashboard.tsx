import React, { useMemo } from 'react';
import { Booking, JobStatus, User, UserRole } from '../types';
import BookingCard from '../components/BookingCard';
import { BarChart3, Clock, CheckCircle2, TrendingUp, Search, Filter } from 'lucide-react';

interface DashboardProps {
  user: User;
  bookings: Booking[];
  onSelectBooking: (bookingId: string) => void;
}

const StatCard = ({ label, value, icon: Icon, colorClass, subtext }: any) => (
  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-start justify-between">
    <div>
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <h3 className="text-3xl font-bold text-slate-900 mt-1">{value}</h3>
      {subtext && <p className="text-xs text-slate-400 mt-2">{subtext}</p>}
    </div>
    <div className={`p-3 rounded-lg ${colorClass}`}>
      <Icon className="w-6 h-6" />
    </div>
  </div>
);

const Dashboard: React.FC<DashboardProps> = ({ user, bookings, onSelectBooking }) => {
  const [filterStatus, setFilterStatus] = React.useState<string>('ALL');
  const [searchQuery, setSearchQuery] = React.useState('');

  const isAdmin = user.role === UserRole.ADMIN;

  // Filter logic
  const filteredBookings = useMemo(() => {
    let result = bookings;

    // Tech sees only their jobs
    if (!isAdmin) {
      result = result.filter(b => b.technicianId === user.id);
    }

    // Status filter
    if (filterStatus !== 'ALL') {
      result = result.filter(b => b.status === filterStatus);
    }

    // Search filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(b => 
        b.customer.name.toLowerCase().includes(q) ||
        b.vehicle.make.toLowerCase().includes(q) ||
        b.vehicle.model.toLowerCase().includes(q) ||
        b.id.toLowerCase().includes(q)
      );
    }

    return result;
  }, [bookings, isAdmin, user.id, filterStatus, searchQuery]);

  // Stats calculation
  const stats = useMemo(() => {
    const base = isAdmin ? bookings : bookings.filter(b => b.technicianId === user.id);
    return {
      total: base.length,
      pending: base.filter(b => b.status === JobStatus.PENDING || b.status === JobStatus.WAITING_PARTS).length,
      completed: base.filter(b => b.status === JobStatus.COMPLETED).length,
      revenue: isAdmin ? base.reduce((acc, curr) => acc + curr.totalCost, 0) : 0
    };
  }, [bookings, isAdmin, user.id]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
           <h1 className="text-2xl font-bold text-slate-900">
             {isAdmin ? 'Business Overview' : 'Technician Workspace'}
           </h1>
           <p className="text-slate-500">Welcome back, {user.name}</p>
        </div>
        <div className="flex items-center space-x-3">
          <span className="text-sm font-medium text-slate-500 bg-white px-3 py-1 rounded-full border border-slate-200 shadow-sm">
             {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </span>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        <StatCard 
          label="Total Bookings" 
          value={stats.total} 
          icon={BarChart3} 
          colorClass="bg-blue-50 text-blue-600" 
          subtext="For current period"
        />
        <StatCard 
          label="Active/Pending" 
          value={stats.pending} 
          icon={Clock} 
          colorClass="bg-orange-50 text-orange-600" 
          subtext="Requires attention"
        />
        <StatCard 
          label="Completed Jobs" 
          value={stats.completed} 
          icon={CheckCircle2} 
          colorClass="bg-green-50 text-green-600" 
          subtext="Succesfully closed"
        />
        {isAdmin && (
          <StatCard 
            label="Total Revenue" 
            value={`$${stats.revenue.toLocaleString()}`} 
            icon={TrendingUp} 
            colorClass="bg-purple-50 text-purple-600" 
            subtext="Estimated earnings"
          />
        )}
      </div>

      {/* Toolbar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input 
            type="text" 
            placeholder="Search bookings, customers, vehicles..." 
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className="flex items-center space-x-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
          <Filter className="w-4 h-4 text-slate-400 mr-1" />
          {['ALL', JobStatus.PENDING, JobStatus.IN_PROGRESS, JobStatus.COMPLETED].map((status) => (
             <button
               key={status}
               onClick={() => setFilterStatus(status)}
               className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                 filterStatus === status 
                   ? 'bg-blue-600 text-white' 
                   : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
               }`}
             >
               {status === 'ALL' ? 'All Jobs' : status}
             </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filteredBookings.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBookings.map(booking => (
            <BookingCard 
              key={booking.id} 
              booking={booking} 
              onClick={() => onSelectBooking(booking.id)} 
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-xl border border-dashed border-slate-300">
           <div className="mx-auto w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
             <Search className="w-8 h-8 text-slate-300" />
           </div>
           <h3 className="text-lg font-medium text-slate-900">No bookings found</h3>
           <p className="text-slate-500">Try adjusting your filters or search terms.</p>
        </div>
      )}
    </div>
  );
};

export default Dashboard;