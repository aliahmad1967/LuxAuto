import React from 'react';
import { motion } from 'motion/react';
import { Car } from '../types';
import { ArrowUpRight, Gauge, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CarCardProps {
  car: Car;
  index: number;
}

const CarCard: React.FC<CarCardProps> = ({ car, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group relative bg-obsidian-light rounded-2xl overflow-hidden border border-white/5 hover:border-gold/30 transition-all duration-500"
    >
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={car.image}
          alt={`${car.make} ${car.model}`}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian-light via-transparent to-transparent opacity-60" />
        
        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-obsidian/80 backdrop-blur-md border border-white/10 rounded-full text-[10px] font-bold uppercase tracking-widest text-gold">
            {car.category}
          </span>
        </div>

        {/* Action Button */}
        <div className="absolute bottom-4 right-4 translate-y-12 group-hover:translate-y-0 transition-transform duration-500">
          <Link
            to={`/inventory`}
            className="w-12 h-12 rounded-full gold-gradient flex items-center justify-center shadow-xl shadow-gold/20"
          >
            <ArrowUpRight className="text-obsidian w-6 h-6" />
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-xl font-display font-bold text-platinum group-hover:text-gold transition-colors">
              {car.make} {car.model}
            </h3>
            <p className="text-xs text-platinum/40 font-medium uppercase tracking-widest">
              {car.year} • {car.engine}
            </p>
          </div>
          <div className="text-right">
            <div className="text-lg font-display font-bold text-gold">
              ${car.price.toLocaleString()}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-white/5">
          <div className="flex items-center gap-2 text-platinum/50">
            <Gauge className="w-4 h-4 text-gold/60" />
            <span className="text-xs font-medium">{car.mileage.toLocaleString()} mi</span>
          </div>
          <div className="flex items-center gap-2 text-platinum/50">
            <Zap className="w-4 h-4 text-gold/60" />
            <span className="text-xs font-medium">{car.transmission.split(' ')[0]}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default CarCard;
