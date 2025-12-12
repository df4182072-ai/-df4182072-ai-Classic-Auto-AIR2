import React from 'react';
import { User, UserRole } from '../types';
import { LogOut, LayoutDashboard, Wrench, Settings, UserCircle, Menu } from 'lucide-react';

interface LayoutProps {
  user: User;
  onLogout: () => void;
  children: React.ReactNode;
  activeScreen: string;
  onNavigate: (screen: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ user, onLogout, children, activeScreen, onNavigate }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const NavItem = ({ screen, icon: Icon, label }: { screen: string; icon: any; label: string }) => (
    <button
      onClick={() => {
        onNavigate(screen);
        setIsMobileMenuOpen(false);
      }}
      className={`flex items-center w-full px-4 py-3 text-sm font-medium transition-colors ${
        activeScreen === screen
          ? 'bg-blue-50 text-blue-700 border-r-4 border-blue-700'
          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
      }`}
    >
      <Icon className="w-5 h-5 mr-3" />
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Mobile Header */}
      <div className="md:hidden bg-white border-b border-slate-200 p-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
           <div className="w-8 h-8 bg-blue-700 rounded-lg flex items-center justify-center text-white font-bold">C</div>
           <span className="font-bold text-slate-800">Classic Auto Air</span>
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          <Menu className="w-6 h-6 text-slate-600" />
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 transform transition-transform duration-200 ease-in-out md:translate-x-0 md:relative md:flex md:flex-col
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6 border-b border-slate-100 flex items-center space-x-3">
           <div className="w-10 h-10 bg-gradient-to-br from-blue-700 to-blue-500 rounded-lg flex items-center justify-center text-white shadow-md">
             <Wrench className="w-6 h-6" />
           </div>
           <div>
             <h1 className="font-bold text-slate-800 text-lg leading-tight">Classic Auto</h1>
             <p className="text-xs text-blue-600 font-medium tracking-wide">AIR CONDITIONING</p>
           </div>
        </div>

        <nav className="flex-1 py-6 space-y-1">
          <NavItem screen="dashboard" icon={LayoutDashboard} label="Dashboard" />
          {user.role === UserRole.ADMIN && (
             <NavItem screen="technicians" icon={UserCircle} label="Technicians" />
          )}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <div className="flex items-center p-3 mb-2 bg-slate-50 rounded-lg">
            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
              {user.name.charAt(0)}
            </div>
            <div className="ml-3 overflow-hidden">
              <p className="text-sm font-medium text-slate-900 truncate">{user.name}</p>
              <p className="text-xs text-slate-500 truncate capitalize">{user.role.toLowerCase()}</p>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="flex items-center w-full px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-md transition-colors"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto h-screen relative">
         {/* Overlay for mobile sidebar */}
        {isMobileMenuOpen && (
          <div 
            className="fixed inset-0 bg-black/20 z-40 md:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          ></div>
        )}
        <div className="p-6 md:p-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;