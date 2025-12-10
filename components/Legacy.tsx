
import React from 'react';
import { ShieldCheck, Award, Clock, Ruler } from 'lucide-react';

const Legacy: React.FC = () => {
  return (
    <section className="py-32 bg-obsidian relative border-t border-white/5">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left Column: Visuals */}
          <div className="relative">
            <div className="absolute -top-20 -left-20 text-[12rem] md:text-[20rem] font-display font-bold text-white/[0.02] leading-none select-none z-0">
              25
            </div>
            
            <div className="relative z-10 grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop" 
                alt="Construction Detail" 
                className="w-full h-80 object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="bg-charcoal p-8 flex flex-col justify-center border border-white/5 mt-12">
                 <span className="text-gold-500 font-display text-6xl font-bold mb-2">1999</span>
                 <p className="text-white/40 text-sm uppercase tracking-widest">Inception of Excellence</p>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative */}
          <div>
             <div className="flex items-center gap-4 mb-6">
                <div className="h-px w-12 bg-gold-500"></div>
                <span className="text-gold-500 font-mono text-xs uppercase tracking-widest">Since 1999</span>
             </div>
             
             <h2 className="text-5xl md:text-7xl font-display font-bold text-white leading-[0.9] mb-8">
               Perfection is <br/> <span className="text-white/30">The Only Standard.</span>
             </h2>
             
             <p className="text-xl text-gray-400 leading-relaxed mb-12">
               For over a quarter of a century, ALGHAZAL ALABYAD has stood as a bastion of quality in a landscape of compromise. We do not merely construct buildings; we engineer trust. Our legacy is built on the belief that true luxury is found in the invisible details—the flush joint, the perfect acoustic seal, the material that ages with grace.
             </p>

             <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="flex items-start gap-4 group">
                    <div className="p-3 bg-white/5 rounded-full group-hover:bg-gold-500 group-hover:text-black transition-colors duration-300">
                        <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div>
                        <h4 className="text-white font-bold font-display mb-1">Uncompromising Quality</h4>
                        <p className="text-sm text-gray-500"> rigorous 200-point inspection protocol for every square foot.</p>
                    </div>
                </div>
                
                <div className="flex items-start gap-4 group">
                    <div className="p-3 bg-white/5 rounded-full group-hover:bg-gold-500 group-hover:text-black transition-colors duration-300">
                        <Award className="w-6 h-6" />
                    </div>
                    <div>
                        <h4 className="text-white font-bold font-display mb-1">Awarded Excellence</h4>
                        <p className="text-sm text-gray-500">Consistently recognized by global architectural bodies since 2005.</p>
                    </div>
                </div>

                <div className="flex items-start gap-4 group">
                    <div className="p-3 bg-white/5 rounded-full group-hover:bg-gold-500 group-hover:text-black transition-colors duration-300">
                        <Clock className="w-6 h-6" />
                    </div>
                    <div>
                        <h4 className="text-white font-bold font-display mb-1">Timeless Durability</h4>
                        <p className="text-sm text-gray-500">Structures engineered to surpass standard lifecycles by 300%.</p>
                    </div>
                </div>

                <div className="flex items-start gap-4 group">
                    <div className="p-3 bg-white/5 rounded-full group-hover:bg-gold-500 group-hover:text-black transition-colors duration-300">
                        <Ruler className="w-6 h-6" />
                    </div>
                    <div>
                        <h4 className="text-white font-bold font-display mb-1">Precision Engineering</h4>
                        <p className="text-sm text-gray-500">Tolerance levels tighter than industry standards.</p>
                    </div>
                </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Legacy;
