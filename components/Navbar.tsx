'use client';

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Works', to: '/works', type: 'route' },
    { name: 'Expertise', to: '/#services', type: 'anchor' },
    { name: 'Philosophy', to: '/#process', type: 'anchor' },
    { name: 'Team', to: '/#team', type: 'anchor' },
    { name: 'Contact', to: '/#contact', type: 'anchor' },
  ];

  const handleNavClick = (to: string, type: string) => {
    setMobileMenuOpen(false);

    // If we are on home and clicking an anchor, scroll manually if router doesn't catch it
    if (isHome && type === 'anchor') {
      const hash = to.split('#')[1];
      const element = document.getElementById(hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${isScrolled
          ? 'bg-obsidian/90 backdrop-blur-md py-4 border-b border-white/5'
          : 'bg-transparent py-8'
          }`}
      >
        <div className="max-w-[1800px] mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="z-50 group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <span className="text-xl md:text-2xl font-display font-bold tracking-tighter text-white group-hover:text-gold-400 transition-colors duration-300">
              ALGHAZAL<span className="font-light text-white/50"> ALABYAD</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-12">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.to}
                onClick={() => handleNavClick(link.to, link.type)}
                className="text-sm font-medium text-white/70 hover:text-gold-400 uppercase tracking-widest transition-all duration-300 relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-0 after:h-px after:bg-gold-400 after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden md:block">
            <Link
              href="/#contact"
              onClick={() => handleNavClick('/#contact', 'anchor')}
              className="px-6 py-2 border border-white/20 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-gold-400 hover:border-gold-400 hover:text-black transition-all duration-300"
            >
              Inquire
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden z-50">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-white hover:text-gold-400 transition-colors"
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-obsidian transition-all duration-700 flex flex-col items-center justify-center md:hidden ${mobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
          }`}
      >
        <div className="flex flex-col items-center space-y-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.to}
              className="text-4xl font-display font-bold text-white hover:text-gold-400 transition-colors"
              onClick={() => handleNavClick(link.to, link.type)}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
};

export default Navbar;
