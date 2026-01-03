
import React from 'react';
import { Award, Shield, Timer, HardHat } from 'lucide-react';

const Experience: React.FC = () => {
  const stats = [
    { icon: <Timer className="w-8 h-8" />, title: '30% Faster', desc: 'Advanced mulching tech reduces turnaround time significantly.' },
    { icon: <Shield className="w-8 h-8" />, title: '$10M Insurance', desc: 'Fully bonded and insured for high-liability industrial sites.' },
    { icon: <Award className="w-8 h-8" />, title: '500+ Projects', desc: 'Successfully executed for both government and private sectors.' },
    { icon: <HardHat className="w-8 h-8" />, title: 'Zero Incidents', desc: 'An industry-leading safety record with strict OHS protocols.' }
  ];

  return (
    <section id="experience" className="py-24 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-action-orange text-xs font-bold uppercase tracking-[0.3em] mb-4">Proven Expertise</h2>
            <h3 className="text-4xl lg:text-5xl font-heading font-extrabold mb-8 leading-tight">
              A Quarter Century of Technical Excellence.
            </h3>
            <p className="text-slate-400 text-lg mb-10 leading-relaxed">
              Our experience spans from delicate shoreline restoration to massive 1,000+ acre industrial clearings. We don't just guess—we use LIDAR mapping and soil analysis to ensure every cut is strategic.
            </p>
            <div className="grid sm:grid-cols-2 gap-8">
              {stats.map((stat, i) => (
                <div key={i} className="flex flex-col space-y-3">
                  <div className="text-action-orange">{stat.icon}</div>
                  <h4 className="text-xl font-heading font-bold">{stat.title}</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">{stat.desc}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-white/5 p-1 rounded-lg border border-white/10 overflow-hidden relative group">
            <img 
              src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=2626&auto=format&fit=crop" 
              alt="Heavy Machinery" 
              className="rounded-lg opacity-80 group-hover:opacity-100 transition-opacity grayscale hover:grayscale-0 duration-700"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-action-orange/90 p-6 rounded-sm shadow-2xl backdrop-blur-sm text-center">
                <p className="text-4xl font-extrabold font-heading">#1</p>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em]">Rated in WA State</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
