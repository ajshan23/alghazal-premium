'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';

const serviceData: Record<string, {
    title: string;
    subtitle: string;
    description: string;
    features: string[];
    image: string;
    stat: string;
    statLabel: string;
}> = {
    residential: {
        title: "Residential Architecture",
        subtitle: "Sanctuaries of Modern Living",
        description: "We believe a home is a psychological anchor. Our residential projects go beyond aesthetics to create environments that enhance well-being. By studying light patterns, acoustic resonance, and thermal dynamics, we craft spaces that feel as good as they look. From cantilevered cliffside villas to urban brutalist lofts, our homes are designed to stand the test of time.",
        features: ["Biophilic Design Integration", "Smart Home Ecosystems", "Custom Material Fabrication", "Acoustic Optimization"],
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop",
        stat: "150+",
        statLabel: "Bespoke Homes Delivered"
    },
    commercial: {
        title: "Commercial Developments",
        subtitle: "Monuments of Industry",
        description: "In the commercial sector, efficiency meets iconography. We design HQs, skyscrapers, and mixed-use complexes that define city skylines. Our approach balances maximizing leaseable square footage with creating awe-inspiring public spaces. We utilize advanced structural steel composites and parametric modeling to achieve forms previously thought impossible.",
        features: ["LEED Platinum Certification", "Parametric Facade Systems", "High-Density Urban Planning", "Seismic Resilience"],
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop",
        stat: "2.5M",
        statLabel: "Sq Ft Developed"
    },
    restoration: {
        title: "Heritage Restoration",
        subtitle: "Resurrecting the Past",
        description: "True luxury is timelessness. Our restoration division specializes in the sensitive modernization of historic structures. We employ forensic architecture techniques to analyze original materials, creating custom matches for stone, iron, and wood. We then invisibly thread modern HVAC, data, and structural reinforcements through the historic shell.",
        features: ["Forensic Material Analysis", "Structural Retrofitting", "Historical Facade Preservation", "Adaptive Reuse Strategy"],
        image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?q=80&w=2532&auto=format&fit=crop",
        stat: "1880s",
        statLabel: "Oldest Structure Restored"
    },
    sustainable: {
        title: "Sustainable Engineering",
        subtitle: "Building with the Biosphere",
        description: "Construction accounts for a massive portion of global emissions; we are changing that. Our sustainable engineering practice focuses on net-zero and net-positive buildings. We utilize mass timber, recycled carbon concrete, and passive cooling systems to drastically reduce the embodied energy of our projects without sacrificing luxury.",
        features: ["Net-Zero Energy Systems", "Mass Timber Construction", "Rainwater Harvesting", "Geothermal Climate Control"],
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop",
        stat: "-40%",
        statLabel: "Average Carbon Reduction"
    },
    landscape: {
        title: "Landscape Architecture",
        subtitle: "Sculpting the Earth",
        description: "Architecture does not end at the building's facade. Our landscape division ensures a seamless transition between the built and natural environments. We design xeriscapes, vertical gardens, and public plazas that serve as the lungs of our projects, prioritizing biodiversity and water conservation while creating profound outdoor experiences.",
        features: ["Native Plant Selection", "Water Conservation Systems", "Urban Hardscaping", "Outdoor Living Spaces"],
        image: "https://images.unsplash.com/photo-1596238622146-231a4f0099bf?q=80&w=2070&auto=format&fit=crop",
        stat: "450+",
        statLabel: "Acres Terraformed"
    },
    interior: {
        title: "Interior Design",
        subtitle: "The Soul of Space",
        description: "The interior is where the human interaction with architecture is most intimate. We move beyond mere decoration to spatial curation. Custom joinery, lighting design, and material selection are harmonized to create atmospheres of profound tranquility or dynamic energy, tailored specifically to the psychological needs of the inhabitants.",
        features: ["Bespoke Furniture Design", "Lighting Scenography", "Art Curation", "Acoustic Tectonics"],
        image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop",
        stat: "50+",
        statLabel: "Design Awards"
    }
};

export default function ServiceDetail({ params }: { params: { slug: string } }) {
    const data = serviceData[params.slug];

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [params.slug]);

    if (!data) {
        return (
            <div className="min-h-screen bg-obsidian flex flex-col items-center justify-center text-white">
                <h1 className="text-4xl font-display mb-4">Service Not Found</h1>
                <Link href="/" className="text-gold-400 hover:text-white transition-colors">Return Home</Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-obsidian pt-32 pb-24">
            <div className="max-w-[1800px] mx-auto px-6 md:px-12">

                {/* Navigation */}
                <Link href="/#services" className="inline-flex items-center text-white/50 hover:text-gold-400 transition-colors mb-12 group">
                    <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
                    <span className="uppercase tracking-widest text-xs font-bold">Back to Expertise</span>
                </Link>

                {/* Hero Content */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24">
                    <div className="lg:col-span-8">
                        <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-bold text-white leading-[0.9] mb-8">
                            {data.title.split(' ')[0]} <br />
                            <span className="text-white/30">{data.title.split(' ').slice(1).join(' ')}</span>
                        </h1>
                    </div>
                    <div className="lg:col-span-4 flex flex-col justify-end">
                        <p className="text-gold-500 font-mono text-sm tracking-widest uppercase mb-4">
                            {data.subtitle}
                        </p>
                        <div className="w-full h-px bg-white/20 mb-8"></div>
                        <div className="flex items-baseline gap-2">
                            <span className="text-5xl font-display text-white">{data.stat}</span>
                            <span className="text-white/40 text-sm">{data.statLabel}</span>
                        </div>
                    </div>
                </div>

                {/* Image */}
                <div className="w-full h-[60vh] md:h-[80vh] bg-charcoal mb-24 relative overflow-hidden group">
                    <div className="absolute inset-0 bg-black/20 z-10"></div>
                    <img
                        src={data.image}
                        alt={data.title}
                        className="w-full h-full object-cover transition-transform duration-[2s] ease-[cubic-bezier(0.2,1,0.3,1)] group-hover:scale-105"
                    />
                </div>

                {/* Detailed Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32">
                    <div>
                        <h3 className="text-3xl font-display text-white mb-8">The Philosophy</h3>
                        <p className="text-gray-400 text-lg leading-relaxed">
                            {data.description}
                        </p>
                    </div>

                    <div className="bg-charcoal p-10 border border-white/5">
                        <h3 className="text-2xl font-display text-white mb-8">Core Competencies</h3>
                        <ul className="space-y-6">
                            {data.features.map((feature, idx) => (
                                <li key={idx} className="flex items-start group">
                                    <CheckCircle2 className="w-6 h-6 text-gold-500 mr-4 flex-shrink-0 group-hover:scale-110 transition-transform" />
                                    <span className="text-gray-300 text-lg group-hover:text-white transition-colors">{feature}</span>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-12 pt-8 border-t border-white/10">
                            <Link href="/#contact" className="w-full block text-center py-4 border border-white/20 hover:bg-gold-500 hover:text-black hover:border-gold-500 transition-all duration-300 uppercase tracking-widest text-sm font-bold">
                                Start a Project
                            </Link>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
