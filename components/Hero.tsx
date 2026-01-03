
import React from 'react';
import { Play } from 'lucide-react';

interface HeroProps {
  onOpenQuote: () => void;
}

const Hero: React.FC<HeroProps> = ({ onOpenQuote }) => {
  const scrollToResults = () => {
    document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-screen min-h-[700px] flex items-center pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2560&auto=format&fit=crop" 
          alt="Lush forest canopy"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-slate-900/40 backdrop-brightness-75"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
        <div className="text-white">
          <div className="inline-block px-4 py-1.5 mb-6 bg-action-orange/90 text-white text-xs font-bold tracking-[0.2em] uppercase rounded-sm">
            Industrial Land Solutions
          </div>
          <h1 className="text-5xl lg:text-7xl font-heading font-extrabold leading-[1.1] mb-8">
            Precision Land Management for a <span className="text-action-orange">Sustainable</span> Future.
          </h1>
          <p className="text-lg lg:text-xl text-slate-100 mb-10 leading-relaxed max-w-xl">
            Our advanced fleet ensures your project is completed 30% faster with minimal soil impact. We merge modern machinery with ecological expertise.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={onOpenQuote}
              className="bg-action-orange text-white px-8 py-4 rounded-sm font-bold text-lg hover-action-orange transition-all flex items-center justify-center space-x-2 active:scale-95"
            >
              <span>Get a Free Quote</span>
            </button>
            <button 
              onClick={scrollToResults}
              className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-sm font-bold text-lg hover:bg-white/20 transition-all flex items-center justify-center space-x-2 active:scale-95"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>View Our Projects</span>
            </button>
          </div>
        </div>

        <div className="hidden lg:block">
          <div className="bg-slate-900/80 backdrop-blur-xl p-8 rounded-lg border border-white/10 shadow-2xl">
            <h3 className="text-white font-heading font-bold text-2xl mb-6">Our Impact in Numbers</h3>
            <div className="space-y-6">
              {[
                { label: 'Acreage Managed', val: '120k+', sub: 'Last 12 Months' },
                { label: 'Faster Execution', val: '30%', sub: 'vs. Industry Standard' },
                { label: 'Forest Restoration', val: '98%', sub: 'Retention Rate' },
              ].map((stat, i) => (
                <div key={i} className="flex justify-between items-end border-b border-white/10 pb-4">
                  <div>
                    <p className="text-slate-400 text-sm font-bold uppercase tracking-wider">{stat.label}</p>
                    <p className="text-white text-4xl font-extrabold">{stat.val}</p>
                  </div>
                  <p className="text-action-orange text-xs font-bold">{stat.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
