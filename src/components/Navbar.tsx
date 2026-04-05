import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Car as CarIcon, Search } from 'lucide-react';
import { cn } from '../lib/utils';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Gallery', path: '/#gallery' },
    { name: 'Inventory', path: '/inventory' },
    { name: 'Valuation', path: '/valuation' },
    { name: 'About', path: '/#about' },
  ];

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-4',
        isScrolled ? 'bg-obsidian/80 backdrop-blur-xl border-b border-white/5 py-3' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center shadow-lg shadow-gold/20 group-hover:scale-110 transition-transform">
            <CarIcon className="text-obsidian w-6 h-6" />
          </div>
          <span className="text-2xl font-display font-bold tracking-tighter text-platinum">
            LUXE<span className="text-gold">AUTO</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={cn(
                'text-sm font-medium tracking-widest uppercase transition-colors hover:text-gold',
                location.pathname === link.path ? 'text-gold' : 'text-platinum/70'
              )}
            >
              {link.name}
            </Link>
          ))}
          <button className="p-2 text-platinum/70 hover:text-gold transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <Link
            to="/inventory"
            className="px-6 py-2 bg-gold text-obsidian font-bold text-xs uppercase tracking-widest rounded-full hover:bg-white transition-all hover:scale-105 active:scale-95"
          >
            Inquire Now
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-platinum p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-obsidian border-b border-white/10 p-6 flex flex-col gap-4 animate-in fade-in slide-in-from-top-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-lg font-display font-medium text-platinum/80 hover:text-gold"
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/inventory"
            onClick={() => setIsMobileMenuOpen(false)}
            className="w-full py-3 bg-gold text-obsidian font-bold text-center rounded-lg"
          >
            Inquire Now
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
