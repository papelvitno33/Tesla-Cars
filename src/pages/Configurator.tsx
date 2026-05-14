import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navbar } from '../components/Navbar';
import { Button } from '../components/ui/Button';
import { Check, ChevronRight } from 'lucide-react';

const colors = [
  { name: 'Stealth Grey', hex: '#2C2D2F', price: 'Included' },
  { name: 'Pearl White', hex: '#FFFFFF', price: '$1,500' },
  { name: 'Solid Black', hex: '#000000', price: '$1,500' },
  { name: 'Ultra Red', hex: '#8B0000', price: '$3,000' },
];

export function Configurator() {
  const [selectedColor, setSelectedColor] = useState(0);

  return (
    <div className="bg-[#050505] min-h-screen text-white pt-24">
      <Navbar />
      
      <div className="max-w-[1600px] mx-auto px-6 lg:px-20 grid lg:grid-cols-12 gap-16 h-[calc(100vh-6rem)]">
        
        {/* Left: 3D Viewer Area / Image */}
        <div className="lg:col-span-8 relative flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedColor}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.6 }}
              className="w-full"
            >
              <img 
                src="https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=2070&auto=format&fit=crop" 
                alt="Model S Configuration"
                className="w-full h-auto max-h-[70vh] object-contain drop-shadow-2xl mix-blend-screen"
                style={{
                  filter: selectedColor === 3 ? 'hue-rotate(-40deg) saturate(1.5)' : 
                          selectedColor === 1 ? 'brightness(1.5) grayscale(1)' :
                          selectedColor === 0 ? 'grayscale(0.5)' : 'none'
                }}
              />
            </motion.div>
          </AnimatePresence>
          
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-widest text-[#050505] bg-white px-4 py-2 rounded-sm font-bold">
            Simulated 3D Model
          </div>
        </div>

        {/* Right: Configuration Form */}
        <div className="lg:col-span-4 flex flex-col h-full overflow-y-auto hide-scrollbar pb-32">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col gap-10 mt-10"
          >
            <div>
              <h1 className="text-[40px] font-semibold tracking-tighter mb-2 leading-none">Model S</h1>
              <p className="text-[11px] uppercase tracking-[0.5em] text-gray-400 block mt-2">Plaid All-Wheel Drive</p>
            </div>

            {/* Delivery Est */}
            <div className="glass-card p-6 border-white/5 bg-white/[0.01]">
              <div className="text-[10px] uppercase tracking-widest text-white/50 mb-2">Est. Delivery: Sep – Oct 2026</div>
              <div className="text-3xl font-semibold tracking-tight">$89,990</div>
              <div className="text-[10px] text-gray-500 mt-2">Excludes taxes and fees.</div>
            </div>

            {/* Paint Selection */}
            <div>
              <h3 className="text-sm uppercase tracking-widest font-medium text-white/80 mb-6 flex justify-between">
                <span>Paint</span>
                <span className="text-white/60">{colors[selectedColor].name}</span>
              </h3>
              <div className="flex gap-4">
                {colors.map((color, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedColor(idx)}
                    className="relative w-12 h-12 rounded-full border-2 border-transparent transition-all duration-300"
                    style={{ borderColor: selectedColor === idx ? 'white' : 'transparent' }}
                  >
                    <span 
                      className="absolute inset-1 rounded-full shadow-inner"
                      style={{ backgroundColor: color.hex, border: color.hex === '#000000' || color.hex === '#2C2D2F' ? '1px solid rgba(255,255,255,0.2)' : 'none' }}
                    />
                    {selectedColor === idx && (
                      <Check className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 text-white mix-blend-difference" />
                    )}
                  </button>
                ))}
              </div>
              <div className="mt-4 text-[10px] uppercase tracking-widest text-gray-500">{colors[selectedColor].price}</div>
            </div>

            <div className="w-full h-[1px] bg-white/10 my-4" />

            <Button 
              variant="primary" 
              size="lg" 
              className="w-full flex justify-center items-center gap-2 group"
              onClick={() => {
                console.log('[Analytics Event]: user_intent_checkout', { model: 'Model S', price: '$89,990' });
              }}
            >
              <span>Continue to Payment</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            
          </motion.div>
        </div>
      </div>
    </div>
  );
}
