import React from 'react';
import Hero from '../components/Hero';
import CarCard from '../components/CarCard';
import { CARS, TESTIMONIALS } from '../constants';
import { motion } from 'motion/react';
import { Shield, Globe, Award, Clock, ArrowRight, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const featuredCars = CARS.slice(0, 3);

  const features = [
    { title: 'Global Sourcing', description: 'Access to the world\'s most exclusive private collections.', icon: Globe },
    { title: 'Certified Heritage', description: 'Every vehicle undergoes a 250-point historical verification.', icon: Award },
    { title: 'Secure Logistics', description: 'White-glove enclosed transport to any destination worldwide.', icon: Shield },
    { title: '24/7 Concierge', description: 'Dedicated specialists for acquisition and collection management.', icon: Clock },
  ];

  return (
    <div className="space-y-32 pb-32">
      <Hero />

      {/* Featured Collection */}
      <section id="gallery" className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <span className="text-gold font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block">
              Curated Selection
            </span>
            <h2 className="text-4xl md:text-6xl font-display font-extrabold tracking-tighter">
              THE <span className="text-gold-gradient">OBSIDIAN</span> GALLERY
            </h2>
          </div>
          <Link to="/inventory" className="flex items-center gap-2 text-gold font-bold uppercase tracking-widest text-xs group">
            View Full Inventory <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredCars.map((car, i) => (
            <CarCard key={car.id} car={car} index={i} />
          ))}
        </div>
      </section>

      {/* Bento Grid Features */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 relative h-[400px] rounded-3xl overflow-hidden group">
            <img
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1200"
              alt="Heritage"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8">
              <h3 className="text-3xl font-display font-bold mb-2">Heritage & Legacy</h3>
              <p className="text-platinum/60 text-sm max-w-md">
                We specialize in vehicles with documented provenance and exceptional historical significance.
              </p>
            </div>
          </div>
          
          <div className="bg-obsidian-light rounded-3xl p-8 border border-white/5 flex flex-col justify-between">
            <div className="w-12 h-12 rounded-2xl gold-gradient flex items-center justify-center mb-8">
              <Award className="text-obsidian w-6 h-6" />
            </div>
            <div>
              <h3 className="text-2xl font-display font-bold mb-4">Masterpiece Valuation</h3>
              <p className="text-platinum/50 text-sm mb-6 leading-relaxed">
                Our proprietary algorithm combined with expert human appraisal ensures your asset is valued with precision.
              </p>
              <Link to="/valuation" className="text-gold font-bold text-xs uppercase tracking-widest hover:text-white transition-colors">
                Get Appraisal →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="about" className="bg-obsidian-light py-32 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">UNRIVALED STANDARDS</h2>
            <p className="text-platinum/50 max-w-2xl mx-auto">
              Setting the benchmark for luxury automotive acquisition through transparency, expertise, and global reach.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center group"
              >
                <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center mx-auto mb-6 group-hover:border-gold transition-colors">
                  <feature.icon className="w-6 h-6 text-gold" />
                </div>
                <h4 className="text-lg font-display font-bold mb-3">{feature.title}</h4>
                <p className="text-sm text-platinum/40 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <span className="text-gold font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block">
              Client Stories
            </span>
            <h2 className="text-4xl md:text-6xl font-display font-extrabold tracking-tighter mb-8">
              TRUSTED BY THE <br />
              <span className="text-gold-gradient">WORLD'S ELITE.</span>
            </h2>
            <p className="text-platinum/50 text-lg mb-10 leading-relaxed">
              Our commitment to discretion and excellence has made us the preferred partner for royal families, 
              business magnates, and serious collectors globally.
            </p>
            <div className="flex gap-12">
              <div>
                <div className="text-3xl font-display font-bold text-gold">2.4k+</div>
                <div className="text-[10px] uppercase tracking-widest text-platinum/40">Successful Deals</div>
              </div>
              <div>
                <div className="text-3xl font-display font-bold text-gold">15+</div>
                <div className="text-[10px] uppercase tracking-widest text-platinum/40">Global Showrooms</div>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            {TESTIMONIALS.map((t, i) => (
              <div key={t.id} className="glass p-8 rounded-3xl relative">
                <Quote className="absolute top-6 right-8 w-12 h-12 text-white/5" />
                <p className="text-platinum/70 italic mb-8 relative z-10">"{t.content}"</p>
                <div className="flex items-center gap-4">
                  <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <div className="font-bold text-platinum">{t.name}</div>
                    <div className="text-[10px] uppercase tracking-widest text-gold">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="relative rounded-[3rem] overflow-hidden bg-obsidian-light border border-white/5 p-12 md:p-24 text-center">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <img
              src="https://images.unsplash.com/photo-1631214524020-5e18d9765176?auto=format&fit=crop&q=80&w=1200"
              alt="Background"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-display font-extrabold mb-8">READY TO START YOUR <br /> <span className="text-gold-gradient">COLLECTION?</span></h2>
            <p className="text-platinum/50 max-w-xl mx-auto mb-12 text-lg">
              Speak with our acquisition specialists today for a private consultation on your next masterpiece.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Link to="/inventory" className="px-10 py-5 bg-gold text-obsidian font-bold rounded-full hover:scale-105 transition-transform">
                Browse Inventory
              </Link>
              <button className="px-10 py-5 glass text-platinum font-bold rounded-full hover:bg-white/10 transition-all">
                Contact Specialist
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
