import React from 'react';

const Process: React.FC = () => {
  const steps = [
    { title: "Inception", desc: "Understanding the soul of the project." },
    { title: "Blueprint", desc: "Translating vision into mathematical reality." },
    { title: "Materialization", desc: "The physical act of construction." },
    { title: "Refinement", desc: "Polishing the details until perfection." },
  ];

  return (
    <section id="process" className="py-32 bg-concrete text-obsidian relative overflow-hidden">
        {/* Background typographic art */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none opacity-[0.03]">
            <span className="text-[20vw] font-display font-black leading-none">PROCESS</span>
        </div>

      <div className="max-w-[1800px] mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
                <h2 className="text-6xl font-display font-bold mb-8 leading-[0.9]">The Art of <br/>Becoming.</h2>
                <p className="text-xl text-gray-600 max-w-md">
                    Construction is often seen as a linear path. We view it as a sculptural process—removing the unnecessary to reveal the essential structure.
                </p>
                <div className="mt-12 h-64 w-full bg-gray-200 rounded-sm overflow-hidden relative group">
                    <img 
                        src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2069&auto=format&fit=crop" 
                        alt="Architectural Blueprint" 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale"
                    />
                    <div className="absolute inset-0 bg-gold-500/10 mix-blend-multiply"></div>
                </div>
            </div>

            <div className="flex flex-col justify-center space-y-12 pl-0 lg:pl-12 pt-12 lg:pt-0">
                {steps.map((step, idx) => (
                    <div key={idx} className="flex items-start group">
                        <div className="mr-8 flex flex-col items-center">
                            <div className="w-3 h-3 bg-gray-300 rounded-full group-hover:bg-gold-500 transition-colors duration-300"></div>
                            {idx !== steps.length - 1 && <div className="w-px h-16 bg-gray-200 my-2"></div>}
                        </div>
                        <div className="-mt-1.5">
                            <h4 className="text-2xl font-display font-bold mb-1 group-hover:text-gold-600 transition-colors">{step.title}</h4>
                            <p className="text-gray-500">{step.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </section>
  );
};

export default Process;