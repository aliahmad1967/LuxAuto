import React from 'react';
import { Link } from 'react-router-dom';
import { Car as CarIcon, Mail, Phone, MapPin, Instagram, Twitter, Facebook, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-obsidian border-t border-white/5 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full gold-gradient flex items-center justify-center">
                <CarIcon className="text-obsidian w-5 h-5" />
              </div>
              <span className="text-xl font-display font-bold tracking-tighter text-platinum">
                LUXE<span className="text-gold">AUTO</span>
              </span>
            </Link>
            <p className="text-platinum/50 text-sm leading-relaxed">
              The world's premier destination for rare and exotic automobiles. 
              We don't just sell cars; we curate automotive history.
            </p>
            <div className="flex gap-4">
              {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:text-gold transition-colors">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-platinum font-bold uppercase tracking-widest text-xs mb-6">Explore</h4>
            <ul className="space-y-4 text-sm text-platinum/50">
              <li><Link to="/inventory" className="hover:text-gold transition-colors">Inventory</Link></li>
              <li><Link to="/valuation" className="hover:text-gold transition-colors">Valuation Concierge</Link></li>
              <li><Link to="/#gallery" className="hover:text-gold transition-colors">Obsidian Gallery</Link></li>
              <li><Link to="/#about" className="hover:text-gold transition-colors">Classic Collection</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-platinum font-bold uppercase tracking-widest text-xs mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-platinum/50">
              <li><Link to="/#about" className="hover:text-gold transition-colors">Our Story</Link></li>
              <li><a href="#" className="hover:text-gold transition-colors">Global Logistics</a></li>
              <li><Link to="/#testimonials" className="hover:text-gold transition-colors">Client Stories</Link></li>
              <li><a href="#" className="hover:text-gold transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-platinum font-bold uppercase tracking-widest text-xs mb-6">Newsletter</h4>
            <p className="text-sm text-platinum/50 mb-4">Join our inner circle for exclusive early access to new arrivals.</p>
            <form className="relative">
              <input
                type="email"
                placeholder="Email Address"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-gold transition-colors"
              />
              <button className="absolute right-2 top-2 bottom-2 px-4 bg-gold text-obsidian rounded-md font-bold text-[10px] uppercase tracking-widest">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-white/5 gap-6">
          <div className="text-[10px] uppercase tracking-[0.2em] text-platinum/30">
            © 2026 LuxeAuto International. All Rights Reserved.
          </div>
          <div className="flex gap-8 text-[10px] uppercase tracking-[0.2em] text-platinum/30">
            <a href="#" className="hover:text-platinum transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-platinum transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-platinum transition-colors">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
