
import React from 'react';
import { HardHat, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-300 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <HardHat className="w-6 h-6 text-brand-500" />
              <span className="text-2xl font-display font-bold text-white">
                ALGHAZAL<span className="text-gray-500">ALABYAD</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              Building the future with precision, sustainability, and innovation. Your partner in modern construction excellence.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Company</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-brand-500 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-brand-500 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-brand-500 transition-colors">News & Press</a></li>
              <li><a href="#" className="hover:text-brand-500 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Services</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-brand-500 transition-colors">Residential</a></li>
              <li><a href="#" className="hover:text-brand-500 transition-colors">Commercial</a></li>
              <li><a href="#" className="hover:text-brand-500 transition-colors">Green Building</a></li>
              <li><a href="#" className="hover:text-brand-500 transition-colors">Renovation</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Latest Projects</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-brand-500 transition-colors">Azure Heights</a></li>
              <li><a href="#" className="hover:text-brand-500 transition-colors">Vertex Tech Hub</a></li>
              <li><a href="#" className="hover:text-brand-500 transition-colors">Eco-Logistics Center</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>&copy; {new Date().getFullYear()} ALGHAZAL ALABYAD TECHNICAL SERVICE. All rights reserved.</p>
          <div className="mt-4 md:mt-0">
            <span className="px-2">Terms</span>
            <span className="px-2">Privacy</span>
            <span className="px-2">Sitemap</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
