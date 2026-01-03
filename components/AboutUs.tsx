
import React from 'react';
import { ShieldCheck, Users } from 'lucide-react';

interface AboutUsProps {
  onOpenCV?: () => void;
}

const AboutUs: React.FC<AboutUsProps> = ({ onOpenCV }) => {
  const scrollToExperience = () => {
    document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
  };

  const leaders = [
    {
      id: 'raphael',
      name: 'Raphael John',
      role: 'Managing Director',
      image: 'https://images.unsplash.com/photo-1506272517162-3cd64c4d9142?q=80&w=800&auto=format&fit=crop', 
      bio: 'Leading EverGreen with over two decades of experience in industrial land reclamation and sustainable forestry practices.'
    },
    {
      id: 'elena',
      name: 'Elena Vance',
      role: 'Assistant Director',
      image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=800&auto=format&fit=crop',
      bio: 'Specializing in environmental compliance and project coordination, ensuring every site meets rigorous ecological standards.'
    }
  ];

  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-start mb-24">
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1200&auto=format&fit=crop" 
                className="rounded-lg shadow-xl mt-12 w-full h-64 object-cover" 
                alt="Forestry Team" 
              />
              <img 
                src="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?q=80&w=1200&auto=format&fit=crop" 
                className="rounded-lg shadow-xl w-full h-64 object-cover" 
                alt="Arboriculture Expert" 
              />
            </div>
            <button 
              onClick={scrollToExperience}
              className="absolute -bottom-6 -right-6 bg-action-orange text-white p-8 rounded-sm shadow-2xl hidden md:block hover:scale-105 active:scale-95 transition-all text-left group z-10"
            >
              <p className="text-4xl font-extrabold font-heading">25+</p>
              <p className="text-xs font-bold uppercase tracking-widest opacity-80">Years of Integrity</p>
              <div className="mt-2 text-[10px] font-bold underline opacity-0 group-hover:opacity-100 transition-opacity">VIEW OUR FLEET →</div>
            </button>
          </div>
          
          <div>
            <h2 className="text-slate-500 text-xs font-bold uppercase tracking-[0.3em] mb-4">Our Philosophy</h2>
            <h3 className="text-4xl lg:text-5xl font-heading font-extrabold text-evergreen mb-8 leading-tight">
              We Don't Just Clear Land. We <span className="text-action-orange">Engineer</span> Environments.
            </h3>
            <p className="text-slate-600 text-lg mb-6 leading-relaxed">
              EverGreen was founded on a simple realization: traditional land management was destructive. We pioneered the "Industrial Eco-Modern" approach—combining heavy-duty capability with scientific precision.
            </p>
            <div className="space-y-4 mb-12">
              {[
                { title: 'The Mission', desc: 'To maximize property utility while preserving the ecological legacy for future generations.' },
                { title: 'The Fleet', desc: 'Operating the industry\'s most advanced low-impact mulchers and drone mapping systems.' },
                { title: 'The People', desc: 'Every crew is led by a Board Certified Master Arborist and a Safety Compliance Officer.' }
              ].map((item, i) => (
                <div key={i} className="flex space-x-4 border-l-2 border-slate-100 pl-6 py-2">
                  <div>
                    <h4 className="font-heading font-bold text-evergreen text-lg">{item.title}</h4>
                    <p className="text-slate-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Leadership Section */}
        <div className="pt-12 border-t border-slate-100">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div className="mb-6 md:mb-0">
              <div className="inline-flex items-center space-x-2 text-action-orange mb-4">
                <Users className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-[0.2em]">Our Leadership</span>
              </div>
              <h3 className="text-3xl font-heading font-extrabold text-evergreen">The Experts Behind EverGreen</h3>
            </div>
            <div className="flex items-center space-x-4 text-slate-400">
               <ShieldCheck className="w-8 h-8 text-emerald-500" />
               <p className="text-sm font-medium">Certified Industry Leaders<br/>Safety First Protocol</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {leaders.map((leader, i) => (
              <div key={i} className="group bg-slate-50 rounded-xl p-6 lg:p-10 flex flex-col sm:flex-row items-center sm:items-start gap-8 border border-transparent hover:border-slate-200 hover:bg-white transition-all duration-500 hover:shadow-2xl">
                <div className="w-32 h-32 lg:w-40 lg:h-40 rounded-lg overflow-hidden flex-shrink-0 border-4 border-white shadow-lg">
                  <img 
                    src={leader.image} 
                    alt={leader.name} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 sepia"
                  />
                </div>
                <div>
                  <h4 className="text-2xl font-heading font-bold text-evergreen mb-1">{leader.name}</h4>
                  <p className="text-action-orange font-bold text-sm uppercase tracking-widest mb-4">{leader.role}</p>
                  <p className="text-slate-500 text-sm leading-relaxed mb-6">
                    {leader.bio}
                  </p>
                  <div className="flex space-x-3">
                    <button className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 text-[10px] font-bold hover:bg-evergreen hover:text-white transition-colors">IN</button>
                    <button 
                      onClick={leader.id === 'raphael' ? onOpenCV : undefined}
                      className="w-12 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 text-[10px] font-bold hover:bg-action-orange hover:text-white transition-colors"
                    >
                      CV
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
