import React, { useState } from 'react';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import BookingDetail from './pages/BookingDetail';
import Invoice from './pages/Invoice';
import { User, UserRole, Booking } from './types';
import { TECHNICIANS, INITIAL_BOOKINGS } from './services/mockData';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [activeScreen, setActiveScreen] = useState('dashboard');
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);
  const [selectedBookingId, setSelectedBookingId] = useState<string | null>(null);
  const [showInvoice, setShowInvoice] = useState<Booking | null>(null);

  // Mock Login Handler
  const handleLogin = (role: UserRole) => {
    setUser({
      id: role === UserRole.ADMIN ? 'admin1' : 't1', // Hardcoded t1 as logged in tech
      name: role === UserRole.ADMIN ? 'James Owner' : 'Mike Anderson',
      role: role
    });
  };

  const handleLogout = () => {
    setUser(null);
    setActiveScreen('dashboard');
    setSelectedBookingId(null);
  };

  const handleUpdateBooking = (updated: Booking) => {
    setBookings(bookings.map(b => b.id === updated.id ? updated : b));
    // Optional: Show toast notification here
  };

  // View Logic
  const renderContent = () => {
    if (!user) return <Login onLogin={handleLogin} />;

    if (showInvoice) {
       // Invoice is an overlay, handled below the main layout return if we wanted
       // But to keep it simple, we can return just the overlay or modify structure.
       // However, Layout wrapper is nice. Let's make Invoice a Modal on top.
    }

    if (selectedBookingId) {
      const booking = bookings.find(b => b.id === selectedBookingId);
      if (booking) {
        return (
          <BookingDetail 
            booking={booking} 
            technicians={TECHNICIANS}
            userRole={user.role}
            onBack={() => setSelectedBookingId(null)}
            onUpdate={handleUpdateBooking}
            onViewInvoice={(b) => setShowInvoice(b)}
          />
        );
      }
    }

    switch (activeScreen) {
      case 'dashboard':
        return (
          <Dashboard 
            user={user} 
            bookings={bookings} 
            onSelectBooking={setSelectedBookingId} 
          />
        );
      case 'technicians':
        return (
          <div className="p-8 text-center bg-white rounded-xl border border-dashed border-slate-300">
            <h2 className="text-xl font-bold text-slate-700">Technician Management</h2>
            <p className="text-slate-500">Feature not implemented in this demo.</p>
          </div>
        );
      default:
        return <div>Not found</div>;
    }
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <>
      <Layout 
        user={user} 
        onLogout={handleLogout} 
        activeScreen={activeScreen} 
        onNavigate={(screen) => {
          setActiveScreen(screen);
          setSelectedBookingId(null);
        }}
      >
        {renderContent()}
      </Layout>
      {showInvoice && (
        <Invoice booking={showInvoice} onClose={() => setShowInvoice(null)} />
      )}
    </>
  );
};

export default App;