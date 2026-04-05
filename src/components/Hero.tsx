import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Video/Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=2000"
          alt="Luxury Car Background"
          className="w-full h-full object-cover scale-105 animate-slow-zoom"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/40 via-obsidian/60 to-obsidian" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 rounded-full glass text-[10px] uppercase tracking-[0.3em] font-bold text-gold border border-gold/30">
            Est. 1998 • The Obsidian Collection
          </span>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-extrabold tracking-tighter leading-[0.9] mb-8">
            DRIVE THE <br />
            <span className="text-gold-gradient">IMPOSSIBLE.</span>
          </h1>
          <p className="max-w-2xl mx-auto text-platinum/60 text-lg md:text-xl font-light mb-10 leading-relaxed">
            Curating the world's most exceptional automotive masterpieces. 
            From rare classics to future hypercars, your legacy starts here.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link
              to="/inventory"
              className="group relative px-10 py-5 bg-gold text-obsidian font-bold rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95"
            >
              <span className="relative z-10 flex items-center gap-2">
                Explore Inventory <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </Link>
            
            <button className="flex items-center gap-3 text-platinum hover:text-gold transition-colors group">
              <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:border-gold transition-colors">
                <Play className="w-4 h-4 fill-current ml-1" />
              </div>
              <span className="text-sm font-bold uppercase tracking-widest">Watch Film</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Stats Overlay */}
      <div className="absolute bottom-12 left-0 right-0 z-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center md:justify-between gap-8 md:gap-0 opacity-50 hover:opacity-100 transition-opacity">
          {[
            { label: 'Inventory Value', value: '$450M+' },
            { label: 'Global Delivery', value: '140+ Cities' },
            { label: 'Client Satisfaction', value: '99.8%' },
            { label: 'Rare Editions', value: '42 Exclusive' },
          ].map((stat, i) => (
            <div key={i} className="text-center md:text-left">
              <div className="text-2xl font-display font-bold text-platinum">{stat.value}</div>
              <div className="text-[10px] uppercase tracking-widest text-platinum/50">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
