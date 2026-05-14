import { motion } from 'motion/react';
import { Button } from './ui/Button';

export function FinalCTA() {
  return (
    <section className="relative py-48 overflow-hidden bg-[#050505] flex items-center justify-center">
      <div className="absolute inset-0 z-0 opacity-40">
        <img 
          src="https://images.unsplash.com/photo-1536700503339-1e4b06520771?q=80&w=2070&auto=format&fit=crop" 
          alt="Atmospheric Road" 
          className="w-full h-full object-cover parallax-bg"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]" />
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto px-6 text-center">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 1 }}
        >
          <div className="mb-6 overflow-hidden">
            <motion.span className="text-[11px] uppercase tracking-[0.5em] text-gray-400 block">
              Join the Fleet
            </motion.span>
          </div>
          <h2 className="text-[40px] md:text-[64px] font-semibold tracking-tighter text-white mb-6 leading-none">
            THE FUTURE IS ALREADY HERE.
          </h2>
          <p className="text-lg md:text-xl font-light text-gray-300 max-w-xl mx-auto mb-12">
            Schedule a test drive today and experience the paradigm shift in automotive engineering.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="primary" size="md">
              Order Tesla
            </Button>
            <Button variant="secondary" size="md">
              Experience Test Drive
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
