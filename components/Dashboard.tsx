
import React from 'react';
import { User } from '../types';

interface DashboardProps {
  user: User;
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50">
      <div className="w-full max-w-2xl p-8 bg-white rounded-lg shadow-lg text-center">
        <h1 className="text-4xl font-bold text-evergreen mb-4">Welcome to Your Dashboard</h1>
        <p className="text-lg text-slate-600 mb-8">Hello, <span className="font-bold">{user.email}</span>!</p>
        <button 
          onClick={onLogout}
          className="bg-action-orange text-white px-8 py-3 rounded-sm font-bold hover-action-orange transition-all"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
