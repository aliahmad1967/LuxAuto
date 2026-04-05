import { Car, Testimonial } from './types';

export const CARS: Car[] = [
  {
    id: '1',
    make: 'Ferrari',
    model: 'SF90 Stradale',
    year: 2023,
    price: 625000,
    mileage: 120,
    engine: '4.0L V8 Hybrid',
    transmission: '8-Speed Dual-Clutch',
    image: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&q=80&w=1000',
    category: 'Hypercar',
    description: 'The pinnacle of Italian engineering, combining a twin-turbo V8 with three electric motors.',
    features: ['Carbon Fiber Racing Seats', 'Assetto Fiorano Package', 'Scuderia Shields']
  },
  {
    id: '2',
    make: 'Lamborghini',
    model: 'Aventador SVJ',
    year: 2022,
    price: 895000,
    mileage: 450,
    engine: '6.5L V12',
    transmission: '7-Speed ISR',
    image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&q=80&w=1000',
    category: 'Exotic',
    description: 'A limited-edition masterpiece designed to conquer the Nürburgring.',
    features: ['ALA 2.0 Aerodynamics', 'Carbon Ceramic Brakes', 'Alcantara Interior']
  },
  {
    id: '3',
    make: 'Rolls-Royce',
    model: 'Phantom VIII',
    year: 2024,
    price: 540000,
    mileage: 50,
    engine: '6.75L V12',
    transmission: '8-Speed Automatic',
    image: 'https://images.unsplash.com/photo-1631214524020-5e18d9765176?auto=format&fit=crop&q=80&w=1000',
    category: 'Luxury',
    description: 'The quietest and most luxurious motor car in the world.',
    features: ['Starlight Headliner', 'Privacy Suite', 'Bespoke Audio']
  },
  {
    id: '4',
    make: 'Porsche',
    model: '911 GT3 RS',
    year: 2023,
    price: 315000,
    mileage: 85,
    engine: '4.0L Flat-6',
    transmission: '7-Speed PDK',
    image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1000',
    category: 'Exotic',
    description: 'A street-legal race car with unparalleled precision and aerodynamics.',
    features: ['Weissach Package', 'Magnesium Wheels', 'Club Sport Package']
  },
  {
    id: '5',
    make: 'Aston Martin',
    model: 'DB11 V12',
    year: 2021,
    price: 245000,
    mileage: 2100,
    engine: '5.2L V12',
    transmission: '8-Speed Automatic',
    image: 'https://images.unsplash.com/photo-1603584173870-7f3ca99a8141?auto=format&fit=crop&q=80&w=1000',
    category: 'Luxury',
    description: 'The ultimate grand tourer, blending elegance with raw power.',
    features: ['Bang & Olufsen Audio', 'Ventilated Seats', '360 Camera']
  },
  {
    id: '6',
    make: 'McLaren',
    model: '720S Spider',
    year: 2022,
    price: 385000,
    mileage: 1100,
    engine: '4.0L V8 Twin-Turbo',
    transmission: '7-Speed SSG',
    image: 'https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&q=80&w=1000',
    category: 'Exotic',
    description: 'A lightweight supercar that defies the laws of physics.',
    features: ['Gorilla Glass Roof', 'Performance Pack', 'Stealth Pack']
  },
  {
    id: '7',
    make: 'Bugatti',
    model: 'Chiron Super Sport',
    year: 2023,
    price: 3800000,
    mileage: 25,
    engine: '8.0L W16 Quad-Turbo',
    transmission: '7-Speed Dual-Clutch',
    image: 'https://images.unsplash.com/photo-1525609004556-c46c7d6cf048?auto=format&fit=crop&q=80&w=1000',
    category: 'Hypercar',
    description: 'The ultimate expression of speed and luxury, capable of exceeding 300 mph.',
    features: ['Sky View Roof', 'Carbon Fiber Body', 'Bespoke Leather']
  },
  {
    id: '8',
    make: 'Bentley',
    model: 'Continental GT Speed',
    year: 2024,
    price: 310000,
    mileage: 15,
    engine: '6.0L W12',
    transmission: '8-Speed Dual-Clutch',
    image: 'https://images.unsplash.com/photo-1621359953275-01142adbd33d?auto=format&fit=crop&q=80&w=1000',
    category: 'Luxury',
    description: 'The most powerful Bentley ever built, offering effortless performance and refinement.',
    features: ['Rotating Display', 'Naim Audio', 'Diamond-in-Diamond Quilting']
  },
  {
    id: '9',
    make: 'Mercedes-AMG',
    model: 'GT Black Series',
    year: 2021,
    price: 425000,
    mileage: 320,
    engine: '4.0L V8 Biturbo',
    transmission: '7-Speed Dual-Clutch',
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=1000',
    category: 'Exotic',
    description: 'A track-focused monster with the most powerful AMG V8 engine ever.',
    features: ['Active Aerodynamics', 'Carbon Fiber Hood', 'Roll Cage']
  },
  {
    id: '10',
    make: 'Ferrari',
    model: 'F40',
    year: 1990,
    price: 2800000,
    mileage: 4500,
    engine: '2.9L V8 Twin-Turbo',
    transmission: '5-Speed Manual',
    image: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&q=80&w=1000',
    category: 'Classic',
    description: 'A legendary supercar built to celebrate Ferrari\'s 40th anniversary.',
    features: ['Kevlar Body Panels', 'Lexan Windows', 'Original Tool Kit']
  },
  {
    id: '11',
    make: 'Pagani',
    model: 'Huayra Roadster BC',
    year: 2022,
    price: 4500000,
    mileage: 12,
    engine: '6.0L V12 Biturbo',
    transmission: '7-Speed Xtrac',
    image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&q=80&w=1000',
    category: 'Hypercar',
    description: 'A hand-crafted work of art, blending extreme performance with exquisite detail.',
    features: ['Carbo-Titanium Chassis', 'Titanium Exhaust', 'Bespoke Luggage']
  },
  {
    id: '12',
    make: 'Jaguar',
    model: 'E-Type Series 1',
    year: 1965,
    price: 225000,
    mileage: 32000,
    engine: '4.2L Straight-6',
    transmission: '4-Speed Manual',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1000',
    category: 'Classic',
    description: 'Described by Enzo Ferrari as the most beautiful car ever made.',
    features: ['Concours Restoration', 'Wire Wheels', 'Original Interior']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Alexander Vance',
    role: 'Collector',
    content: 'LuxeAuto provides a level of service that matches the quality of their inventory. Truly exceptional.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: '2',
    name: 'Elena Rossi',
    role: 'Entrepreneur',
    content: 'The valuation process was transparent and professional. I wouldn\'t trust anyone else with my collection.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200'
  }
];
