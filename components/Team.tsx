"use client"
import React, { useState, useEffect, useRef } from 'react';

const Team: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.1
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  const team = [
    {
      name: "Cassian Thorne",
      role: "Principal Architect & Founder",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1887&auto=format&fit=crop",
      quote: "We do not build to occupy space, but to inspire time."
    },
    {
      name: "Evelyn Sterling",
      role: "Executive Director",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1888&auto=format&fit=crop",
      quote: "True luxury lies in the seamless orchestration of the invisible."
    },
    {
      name: "Marcus Steel",
      role: "Lead Structural Engineer",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1887&auto=format&fit=crop",
      quote: "Structure is the silent language of stability."
    },
    {
      name: "Sarah Jenkins",
      role: "Head of Sustainability",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop",
      quote: "The most advanced technology is nature itself."
    }
  ];

  return (
    <section id="team" ref={sectionRef} className="py-32 bg-charcoal border-t border-white/5">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-8">
          <div>
            <p className="text-gold-500 font-mono text-sm tracking-widest mb-4">LEADERSHIP</p>
            <h2 className="text-5xl md:text-7xl font-display font-bold text-white leading-tight">
              The Minds Behind <br /> <span className="text-white/30">The Structure.</span>
            </h2>
          </div>
          <p className="text-white/50 max-w-md mt-8 md:mt-0 text-lg">
            A collective of visionaries, engineers, and artisans dedicated to redefining the built environment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <div
              key={index}
              className={`group relative ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="aspect-[3/4] overflow-hidden mb-6 bg-obsidian grayscale group-hover:grayscale-0 transition-all duration-700 ease-out relative">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                  <p className="text-white/90 text-sm font-light italic leading-relaxed">"{member.quote}"</p>
                </div>
              </div>

              <div className="border-t border-white/10 pt-6 group-hover:border-gold-400 transition-colors duration-500">
                <h3 className="text-2xl font-display text-white mb-2">{member.name}</h3>
                <p className="text-gold-500 font-mono text-xs uppercase tracking-widest">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
