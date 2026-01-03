
import React from 'react';
import { TRUST_LOGOS } from '../constants';

const TrustBar: React.FC = () => {
  return (
    <div className="bg-slate-50 border-y border-slate-200 py-10">
      <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center md:justify-between items-center gap-8">
        <p className="text-slate-400 text-xs font-bold uppercase tracking-[0.3em] w-full md:w-auto text-center md:text-left mb-4 md:mb-0">
          Trusted Certifications
        </p>
        {TRUST_LOGOS.map((logo, i) => (
          <a 
            key={i} 
            href="#" 
            onClick={(e) => { e.preventDefault(); alert(`Verifying ${logo.name} credentials...`); }}
            className="flex items-center space-x-3 opacity-60 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 cursor-pointer group"
          >
            <div className="group-hover:scale-110 transition-transform">{logo.icon}</div>
            <span className="font-heading font-bold text-sm text-slate-500 uppercase group-hover:text-evergreen transition-colors">{logo.name}</span>
          </a>
        ))}
      </div>
    </div>
  );
};

export default TrustBar;
