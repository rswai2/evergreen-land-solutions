
import React, { useState } from 'react';
import { Heart, Sprout, Globe, Check } from 'lucide-react';

const LegacyFund: React.FC = () => {
  const [selectedTier, setSelectedTier] = useState<number | null>(1);
  const [isContributing, setIsContributing] = useState(false);

  const tiers = [
    { amt: '$50', impact: 'Plants 10 saplings in protected zones' },
    { amt: '$250', impact: 'Restores 0.5 acres of shoreline' },
    { amt: '$1,000', impact: 'Full forest health audit for a local NGO' }
  ];

  const handleContribute = () => {
    setIsContributing(true);
    setTimeout(() => {
      alert(`Thank you for your ${tiers[selectedTier || 0].amt} contribution! Redirecting to secure portal...`);
      setIsContributing(false);
    }, 800);
  };

  return (
    <section id="legacy" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-evergreen rounded-3xl p-8 lg:p-20 relative text-white">
          <div className="absolute top-0 right-0 w-64 h-64 bg-action-orange/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
          
          <div className="grid lg:grid-cols-2 gap-16 items-center relative z-10">
            <div>
              <div className="inline-flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-full mb-8">
                <Heart className="w-4 h-4 text-action-orange fill-current" />
                <span className="text-xs font-bold uppercase tracking-widest">The EverGreen Legacy Fund</span>
              </div>
              <h2 className="text-4xl lg:text-6xl font-heading font-extrabold mb-8 leading-tight">
                For Every Acre Cleared, We Plant <span className="text-action-orange">Ten</span>.
              </h2>
              <p className="text-slate-300 text-lg mb-10 leading-relaxed">
                Sustainability isn't just a buzzword. For every project completed, EverGreen contributes 5% of profits to our reforestation initiative. Join our mission to restore 1 Million acres by 2030.
              </p>
              <div className="flex flex-wrap gap-8">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white/5 rounded flex items-center justify-center"><Sprout className="text-action-orange" /></div>
                  <div>
                    <p className="text-2xl font-bold font-heading">450k+</p>
                    <p className="text-xs text-slate-400 uppercase tracking-widest">Trees Planted</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white/5 rounded flex items-center justify-center"><Globe className="text-action-orange" /></div>
                  <div>
                    <p className="text-2xl font-bold font-heading">12 States</p>
                    <p className="text-xs text-slate-400 uppercase tracking-widest">Active Restoration</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white text-slate-900 p-10 rounded-2xl shadow-2xl">
              <h3 className="text-2xl font-heading font-bold text-evergreen mb-6 text-center">Make a Contribution</h3>
              <div className="space-y-4 mb-8">
                {tiers.map((tier, i) => (
                  <button 
                    key={i} 
                    onClick={() => setSelectedTier(i)}
                    className={`w-full flex items-center justify-between p-4 border rounded-lg transition-all group ${
                      selectedTier === i ? 'border-action-orange bg-orange-50' : 'border-slate-200 hover:border-action-orange hover:bg-slate-50'
                    }`}
                  >
                    <div className="text-left">
                      <p className={`font-bold ${selectedTier === i ? 'text-action-orange' : 'text-evergreen'}`}>{tier.amt}</p>
                      <p className="text-xs text-slate-400">{tier.impact}</p>
                    </div>
                    <div className={`w-6 h-6 rounded-full border flex items-center justify-center transition-all ${
                      selectedTier === i ? 'bg-action-orange border-action-orange' : 'border-slate-300'
                    }`}>
                      {selectedTier === i && <Check className="w-3 h-3 text-white" />}
                    </div>
                  </button>
                ))}
              </div>
              <button 
                onClick={handleContribute}
                disabled={selectedTier === null || isContributing}
                className="w-full bg-evergreen text-white py-4 rounded-lg font-bold hover:bg-slate-800 transition-all active:scale-[0.98] disabled:opacity-50"
              >
                {isContributing ? 'Processing...' : 'Contribute Now'}
              </button>
              <p className="text-center text-[10px] text-slate-400 mt-4 uppercase tracking-[0.2em]">All contributions are 100% tax-deductible</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LegacyFund;
