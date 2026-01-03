
import React from 'react';
import { MessageSquare, Zap, RefreshCcw } from 'lucide-react';

const ProcessSection: React.FC = () => {
  const steps = [
    {
      icon: <MessageSquare className="w-10 h-10 text-evergreen" />,
      title: 'Consultation',
      desc: 'On-site technical assessment and risk analysis of your terrain.'
    },
    {
      icon: <Zap className="w-10 h-10 text-evergreen" />,
      title: 'Execution',
      desc: 'Rapid deployment of industrial-grade machinery for efficient clearing.'
    },
    {
      icon: <RefreshCcw className="w-10 h-10 text-evergreen" />,
      title: 'Restoration',
      desc: 'Soil stabilization and ecosystem restoration to ensure long-term health.'
    }
  ];

  return (
    <section id="process" className="py-24 bg-evergreen text-white relative overflow-hidden">
      {/* Decorative SVG Pattern */}
      <div className="absolute top-0 right-0 opacity-5 pointer-events-none">
        <svg width="400" height="400" viewBox="0 0 100 100">
           <path d="M0,50 Q25,0 50,50 T100,50" fill="none" stroke="white" strokeWidth="0.5" />
           <path d="M0,60 Q25,10 50,60 T100,60" fill="none" stroke="white" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        <div className="max-w-2xl mb-16">
          <h2 className="text-action-orange text-xs font-bold uppercase tracking-[0.3em] mb-4">Engineered Workflow</h2>
          <h3 className="text-4xl lg:text-5xl font-heading font-extrabold mb-6">
            From Initial Survey to Final Restoration.
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-12 relative">
          {/* Connector Line for Desktop */}
          <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-white/10 -z-0"></div>
          
          {steps.map((step, i) => (
            <div key={i} className="relative z-10 flex flex-col items-center md:items-start text-center md:text-left">
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-8 shadow-2xl">
                {step.icon}
              </div>
              <div className="bg-action-orange text-white text-[10px] font-bold px-2 py-0.5 rounded-full mb-4 inline-block">
                STEP 0{i+1}
              </div>
              <h4 className="text-2xl font-heading font-bold mb-4">{step.title}</h4>
              <p className="text-slate-300 leading-relaxed max-w-xs">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
