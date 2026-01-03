
import React, { useState } from 'react';
import { Plus, Minus, HelpCircle } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "How does your 'minimal soil impact' technology work?",
      a: "We utilize low-ground-pressure tracks and specialized forestry mulchers that distribute weight evenly. This prevents deep rutting and preserves the soil's organic structure, allowing for immediate replanting or development."
    },
    {
      q: "Are you equipped to handle steep or difficult terrain?",
      a: "Yes. Our fleet includes specialized hill-climber machinery and winch-assisted systems designed specifically for slopes up to 45 degrees, where traditional tractors would fail."
    },
    {
      q: "What is the typical lead time for a project?",
      a: "Depending on the season, we can typically mobilize a crew within 10-14 days of a signed contract. Our rapid-execution fleet often completes projects 30% faster than industry averages."
    },
    {
      q: "Is EverGreen insured for high-risk wildfire zones?",
      a: "We carry a specialized $10M liability policy that specifically covers forestry operations in high-risk zones, including fire liability and professional indemnity for our arborist reports."
    },
    {
      q: "Do you handle the permitting process with local authorities?",
      a: "Our consultation phase includes a full regulatory review. We can handle all environmental and land-use permitting for you, ensuring your project remains in full compliance with local and state laws."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-slate-100 px-3 py-1 rounded-full mb-4">
            <HelpCircle className="w-4 h-4 text-evergreen" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Resource Center</span>
          </div>
          <h2 className="text-4xl font-heading font-extrabold text-evergreen mb-4">Common Inquiries</h2>
          <p className="text-slate-500">Addressing the technical details of modern land management.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div 
              key={i} 
              className={`border border-slate-200 rounded-lg transition-all ${openIndex === i ? 'ring-1 ring-evergreen shadow-lg shadow-slate-100' : 'hover:border-slate-300'}`}
            >
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className="font-heading font-bold text-evergreen text-lg pr-8">{faq.q}</span>
                <div className={`flex-shrink-0 w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center transition-transform duration-300 ${openIndex === i ? 'rotate-180 bg-evergreen border-evergreen' : ''}`}>
                  {openIndex === i ? (
                    <Minus className="w-4 h-4 text-white" />
                  ) : (
                    <Plus className="w-4 h-4 text-slate-400" />
                  )}
                </div>
              </button>
              
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === i ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="p-6 pt-0 text-slate-600 leading-relaxed border-t border-slate-50">
                  {faq.a}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
