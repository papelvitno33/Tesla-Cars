import { motion } from 'motion/react';

export function AutopilotSummary() {
  return (
    <section className="relative py-32 bg-[#050505] overflow-hidden flex items-center min-h-[80vh]">
      {/* Background Graphic / Video representation */}
      <div className="absolute inset-0 z-0">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="w-full h-full object-cover opacity-40 scale-105"
          poster="https://images.unsplash.com/photo-1618244972963-dbee1a7edc95?q=80&w=2070&auto=format&fit=crop"
        >
          {/* We use a poster to simulate the video for now */}
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/80 to-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-12">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="flex flex-col justify-center"
        >
          <div className="mb-4 inline-flex items-center gap-2">
             <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
             <span className="text-[11px] uppercase tracking-[0.2em] text-white/70 font-semibold">Active AI Vision</span>
          </div>

          <h2 className="text-[48px] md:text-[72px] font-semibold tracking-tighter text-white mb-6 leading-none">
            FULL<br />SELF-DRIVING
          </h2>
          
          <p className="text-lg font-light text-gray-300 mb-8 max-w-md leading-relaxed">
            Powered by advanced neural networks and spatial artificial intelligence. 
            The vehicle processes visual data in real-time to navigate complex environments with superhuman precision.
          </p>

          <div className="grid grid-cols-2 gap-8 border-t border-white/10 pt-8">
            <div>
              <div className="text-4xl font-semibold text-white mb-1 tracking-tight tabular-nums">360°</div>
              <div className="text-[10px] uppercase tracking-[0.15em] text-gray-500">Surround Visibility</div>
            </div>
            <div>
              <div className="text-4xl font-semibold text-white mb-1 tracking-tight tabular-nums">250m</div>
              <div className="text-[10px] uppercase tracking-[0.15em] text-gray-500">Visual Processing</div>
            </div>
          </div>
        </motion.div>

        {/* Abstract UI representation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="hidden md:flex items-center justify-center relative"
        >
          <div className="relative w-full aspect-square max-w-lg border border-white/10 rounded-full flex items-center justify-center p-8">
            <div className="absolute inset-0 border border-white/5 rounded-full animate-[spin_60s_linear_infinite]" />
            <div className="absolute inset-4 border border-dashed border-white/10 rounded-full animate-[spin_40s_linear_infinite_reverse]" />
            <div className="absolute inset-12 bg-white/5 rounded-full backdrop-blur-md flex items-center justify-center">
              <div className="w-1/2 h-1/2 rounded-full bg-blue-500/10 blur-2xl" />
              <div className="w-1/4 h-1/4 rounded-full bg-blue-400/10 blur-xl absolute -top-4 -left-4" />
            </div>
            <div className="relative text-[11px] font-mono text-white/50 tracking-widest text-center uppercase">
              NEURAL<br/>PROCESSING<br/>UNIT
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
