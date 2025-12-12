import React from 'react';
import { UserRole } from '../types';
import { Wrench, ShieldCheck, User } from 'lucide-react';

interface LoginProps {
  onLogin: (role: UserRole) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-blue-700 p-8 text-center">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Wrench className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white">Classic Auto Air</h1>
          <p className="text-blue-100 mt-2">Internal Management System</p>
        </div>
        
        <div className="p-8">
          <p className="text-center text-slate-500 mb-8 font-medium">Select your role to continue</p>
          
          <div className="space-y-4">
            <button
              onClick={() => onLogin(UserRole.ADMIN)}
              className="w-full flex items-center p-4 border border-slate-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all group"
            >
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div className="ml-4 text-left">
                <h3 className="font-bold text-slate-900">Business Owner</h3>
                <p className="text-sm text-slate-500">Access full dashboard & assignment</p>
              </div>
            </button>

            <button
              onClick={() => onLogin(UserRole.TECHNICIAN)}
              className="w-full flex items-center p-4 border border-slate-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all group"
            >
              <div className="w-12 h-12 bg-green-100 text-green-600 rounded-lg flex items-center justify-center group-hover:bg-green-600 group-hover:text-white transition-colors">
                <User className="w-6 h-6" />
              </div>
              <div className="ml-4 text-left">
                <h3 className="font-bold text-slate-900">Technician</h3>
                <p className="text-sm text-slate-500">View assigned jobs & update status</p>
              </div>
            </button>
          </div>
          
          <div className="mt-8 text-center">
             <p className="text-xs text-slate-400">
               Demo Application &copy; {new Date().getFullYear()} Classic Auto Air
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;