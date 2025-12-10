
import React from 'react';
import { Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      quote: "ALGHAZAL ALABYAD didn't just build our headquarters; they manifested our corporate ethos into physical form. The attention to environmental psychology has noticeably improved team productivity.",
      author: "Elena Vaskov",
      role: "CEO, Nebula Innovations",
      location: "San Francisco"
    },
    {
      quote: "The restoration of the historic Beaux-Arts manor was handled with surgical precision. They preserved the ghost of the past while breathing new life into the structure.",
      author: "Julian Thorne",
      role: "Private Collector",
      location: "London"
    },
    {
      quote: "Living in an Apex home is a dialogue with nature. The way light moves through the space changes how I perceive the day. It is functional art.",
      author: "Dr. Aris Kogan",
      role: "Neurosurgeon",
      location: "Zurich"
    }
  ];

  return (
    <section className="py-32 bg-obsidian border-t border-white/5 relative overflow-hidden">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 border-b border-white/10 pb-8">
            <div>
                <span className="text-gold-500 font-mono text-sm tracking-widest uppercase mb-4 block">Endorsements</span>
                <h2 className="text-5xl md:text-7xl font-display font-bold text-white leading-tight">
                    Client <br/> <span className="text-white/30">Narratives.</span>
                </h2>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
          {testimonials.map((item, idx) => (
            <div key={idx} className="group relative p-8 border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-all duration-500 flex flex-col justify-between">
                <div>
                    <Quote className="w-10 h-10 text-gold-500/40 mb-8 group-hover:text-gold-500 transition-colors duration-500" />
                    <p className="text-xl text-gray-300 font-light leading-relaxed mb-12">
                        "{item.quote}"
                    </p>
                </div>
                
                <div className="flex items-center gap-4 border-t border-white/10 pt-6 group-hover:border-gold-500/30 transition-colors">
                    <div className="w-10 h-10 bg-gold-500 rounded-full flex items-center justify-center text-black font-bold font-display shrink-0">
                        {item.author.charAt(0)}
                    </div>
                    <div>
                        <h4 className="text-white font-bold font-display">{item.author}</h4>
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs mt-1">
                             <span className="text-gold-500 uppercase tracking-wider">{item.role}</span>
                             <span className="text-white/20 hidden sm:inline">•</span>
                             <span className="text-white/40">{item.location}</span>
                        </div>
                    </div>
                </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
