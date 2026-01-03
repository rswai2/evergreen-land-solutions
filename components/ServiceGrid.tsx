
import React from 'react';
import { SERVICES } from '../constants';
import { ArrowUpRight } from 'lucide-react';

const ServiceGrid: React.FC = () => {
  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 text-center mb-16">
        <h2 className="text-slate-500 text-xs font-bold uppercase tracking-[0.3em] mb-4">Core Competencies</h2>
        <h3 className="text-4xl lg:text-5xl font-heading font-extrabold text-evergreen">
          Precision Engineering. Ecological Integrity.
        </h3>
      </div>

      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8">
        {SERVICES.map((service) => (
          <div 
            key={service.id} 
            onClick={scrollToContact}
            className="group relative overflow-hidden bg-slate-50 rounded-lg border border-slate-200 hover:border-evergreen transition-all cursor-pointer"
          >
            <div className="h-64 overflow-hidden">
              <img 
                src={service.image} 
                alt={service.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </div>
            <div className="p-8">
              <h4 className="text-2xl font-heading font-bold text-evergreen mb-3">{service.title}</h4>
              <p className="text-slate-600 mb-6 leading-relaxed">{service.description}</p>
              
              <div className="bg-evergreen/5 p-4 rounded mb-6 border-l-4 border-evergreen">
                <p className="text-sm font-bold text-evergreen">
                  <span className="text-action-orange uppercase text-[10px] tracking-widest block mb-1">Key Benefit</span>
                  {service.benefit}
                </p>
              </div>

              <span className="inline-flex items-center space-x-2 text-action-orange font-bold uppercase text-xs tracking-widest group-hover:underline">
                <span>Inquire Now</span>
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServiceGrid;
