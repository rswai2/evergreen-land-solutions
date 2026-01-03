
import React from 'react';
import { Download, CheckCircle2 } from 'lucide-react';

interface LeadMagnetProps {
  onOpenAudit: () => void;
}

const LeadMagnet: React.FC<LeadMagnetProps> = ({ onOpenAudit }) => {
  return (
    <section className="py-20 bg-evergreen relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="bg-slate-900 rounded-2xl p-8 lg:p-16 flex flex-col lg:flex-row items-center gap-12 shadow-3xl border border-white/5">
          <div className="lg:w-1/2">
            <h2 className="text-white text-4xl lg:text-5xl font-heading font-extrabold mb-6">
              Is Your Land <span className="text-action-orange">Optimized</span>?
            </h2>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              Download our proprietary 15-point "Forest Health & Liability Audit" used by state parks and private developers to mitigate fire risk and maximize property value.
            </p>
            <ul className="space-y-4 mb-10">
              {['Fire Risk Assessment', 'Soil Erosion Diagnostics', 'Invasive Species Identification'].map((item, i) => (
                <li key={i} className="flex items-center space-x-3 text-slate-200 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-action-orange" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <button 
              onClick={onOpenAudit}
              className="bg-action-orange text-white px-8 py-4 rounded-sm font-bold flex items-center space-x-3 hover-action-orange transition-all"
            >
              <Download className="w-5 h-5" />
              <span>Get the Free Health Audit</span>
            </button>
          </div>
          <div className="lg:w-1/2 relative">
             <div className="bg-gradient-to-tr from-action-orange to-evergreen p-2 rounded-lg transform rotate-3 shadow-2xl">
               <img 
                src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?q=80&w=2682&auto=format&fit=crop" 
                alt="Beautiful healthy forest" 
                className="rounded-lg h-[400px] w-full object-cover"
               />
             </div>
             {/* Float badge */}
             <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded shadow-2xl text-evergreen">
                <p className="text-3xl font-extrabold font-heading">FREE</p>
                <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Limited Download</p>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeadMagnet;
