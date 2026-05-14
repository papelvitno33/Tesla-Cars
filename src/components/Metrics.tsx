import { motion, useInView, useSpring, useTransform } from 'motion/react';
import { useRef, useEffect } from 'react';

function AnimatedNumber({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const spring = useSpring(0, {
    stiffness: 40,
    damping: 15,
    mass: 1,
  });

  useEffect(() => {
    if (isInView) {
      spring.set(value);
    }
  }, [isInView, spring, value]);

  const display = useTransform(spring, (current) => Math.round(current).toLocaleString());

  return <motion.span ref={ref}>{display}</motion.span>;
}

const metrics = [
  { label: 'Vehicles Delivered', value: 5040320, suffix: '+', highlight: false },
  { label: 'Safety Rating', value: 5, suffix: ' Stars', highlight: true },
  { label: 'Superchargers', value: 50000, suffix: '+', highlight: false },
  { label: 'CO2 Saved (Tons)', value: 120500, suffix: 'M', highlight: true },
];

export function Metrics() {
  return (
    <section className="py-32 bg-[#050505] border-t border-white/5 relative">
      {/* Background ambient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.02)_0%,rgba(0,0,0,0)_70%)] pointer-events-none" />
      
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <div className="mb-4 overflow-hidden">
            <span className="text-[11px] uppercase tracking-[0.5em] text-gray-400 block">
              Global Impact
            </span>
          </div>
          <h2 className="text-[40px] md:text-[56px] font-semibold tracking-tighter text-white mb-4 leading-none">
            PROVEN AT SCALE
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {metrics.map((metric, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="flex flex-col items-center justify-center text-center group cursor-default"
            >
              <div className="text-4xl md:text-5xl font-bold text-white mb-1 tracking-tight tabular-nums flex items-baseline justify-center">
                <AnimatedNumber value={metric.value} />
                <span className="text-xl md:text-2xl text-white ml-0.5">{metric.suffix}</span>
              </div>
              <div className="text-[10px] uppercase tracking-[0.15em] text-gray-500 mt-2 transition-colors">
                {metric.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
