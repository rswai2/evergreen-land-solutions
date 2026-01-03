
import React from 'react';
import { TESTIMONIALS, PROJECTS } from '../constants';
import { Quote } from 'lucide-react';

const SocialProof: React.FC = () => {
  return (
    <section id="results" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-slate-500 text-xs font-bold uppercase tracking-[0.3em] mb-4">Proof of Excellence</h2>
          <h3 className="text-4xl lg:text-5xl font-heading font-extrabold text-evergreen">
            Results That Speak for Themselves.
          </h3>
        </div>

        {/* Before/After Gallery */}
        <div className="mb-24">
          {PROJECTS.map((proj) => (
            <div key={proj.id} className="grid lg:grid-cols-2 gap-4 rounded-xl overflow-hidden shadow-2xl bg-white p-2">
              <div className="relative h-[500px]">
                <img src={proj.before} alt="Before" className="w-full h-full object-cover rounded-lg" />
                <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1 rounded tracking-widest">BEFORE</div>
              </div>
              <div className="relative h-[500px]">
                <img src={proj.after} alt="After" className="w-full h-full object-cover rounded-lg" />
                <div className="absolute top-4 left-4 bg-action-orange text-white text-[10px] font-bold px-3 py-1 rounded tracking-widest">AFTER</div>
                <div className="absolute bottom-8 left-8 right-8 text-white p-6 bg-evergreen/95 backdrop-blur-md rounded-lg shadow-2xl border border-white/10">
                   <p className="font-heading font-extrabold text-2xl mb-2">{proj.title}</p>
                   <p className="text-sm opacity-90 leading-relaxed font-medium">
                     Successfully restored 15 acres of degraded land. Within 6 months of precision management, local fauna including deer and avian species have returned to the habitat.
                   </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-2 gap-12">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-white p-10 rounded-lg shadow-sm border border-slate-200 relative">
              <Quote className="absolute top-10 right-10 w-12 h-12 text-slate-100" />
              <p className="text-xl text-slate-600 italic mb-8 leading-relaxed">"{t.quote}"</p>
              <div className="flex items-center space-x-4">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full grayscale" />
                <div>
                  <p className="font-bold text-evergreen">{t.name}</p>
                  <p className="text-sm text-slate-400 font-medium uppercase tracking-wider">{t.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
