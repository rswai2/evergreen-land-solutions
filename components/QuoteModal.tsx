
import React from 'react';
import { X, CheckCircle } from 'lucide-react';
import { ModalType } from '../types';

interface QuoteModalProps {
  type: ModalType;
  onClose: () => void;
}

const QuoteModal: React.FC<QuoteModalProps> = ({ type, onClose }) => {
  const isAudit = type === ModalType.AUDIT;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-md" onClick={onClose}></div>
      
      <div className="relative bg-white w-full max-w-lg rounded-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-900 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="p-8 lg:p-12">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-heading font-extrabold text-evergreen mb-4">
              {isAudit ? 'Get Your Free Audit' : 'Request an Estimate'}
            </h2>
            <p className="text-slate-600">
              {isAudit 
                ? 'Fill in your details to receive our 15-point PDF guide.' 
                : 'Share a few details about your project and we will be in touch within 24 hours.'}
            </p>
          </div>

          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert("Lead Captured! (Mock)"); onClose(); }}>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Full Name</label>
              <input 
                required
                type="text" 
                className="w-full bg-slate-50 border border-slate-200 rounded-sm px-4 py-3 focus:outline-none focus:border-evergreen"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Email Address</label>
              <input 
                required
                type="email" 
                className="w-full bg-slate-50 border border-slate-200 rounded-sm px-4 py-3 focus:outline-none focus:border-evergreen"
                placeholder="john@company.com"
              />
            </div>

            {!isAudit && (
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Service Type</label>
                <select className="w-full bg-slate-50 border border-slate-200 rounded-sm px-4 py-3 focus:outline-none focus:border-evergreen">
                  <option>Land Clearing</option>
                  <option>Forestry Management</option>
                  <option>Arboriculture</option>
                  <option>Emergency Removal</option>
                </select>
              </div>
            )}

            <button 
              type="submit"
              className="w-full bg-action-orange text-white py-4 rounded-sm font-bold text-lg hover-action-orange transition-all shadow-xl shadow-orange-500/20"
            >
              {isAudit ? 'Send My Audit Now' : 'Send Quote Request'}
            </button>
            
            <div className="flex items-center justify-center space-x-2 text-xs text-slate-400 font-medium">
              <CheckCircle className="w-4 h-4 text-emerald-500" />
              <span>We never share your data. Secure SSL handling.</span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default QuoteModal;
