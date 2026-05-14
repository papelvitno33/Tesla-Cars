import { motion } from 'motion/react';
import { Button } from './ui/Button';

const vehicles = [
  {
    name: 'Model S',
    tagline: 'Dual Motor All-Wheel Drive',
    image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=2070&auto=format&fit=crop',
    specs: { range: '402 mi', speed: '149 mph', accel: '3.1s' },
  },
  {
    name: 'Cybertruck',
    tagline: 'Better utility than a truck',
    image: 'https://images.unsplash.com/photo-1709425516943-4cebe7e8cf50?q=80&w=2070&auto=format&fit=crop',
    specs: { range: '340 mi', speed: '112 mph', accel: '2.6s' },
  },
  {
    name: 'Model 3',
    tagline: 'Agility meets intelligence',
    image: 'https://images.unsplash.com/photo-1561580125-028ce3cb82eb?q=80&w=2070&auto=format&fit=crop',
    specs: { range: '341 mi', speed: '125 mph', accel: '4.2s' },
  }
];

export function FeaturedVehicles() {
  return (
    <section className="py-32 bg-[#050505]">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-4 overflow-hidden">
              <span className="text-[11px] uppercase tracking-[0.5em] text-gray-400 block">
                Lineup
              </span>
            </div>
            <h2 className="text-[40px] md:text-[56px] font-semibold tracking-tighter text-white mb-2 leading-none">
              THE FLEET
            </h2>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Button variant="outline">Complete Lineup</Button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {vehicles.map((vehicle, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.2 }}
              className="group relative h-[600px] overflow-hidden rounded-sm cursor-pointer glass-card border-none"
            >
              {/* Background Image */}
              <div className="absolute inset-0 transition-transform duration-1000 group-hover:scale-105">
                <img 
                  src={vehicle.image} 
                  alt={vehicle.name}
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/95 via-[#050505]/20 to-transparent" />
              </div>

              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="transform transition-transform duration-500 group-hover:-translate-y-4">
                  <h3 className="text-3xl font-semibold text-white mb-1 tracking-tight">{vehicle.name}</h3>
                  <p className="text-[11px] uppercase tracking-widest text-white/50 mb-8 font-medium">{vehicle.tagline}</p>
                  
                  <div className="flex gap-8 mb-8">
                    <div className="flex flex-col">
                      <span className="text-2xl font-bold tracking-tight text-white flex items-baseline">
                        {vehicle.specs.range.replace(' mi', '')}
                        <span className="text-sm align-top font-normal ml-0.5">mi</span>
                      </span>
                      <span className="text-[10px] uppercase tracking-[0.15em] text-gray-500 mt-1">Range</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-2xl font-bold tracking-tight text-white flex items-baseline">
                        {vehicle.specs.speed.replace(' mph', '')}
                        <span className="text-sm align-top font-normal ml-0.5">mph</span>
                      </span>
                      <span className="text-[10px] uppercase tracking-[0.15em] text-gray-500 mt-1">Top Speed</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-2xl font-bold tracking-tight text-white flex items-baseline">
                        {vehicle.specs.accel.replace('s', '')}
                        <span className="text-sm align-top font-normal ml-0.5">s</span>
                      </span>
                      <span className="text-[10px] uppercase tracking-[0.15em] text-gray-500 mt-1">0-60 mph</span>
                    </div>
                  </div>

                  <div className="flex gap-4 opacity-0 transform translate-y-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                    <Button variant="primary" size="md" className="w-full">Order</Button>
                    <Button variant="secondary" size="md" className="w-full">Details</Button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
