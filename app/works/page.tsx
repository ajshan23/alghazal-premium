'use client';

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function Works() {
    const [filter, setFilter] = useState('All');

    const categories = ['All', 'Residential', 'Commercial', 'Restoration', 'Conceptual'];

    const projects = [
        {
            id: 1,
            title: 'Azure Heights',
            category: 'Residential',
            location: 'San Francisco',
            year: '2023',
            image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop',
        },
        {
            id: 2,
            title: 'Vertex Hub',
            category: 'Commercial',
            location: 'Austin',
            year: '2022',
            image: 'https://images.unsplash.com/photo-1554469384-e58fac16e23a?q=80&w=2070&auto=format&fit=crop',
        },
        {
            id: 3,
            title: 'The Glass House',
            category: 'Residential',
            location: 'Aspen',
            year: '2023',
            image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop',
        },
        {
            id: 4,
            title: 'Skyline Plaza',
            category: 'Commercial',
            location: 'New York',
            year: '2021',
            image: 'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?q=80&w=2010&auto=format&fit=crop',
        },
        {
            id: 5,
            title: 'Obsidian Villa',
            category: 'Conceptual',
            location: 'Kyoto',
            year: '2024',
            image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop',
        },
        {
            id: 6,
            title: 'Iron Loft',
            category: 'Restoration',
            location: 'Berlin',
            year: '2020',
            image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?q=80&w=2070&auto=format&fit=crop',
        },
        {
            id: 7,
            title: 'Echo Point',
            category: 'Residential',
            location: 'Vancouver',
            year: '2022',
            image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=2070&auto=format&fit=crop',
        },
        {
            id: 8,
            title: 'Nova Center',
            category: 'Commercial',
            location: 'Tokyo',
            year: '2023',
            image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop',
        },
    ];

    const filteredProjects = filter === 'All'
        ? projects
        : projects.filter(p => p.category === filter);

    return (
        <div className="min-h-screen bg-obsidian pt-32 pb-24">
            <div className="max-w-[1800px] mx-auto px-6 md:px-12">

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 pb-8 border-b border-white/10">
                    <div>
                        <h1 className="text-7xl md:text-9xl font-display font-bold text-white leading-none tracking-tight">
                            THE <br />
                            <span className="text-white/20">ARCHIVE</span>
                        </h1>
                    </div>
                    <div className="mt-8 md:mt-0 text-right">
                        <p className="text-gold-500 font-mono text-sm tracking-widest mb-2">EST. 1999 — 2024</p>
                        <p className="text-white/50 max-w-sm ml-auto">
                            A curated collection of structures that challenge the boundaries of form and function.
                        </p>
                    </div>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap gap-8 mb-16">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={`text-sm uppercase tracking-[0.2em] transition-all duration-300 ${filter === cat
                                    ? 'text-gold-400 border-b border-gold-400 pb-1'
                                    : 'text-white/40 hover:text-white'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-24 gap-x-12 min-h-[50vh]">
                    {filteredProjects.map((project, index) => (
                        <div
                            key={`${project.id}-${filter}`}
                            className="group cursor-pointer animate-fade-up opacity-0"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <div className="relative overflow-hidden aspect-[3/4] mb-6">
                                <div className="absolute inset-0 bg-gold-500/0 group-hover:bg-gold-500/10 transition-colors duration-500 z-10"></div>
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.2,1,0.3,1)] group-hover:scale-105"
                                />
                                <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <div className="bg-white text-black p-2 rounded-full">
                                        <ArrowUpRight className="w-4 h-4" />
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-between items-baseline border-b border-white/10 pb-4 group-hover:border-white/30 transition-colors duration-300">
                                <div>
                                    <h3 className="text-3xl font-display text-white mb-1 group-hover:text-gold-400 transition-colors duration-300">{project.title}</h3>
                                    <p className="text-white/40 text-xs uppercase tracking-widest">{project.category} / {project.location}</p>
                                </div>
                                <span className="font-mono text-white/30 text-sm">{project.year}</span>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
}
