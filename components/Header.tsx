
import React from 'react';
import { Phone, ArrowRight, Edit, User as UserIcon } from 'lucide-react';
import { User } from '../types';

interface HeaderProps {
  onOpenQuote: () => void;
  onOpenBlog: () => void;
  onOpenAdminAuth: () => void;
  onLogout: () => void;
  isAdmin: boolean;
  currentUser: User | null;
  setShowDashboard: (show: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenQuote, onOpenBlog, onOpenAdminAuth, onLogout, isAdmin, currentUser, setShowDashboard }) => {
  const handleHomeClick = () => {
    setShowDashboard(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        <button onClick={handleHomeClick} className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
          <div className="w-10 h-10 bg-evergreen rounded flex items-center justify-center">
            <span className="text-white font-bold text-xl">E</span>
          </div>
          <span className="font-heading font-extrabold text-xl tracking-tighter text-evergreen">
            EVERGREEN
          </span>
        </button>

        <nav className="hidden xl:flex items-center space-x-6 text-[11px] font-bold text-slate-500 uppercase tracking-widest">
          <button onClick={handleHomeClick} className="hover:text-evergreen transition-colors">Home</button>
          <a href="#about" className="hover:text-evergreen transition-colors">About Us</a>
          <a href="#experience" className="hover:text-evergreen transition-colors">Experience</a>
          <a href="#services" className="hover:text-evergreen transition-colors">Services</a>
          {isAdmin && (
            <button onClick={() => setShowDashboard(true)} className="hover:text-evergreen transition-colors">Dashboard</button>
          )}
          <a href="#legacy" className="hover:text-evergreen transition-colors">Legacy Fund</a>
          <a href="#contact" className="hover:text-evergreen transition-colors">Contact</a>
        </nav>

        <div className="flex items-center space-x-4">
          <a href="tel:+1800FORESTRY" className="hidden lg:flex items-center space-x-2 text-evergreen font-bold text-sm">
            <Phone className="w-4 h-4 text-action-orange" />
            <span>+255 752 432 778</span>
          </a>
          <button 
            onClick={onOpenQuote}
            className="bg-action-orange text-white px-5 py-2.5 rounded-sm font-bold text-xs flex items-center space-x-2 hover-action-orange transition-all shadow-lg shadow-orange-500/20"
          >
            <span>GET A QUOTE</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          {isAdmin && currentUser ? (
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm">
                <UserIcon className="w-4 h-4 text-slate-500" />
                <span className="text-slate-500 font-bold">{currentUser.email}</span>
              </div>
              <button 
                onClick={onLogout}
                className="bg-slate-200 text-slate-600 px-5 py-2.5 rounded-sm font-bold text-xs flex items-center space-x-2 hover:bg-slate-300 transition-all"
              >
                <span>LOGOUT</span>
              </button>
            </div>
          ) : (
            <button 
              onClick={onOpenAdminAuth}
              className="bg-slate-200 text-slate-600 px-5 py-2.5 rounded-sm font-bold text-xs flex items-center space-x-2 hover:bg-slate-300 transition-all"
            >
              <span>LOGIN</span>
            </button>
          )}
          {isAdmin && (
            <button 
              onClick={onOpenBlog}
              className="bg-blue-500 text-white px-5 py-2.5 rounded-sm font-bold text-xs flex items-center space-x-2 hover:bg-blue-600 transition-all"
            >
              <Edit className="w-4 h-4" />
              <span>NEW POST</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
