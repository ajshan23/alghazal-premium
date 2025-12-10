
import React from 'react';
import { ArrowRight } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="bg-charcoal text-white pt-32 pb-12 border-t border-white/5">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
            
            <div className="space-y-12">
                <h2 className="text-7xl md:text-8xl font-display font-bold leading-[0.9]">
                    Let's <br/> <span className="text-gold-500">Construct.</span>
                </h2>
                <p className="text-white/60 text-xl max-w-md">
                    We only take on a select number of projects per year to ensure absolute focus and artistic integrity.
                </p>
                <div className="space-y-4 font-mono text-sm text-white/40 pt-12">
                    <p>SAN FRANCISCO, CA</p>
                    <p>+1 (555) 000-0000</p>
                    <p>HELLO@ALGHAZALALABYAD.COM</p>
                </div>
            </div>

            <div>
                <form className="space-y-0">
                    <div className="group relative border-b border-white/20 hover:border-white transition-colors duration-500">
                        <input 
                            type="text" 
                            placeholder="Name" 
                            className="w-full py-8 bg-transparent text-2xl font-display text-white placeholder-white/20 focus:outline-none"
                        />
                    </div>
                    <div className="group relative border-b border-white/20 hover:border-white transition-colors duration-500">
                        <input 
                            type="email" 
                            placeholder="Email" 
                            className="w-full py-8 bg-transparent text-2xl font-display text-white placeholder-white/20 focus:outline-none"
                        />
                    </div>
                    <div className="group relative border-b border-white/20 hover:border-white transition-colors duration-500">
                        <textarea 
                            rows={1}
                            placeholder="Project Details" 
                            className="w-full py-8 bg-transparent text-2xl font-display text-white placeholder-white/20 focus:outline-none resize-none"
                        ></textarea>
                    </div>
                    
                    <button className="mt-12 group flex items-center gap-4 text-xl font-bold uppercase tracking-widest hover:text-gold-400 transition-colors">
                        Submit Inquiry
                        <ArrowRight className="group-hover:translate-x-4 transition-transform duration-300" />
                    </button>
                </form>
            </div>
        </div>

        <div className="mt-32 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between text-xs text-white/30 uppercase tracking-widest">
            <p>&copy; 2024 ALGHAZAL ALABYAD TECHNICAL SERVICE</p>
            <div className="space-x-8 mt-4 md:mt-0">
                <a href="#" className="hover:text-white">Instagram</a>
                <a href="#" className="hover:text-white">LinkedIn</a>
                <a href="#" className="hover:text-white">Behance</a>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
