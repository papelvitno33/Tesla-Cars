import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Button } from './ui/Button';
import { useNavigate } from 'react-router-dom';

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden bg-[#050505] flex items-center justify-center pt-20"
    >
      {/* Background Image / Pseudo-video */}
      <motion.div
        style={{ y, opacity }}
        className="absolute inset-0 z-0 origin-center"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#111111] via-black to-black opacity-60 z-10" />
        <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none opacity-20">
          <div className="w-full h-full border-[0.5px] border-white/10 grid grid-cols-6 md:grid-cols-12 grid-rows-6">
             {Array.from({length: 12 * 6}).map((_, i) => (
               <div key={i} className="border-r border-b border-white/5" />
             ))}
          </div>
        </div>
        <img
          src="https://images.unsplash.com/photo-1560958089-b8a1929cea89?q=80&w=2071&auto=format&fit=crop"
          alt="Cinematic Tesla"
          className="w-full h-full object-cover object-center scale-105"
        />
      </motion.div>

      {/* Content */}
      <div className="relative z-20 w-full max-w-[1600px] px-6 md:px-20 flex flex-col items-center text-center mt-[-10vh]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center gap-4"
        >
          <div className="mb-4 overflow-hidden">
            <motion.span
              initial={{ opacity: 0, y: "100%" }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="text-[11px] uppercase tracking-[0.5em] text-gray-400 block"
            >
              Advanced Electric Propulsion
            </motion.span>
          </div>
          <h1 className="text-[64px] md:text-[80px] lg:text-[112px] font-semibold tracking-tighter text-glow text-balance leading-[0.9]">
            DRIVE THE FUTURE
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="text-lg text-gray-300 max-w-xl font-light leading-relaxed mt-6"
          >
            Experience the pinnacle of engineering and artificial intelligence. Performance, safety, and efficiency redefined for the next generation of movement.
          </motion.p>
        </motion.div>
      </div>

      {/* CTAs fixed at bottom for hero */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-20 left-0 right-0 z-30 flex flex-row items-center justify-center gap-4 px-6"
      >
        <Button 
          variant="primary" 
          size="md" 
          onClick={() => {
            console.log('[Analytics]: hero_cta_clicked', { target: 'order' });
            navigate('/vehicles');
          }}
        >
          Order Now
        </Button>
        <Button 
          variant="secondary" 
          size="md" 
          onClick={() => {
            console.log('[Analytics]: hero_cta_clicked', { target: 'test_drive' });
          }}
        >
          Demo Drive
        </Button>
      </motion.div>
    </section>
  );
}
