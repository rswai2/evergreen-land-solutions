
import React from 'react';
import { X, Briefcase, GraduationCap, Award, MapPin, Mail, Phone, ExternalLink } from 'lucide-react';

interface CVModalProps {
  onClose: () => void;
}

const CVModal: React.FC<CVModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center px-4 py-10 overflow-y-auto">
      <div className="fixed inset-0 bg-slate-900/90 backdrop-blur-lg" onClick={onClose}></div>
      
      <div className="relative bg-white w-full max-w-4xl rounded-2xl shadow-3xl overflow-hidden animate-in fade-in zoom-in duration-300">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-slate-400 hover:text-slate-900 transition-colors z-20"
        >
          <X className="w-8 h-8" />
        </button>

        <div className="grid lg:grid-cols-3">
          {/* Sidebar */}
          <div className="bg-slate-900 text-white p-10 lg:p-12">
            <div className="mb-10 text-center lg:text-left">
              <div className="w-32 h-32 lg:w-40 lg:h-40 rounded-xl overflow-hidden border-4 border-white/10 mx-auto lg:mx-0 mb-6 shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1506272517162-3cd64c4d9142?q=80&w=800&auto=format&fit=crop" 
                  alt="Raphael John" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h2 className="text-3xl font-heading font-extrabold mb-1">Raphael John</h2>
              <p className="text-action-orange font-bold uppercase tracking-widest text-xs">Managing Director</p>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-4 border-b border-white/10 pb-2">Contact</h3>
                <ul className="space-y-4 text-sm font-medium">
                  <li className="flex items-center space-x-3 text-slate-300">
                    <Mail className="w-4 h-4 text-action-orange" />
                    <span>raphael.j@evergreen.com</span>
                  </li>
                  <li className="flex items-center space-x-3 text-slate-300">
                    <Phone className="w-4 h-4 text-action-orange" />
                    <span>+255 787 514 578</span>
                  </li>
                  <li className="flex items-center space-x-3 text-slate-300">
                    <MapPin className="w-4 h-4 text-action-orange" />
                    <span>Arusha Tanzania</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-4 border-b border-white/10 pb-2">Technical Proficiency</h3>
                <div className="flex flex-wrap gap-2">
                  {['LIDAR Analysis', 'GIS Systems', 'Forestry Mulching', 'OHS Compliance', 'Land Reclamation'].map((tag) => (
                    <span key={tag} className="px-3 py-1 bg-white/5 rounded-full text-[10px] font-bold uppercase tracking-wider text-slate-300 border border-white/10">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 p-10 lg:p-16 h-[80vh] overflow-y-auto">
            <section className="mb-12">
              <h3 className="text-evergreen font-heading font-extrabold text-2xl mb-4 flex items-center space-x-3">
                <Briefcase className="w-6 h-6 text-action-orange" />
                <span>Executive Profile</span>
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Strategic leader in the industrial land management sector with over 25 years of cross-disciplinary experience. Specialized in combining high-throughput machinery with ecological preservation protocols. Proven track record in managing 1,000+ acre projects for government, utility, and private development sectors.
              </p>
            </section>

            <section className="mb-12">
              <h3 className="text-evergreen font-heading font-extrabold text-2xl mb-6 flex items-center space-x-3">
                <Award className="w-6 h-6 text-action-orange" />
                <span>Professional Experience</span>
              </h3>
              <div className="space-y-10">
                <div className="relative pl-8 border-l-2 border-slate-100">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-action-orange"></div>
                  <div className="mb-1 flex justify-between items-start">
                    <h4 className="font-heading font-bold text-lg text-evergreen">Managing Director</h4>
                    <span className="text-xs font-bold text-slate-400">2012 – PRESENT</span>
                  </div>
                  <p className="text-slate-500 font-bold mb-3 uppercase tracking-wider text-xs">EverGreen Forestry & Land Management</p>
                  <ul className="text-sm text-slate-600 space-y-2 list-disc pl-4">
                    <li>Pioneered the 'Precision Mulching' protocol, increasing clearing speeds by 30%.</li>
                    <li>Scaled operations from local service to multi-state industrial provider.</li>
                    <li>Developed proprietary LIDAR integration for soil health diagnostics.</li>
                  </ul>
                </div>

                <div className="relative pl-8 border-l-2 border-slate-100">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-slate-300"></div>
                  <div className="mb-1 flex justify-between items-start">
                    <h4 className="font-heading font-bold text-lg text-evergreen">Senior Environmental Engineer</h4>
                    <span className="text-xs font-bold text-slate-400">2005 – 2012</span>
                  </div>
                  <p className="text-slate-500 font-bold mb-3 uppercase tracking-wider text-xs">Northern Reclamation Group</p>
                  <p className="text-sm text-slate-600">Managed complex shoreline restoration projects and industrial site decommissioning, ensuring 100% compliance with federal EPA guidelines.</p>
                </div>
              </div>
            </section>

            <section>
              <h3 className="text-evergreen font-heading font-extrabold text-2xl mb-6 flex items-center space-x-3">
                <GraduationCap className="w-6 h-6 text-action-orange" />
                <span>Academic Foundation</span>
              </h3>
              <div className="space-y-6">
                <div>
                  <h4 className="font-heading font-bold text-lg text-evergreen">Bachelor of Science in Forestry</h4>
                  <p className="text-slate-500 font-medium text-sm">SUA</p>
                </div>
              </div>
            </section>

            <div className="mt-16 p-8 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
              <div>
                <p className="font-bold text-evergreen mb-1">Download Full Portfolio</p>
                <p className="text-xs text-slate-400 uppercase tracking-widest">Technical Drawings & Case Studies</p>
              </div>
              <button className="bg-action-orange text-white px-6 py-3 rounded-sm font-bold text-xs flex items-center space-x-2 hover-action-orange transition-all">
                <span>PDF VERSION</span>
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CVModal;
