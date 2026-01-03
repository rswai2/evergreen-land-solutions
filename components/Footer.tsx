
import React from 'react';
import { Linkedin, Instagram, Facebook, MapPin, Mail, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  const handleNav = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-4 gap-12 mb-20">
        <div className="col-span-1 lg:col-span-1">
          <div className="flex items-center space-x-2 mb-6 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-8 h-8 bg-action-orange rounded flex items-center justify-center">
              <span className="text-white font-bold text-lg">E</span>
            </div>
            <span className="font-heading font-extrabold text-xl tracking-tighter">EVERGREEN</span>
          </div>
          <p className="text-slate-400 leading-relaxed mb-8">
            Industrial-grade land management solutions with a focus on long-term ecological sustainability.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-action-orange transition-colors"><Linkedin className="w-5 h-5" /></a>
            <a href="https://www.instagram.com/" className="p-2 bg-white/5 rounded-full hover:bg-action-orange transition-colors"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-action-orange transition-colors"><Facebook className="w-5 h-5" /></a>
          </div>
        </div>

        <div>
          <h4 className="font-heading font-bold text-lg mb-6 text-white/50 uppercase tracking-widest text-sm">Navigation</h4>
          <ul className="space-y-4 text-slate-400 font-medium">
            <li><a href="#services" onClick={(e) => handleNav(e, 'services')} className="hover:text-action-orange transition-colors">Our Services</a></li>
            <li><a href="#about" onClick={(e) => handleNav(e, 'about')} className="hover:text-action-orange transition-colors">About EverGreen</a></li>
            <li><a href="#experience" onClick={(e) => handleNav(e, 'experience')} className="hover:text-action-orange transition-colors">The Fleet & Experience</a></li>
            <li><a href="#results" onClick={(e) => handleNav(e, 'results')} className="hover:text-action-orange transition-colors">Success Stories</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-bold text-lg mb-6 text-white/50 uppercase tracking-widest text-sm">Contact Us</h4>
          <ul className="space-y-6 text-slate-400">
            <li className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-action-orange flex-shrink-0" />
              <span>P.O.BOX 12118, Arusha Tanzania</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone className="w-5 h-5 text-action-orange flex-shrink-0" />
              <span>+255 752 432 778</span>
            </li>
            <li className="flex items-center space-x-3">
              <Mail className="w-5 h-5 text-action-orange flex-shrink-0" />
              <span>projects@evergreen.com</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-bold text-lg mb-6 text-white/50 uppercase tracking-widest text-sm">Instant Connect</h4>
          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Subscribed to newsletter!'); }}>
            <input 
              required
              type="email" 
              placeholder="Your Email Address" 
              className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 focus:outline-none focus:border-action-orange"
            />
            <button className="w-full bg-action-orange py-3 rounded-sm font-bold uppercase text-xs tracking-[0.2em] hover-action-orange transition-all active:scale-[0.98]">
              Send Message
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500 font-medium">
        <p>© 2024 EverGreen Forestry & Land Management. All Rights Reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
