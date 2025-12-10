
"use client"
import React, { useEffect, useRef } from 'react';
import { ArrowDown } from 'lucide-react';

const Hero: React.FC = () => {
  const bgRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId: number;

    const handleScroll = () => {
      const scrollY = window.scrollY;

      // Parallax for background image (slower movement)
      if (bgRef.current) {
        bgRef.current.style.transform = `translateY(${scrollY * 0.5}px)`;
      }

      // Slight parallax for text (faster than background, slower than foreground)
      if (textRef.current) {
        textRef.current.style.transform = `translateY(${scrollY * 0.2}px)`;
        textRef.current.style.opacity = `${1 - scrollY / 700}`;
      }
    };

    const onScroll = () => {
      rafId = requestAnimationFrame(handleScroll);
    };

    window.addEventListener('scroll', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section className="relative h-screen min-h-[800px] flex items-center overflow-hidden bg-obsidian">
      {/* Parallax Background */}
      <div
        ref={bgRef}
        className="absolute inset-0 z-0 h-[120%]"
        style={{ willChange: 'transform' }}
      >
        <div className="absolute inset-0 bg-black/40 z-10"></div>
        <img
          src="https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=2670&auto=format&fit=crop"
          alt="Architectural Concrete"
          className="w-full h-full object-cover opacity-80 grayscale-[20%]"
        />
      </div>

      <div ref={textRef} className="relative z-20 max-w-[1800px] mx-auto px-6 md:px-12 w-full pt-20 will-change-transform">
        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-12 md:col-span-8">
            <h1 className="font-display font-bold text-7xl sm:text-8xl md:text-[9rem] leading-[0.85] tracking-tight text-white mix-blend-difference mb-12">
              <span className="block animate-reveal opacity-0" style={{ animationDelay: '0.1s' }}>FORGING</span>
              <span className="block text-outline animate-reveal opacity-0" style={{ animationDelay: '0.3s' }}>REALITY</span>
              <span className="block text-gold-400 animate-reveal opacity-0" style={{ animationDelay: '0.5s' }}>FROM DUST</span>
            </h1>
          </div>

          <div className="col-span-12 md:col-span-4 flex flex-col justify-end pb-4">
            <p className="text-gray-300 text-lg md:text-xl font-light leading-relaxed max-w-sm ml-auto animate-fade-up opacity-0" style={{ animationDelay: '0.8s' }}>
              We orchestrate the convergence of raw material and visionary design. ALGHAZAL ALABYAD builds not just spaces, but enduring legacies.
            </p>

            <div className="mt-12 flex items-center gap-6 animate-fade-up opacity-0" style={{ animationDelay: '1s' }}>
              <div className="h-px w-16 bg-white/30"></div>
              <span className="text-xs uppercase tracking-widest text-white/60">Est. 1999</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-12 left-6 md:left-12 z-20 animate-bounce">
        <ArrowDown className="text-white/50 w-6 h-6" />
      </div>
    </section>
  );
};

export default Hero;
