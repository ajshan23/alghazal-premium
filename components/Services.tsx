
import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

const Services: React.FC = () => {
  const services = [
    {
      id: "01",
      slug: "residential",
      title: 'Residential Architecture',
      description: 'Bespoke homes crafted for legacy. We merge environmental psychology with structural integrity.'
    },
    {
      id: "02",
      slug: "commercial",
      title: 'Commercial Developments',
      description: 'Skylines redefined. High-rise structures that balance aesthetic dominance with functional purity.'
    },
    {
      id: "03",
      slug: "restoration",
      title: 'Heritage Restoration',
      description: 'Preserving the soul of the past while injecting the veins of modern technology.'
    },
    {
      id: "04",
      slug: "sustainable",
      title: 'Sustainable Engineering',
      description: 'Passive systems and green materials. Construction that breathes with the environment.'
    },
    {
      id: "05",
      slug: "landscape",
      title: 'Landscape Architecture',
      description: 'Sculpting the earth to complement the built environment. Symbiotic relationships between structure and nature.'
    },
    {
      id: "06",
      slug: "interior",
      title: 'Interior Design',
      description: 'Curating the internal narrative. Bespoke furniture, lighting, and spatial flows that elevate the human experience.'
    }
  ];

  return (
    <section id="services" className="py-32 bg-charcoal relative">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-8">
          <h2 className="text-5xl md:text-7xl font-display font-bold text-white leading-tight">
            Curated <br /> <span className="text-white/30">Expertise.</span>
          </h2>
          <p className="text-white/50 max-w-md mt-6 md:mt-0">
            Our disciplines cross boundaries. From microscopic material engineering to macroscopic urban planning.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-24 gap-y-16">
          {services.map((service, index) => (
            <Link
              href={`/service/${service.slug}`}
              key={index}
              className="group border-t border-white/10 pt-8 hover:border-gold-400 transition-colors duration-500 block cursor-pointer"
            >
              <div className="flex justify-between items-start mb-6">
                <span className="font-display text-4xl text-white/20 group-hover:text-gold-400 transition-colors duration-500">{service.id}</span>
                <ArrowUpRight className="w-6 h-6 text-white/30 group-hover:text-gold-400 group-hover:rotate-45 transition-all duration-500" />
              </div>

              <h3 className="text-3xl font-display font-medium text-white mb-4">{service.title}</h3>
              <p className="text-white/50 text-lg leading-relaxed group-hover:text-white/80 transition-colors duration-300">
                {service.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
