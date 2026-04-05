import React, { useState, useMemo } from 'react';
import { CARS } from '../constants';
import CarCard from '../components/CarCard';
import { Search, Filter, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { cn } from '../lib/utils';

const Inventory = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<string>('Newest');

  const categories = ['All', 'Exotic', 'Hypercar', 'Luxury', 'Classic'];

  const filteredCars = useMemo(() => {
    return CARS.filter((car) => {
      const matchesSearch = 
        car.make.toLowerCase().includes(searchQuery.toLowerCase()) ||
        car.model.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || car.category === selectedCategory;
      return matchesSearch && matchesCategory;
    }).sort((a, b) => {
      if (sortBy === 'Price: Low to High') return a.price - b.price;
      if (sortBy === 'Price: High to Low') return b.price - a.price;
      return 0; // Default
    });
  }, [searchQuery, selectedCategory, sortBy]);

  return (
    <div className="pt-32 pb-32 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-16">
          <h1 className="text-5xl md:text-7xl font-display font-extrabold tracking-tighter mb-6">
            THE <span className="text-gold-gradient">INVENTORY</span>
          </h1>
          <p className="text-platinum/50 max-w-2xl">
            Explore our current collection of world-class automobiles. Each vehicle is hand-selected 
            for its condition, rarity, and investment potential.
          </p>
        </div>

        {/* Filters Bar */}
        <div className="flex flex-col lg:flex-row gap-6 mb-12">
          <div className="relative flex-grow">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-platinum/30" />
            <input
              type="text"
              placeholder="Search by make or model..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-obsidian-light border border-white/10 rounded-2xl py-4 pl-12 pr-6 text-platinum focus:outline-none focus:border-gold transition-colors"
            />
          </div>

          <div className="flex flex-wrap gap-4">
            <div className="flex bg-obsidian-light rounded-2xl p-1 border border-white/10">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    "px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all",
                    selectedCategory === cat ? "bg-gold text-obsidian" : "text-platinum/50 hover:text-platinum"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative group">
              <button className="flex items-center gap-3 bg-obsidian-light border border-white/10 rounded-2xl px-6 py-4 text-xs font-bold uppercase tracking-widest text-platinum/70 hover:border-gold transition-colors">
                <SlidersHorizontal className="w-4 h-4" />
                Sort: {sortBy}
                <ChevronDown className="w-4 h-4" />
              </button>
              <div className="absolute top-full right-0 mt-2 w-56 bg-obsidian-light border border-white/10 rounded-2xl p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-20 shadow-2xl">
                {['Newest', 'Price: Low to High', 'Price: High to Low'].map((option) => (
                  <button
                    key={option}
                    onClick={() => setSortBy(option)}
                    className="w-full text-left px-4 py-3 text-xs font-bold uppercase tracking-widest text-platinum/50 hover:text-gold hover:bg-white/5 rounded-xl transition-all"
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Results Info */}
        <div className="flex justify-between items-center mb-8">
          <div className="text-xs uppercase tracking-widest text-platinum/30 font-bold">
            Showing {filteredCars.length} Masterpieces
          </div>
        </div>

        {/* Grid */}
        {filteredCars.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCars.map((car, i) => (
              <CarCard key={car.id} car={car} index={i} />
            ))}
          </div>
        ) : (
          <div className="py-32 text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/5 mb-6">
              <Search className="w-8 h-8 text-platinum/20" />
            </div>
            <h3 className="text-2xl font-display font-bold mb-2">No matches found</h3>
            <p className="text-platinum/40">We couldn't find any vehicles matching your current filters.</p>
            <button 
              onClick={() => {setSearchQuery(''); setSelectedCategory('All');}}
              className="mt-6 text-gold font-bold uppercase tracking-widest text-xs"
            >
              Clear all filters
            </button>
          </div>
        )}

        {/* Sourcing CTA */}
        <div className="mt-32 glass rounded-[3rem] p-12 md:p-20 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">CAN'T FIND YOUR <br /> <span className="text-gold-gradient">MASTERPIECE?</span></h2>
            <p className="text-platinum/50 text-lg">
              Our global sourcing network can find virtually any rare or exotic vehicle. 
              Tell us what you're looking for and let our specialists do the rest.
            </p>
          </div>
          <button className="px-10 py-5 bg-gold text-obsidian font-bold rounded-full hover:scale-105 transition-transform whitespace-nowrap">
            Start Custom Search
          </button>
        </div>
      </div>
    </div>
  );
};

export default Inventory;
