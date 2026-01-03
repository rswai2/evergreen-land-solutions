
import React from 'react';
import { Send, MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-3 gap-16">
          <div className="lg:col-span-1">
            <h2 className="text-slate-500 text-xs font-bold uppercase tracking-[0.3em] mb-4">Direct Communication</h2>
            <h3 className="text-4xl font-heading font-extrabold text-evergreen mb-8">Let's Discuss Your Project.</h3>
            
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="bg-evergreen p-3 rounded-lg"><MapPin className="text-white w-5 h-5" /></div>
                <div>
                  <h4 className="font-bold text-evergreen">Main Office</h4>
                  <p className="text-slate-500 text-sm">Arusha</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-evergreen p-3 rounded-lg"><Phone className="text-white w-5 h-5" /></div>
                <div>
                  <h4 className="font-bold text-evergreen">Technical Support</h4>
                  <p className="text-slate-500 text-sm">+255 752 432 778<br />Mon-Fri, 7am - 6pm PST</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-evergreen p-3 rounded-lg"><Clock className="text-white w-5 h-5" /></div>
                <div>
                  <h4 className="font-bold text-evergreen">Rapid Response</h4>
                  <p className="text-slate-500 text-sm">Emergency arboriculture available 24/7 for existing clients.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white p-8 lg:p-12 rounded-2xl shadow-xl border border-slate-100">
              <form className="grid md:grid-cols-2 gap-6" onSubmit={(e) => { e.preventDefault(); alert('Message sent!'); }}>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase text-slate-400 tracking-widest">Your Full Name</label>
                  <input required type="text" placeholder="John Sterling" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 focus:outline-none focus:border-action-orange transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase text-slate-400 tracking-widest">Email Address</label>
                  <input required type="email" placeholder="john@company.com" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 focus:outline-none focus:border-action-orange transition-all" />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-[10px] font-bold uppercase text-slate-400 tracking-widest">Project Category</label>
                  <select className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 focus:outline-none focus:border-action-orange transition-all">
                    <option>Commercial Land Clearing</option>
                    <option>Utility ROW Maintenance</option>
                    <option>Forest Health Audit</option>
                    <option>Residential Arboriculture</option>
                  </select>
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-[10px] font-bold uppercase text-slate-400 tracking-widest">Project Details</label>
                  <textarea rows={4} placeholder="Briefly describe the acreage, location, and desired outcome..." className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 focus:outline-none focus:border-action-orange transition-all resize-none"></textarea>
                </div>
                <div className="md:col-span-2">
                  <button type="submit" className="bg-evergreen text-white px-10 py-4 rounded-lg font-bold flex items-center space-x-3 hover:bg-slate-800 transition-all shadow-lg">
                    <span>Send Message</span>
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
