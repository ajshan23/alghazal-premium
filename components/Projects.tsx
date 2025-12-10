"use client"
import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';

import { Project } from '../types';
import Link from 'next/link';

interface ProjectCardProps {
  project: any;
  className?: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, className }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId: number;

    const handleScroll = () => {
      if (!containerRef.current || !parallaxRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Check if element is roughly in view
      if (rect.top < windowHeight && rect.bottom > 0) {
        // Calculate offset based on scroll position relative to viewport
        // Moving the background down as we scroll down creates the depth effect
        const speed = 0.15;
        const offset = (windowHeight - rect.top) * speed;
        parallaxRef.current.style.transform = `translateY(${offset}px)`;
      }
    };

    const onScroll = () => {
      rafId = requestAnimationFrame(handleScroll);
    };

    window.addEventListener('scroll', onScroll);
    // Initial calculation
    handleScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`group relative overflow-hidden cursor-none ${className}`}
    >
      {/* Parallax Wrapper */}
      <div
        ref={parallaxRef}
        className="absolute inset-0 h-[120%] -top-[10%] w-full will-change-transform"
      >
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-[1.5s] ease-[cubic-bezier(0.2,1,0.3,1)] group-hover:scale-110"
        />
      </div>

      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500 z-10"></div>

      {/* Overlay Content */}
      <div className="absolute inset-0 z-20 p-8 md:p-12 flex flex-col justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-black/40 backdrop-blur-[2px]">
        <div className="flex justify-between items-start">
          <span className="text-gold-400 text-xs uppercase tracking-[0.2em]">{project.category}</span>
          <span className="text-white font-mono text-sm">{project.location}</span>
        </div>
        <div>
          <h3 className="text-4xl md:text-6xl font-display text-white">{project.title}</h3>
        </div>
      </div>
    </div>
  );
};

const Projects: React.FC = () => {
  const projects = [
    {
      id: 1,
      title: 'Azure Heights',
      category: 'Residential',
      location: 'San Francisco',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop',
      size: 'large'
    },
    {
      id: 2,
      title: 'Vertex Hub',
      category: 'Commercial',
      location: 'Austin',
      image: 'https://images.unsplash.com/photo-1554469384-e58fac16e23a?q=80&w=2070&auto=format&fit=crop',
      size: 'small'
    },
    {
      id: 3,
      title: 'The Glass House',
      category: 'Private Estate',
      location: 'Aspen',
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop',
      size: 'small'
    },
    {
      id: 4,
      title: 'Skyline Plaza',
      category: 'Urban',
      location: 'New York',
      image: 'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?q=80&w=2010&auto=format&fit=crop',
      size: 'large'
    },
  ];

  return (
    <section id="projects" className="py-32 bg-obsidian">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        <div className="flex items-center justify-between mb-24">
          <h2 className="text-white text-6xl font-display font-bold">Selected Works</h2>
          <div className="hidden md:block text-right">
            <p className="text-white/40 uppercase tracking-widest text-xs">Portfolio</p>
            <p className="text-white font-mono text-sm">2020 — 2024</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 mb-24">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              className={project.size === 'large' ? 'md:col-span-2 aspect-[21/9]' : 'aspect-[4/5]'}
            />
          ))}
        </div>

        <div className="flex justify-center">
          <Link
            href="/works"
            className="group flex items-center gap-4 px-12 py-6 border border-white/20 rounded-full hover:bg-white hover:text-black transition-all duration-300"
          >
            <span className="text-sm font-bold uppercase tracking-widest">Explore Full Archive</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Projects;
