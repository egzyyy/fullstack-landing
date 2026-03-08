import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ShieldAlert, Cpu, CheckCircle } from 'lucide-react';

export const AssessHubHero = () => {
  const { scrollY } = useScroll();
  const yImage = useTransform(scrollY, [0, 500], [0, 150]);
  const yOverlay = useTransform(scrollY, [0, 500], [0, -50]);

  return (
    <section className="relative min-h-screen bg-[#030014] overflow-hidden flex items-center justify-center pt-24 pb-32 font-sans selection:bg-purple-500/30 text-white">
      
      {/* Absolute Ambient Background Lights */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div 
          className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-purple-900/40 mix-blend-screen blur-[120px]"
          animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div 
          className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-blue-900/30 mix-blend-screen blur-[150px]"
          animate={{ scale: [1.2, 1, 1.2], rotate: [90, 0, 90], opacity: [0.4, 0.2, 0.4] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Grid Overlay for high-tech feel */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.05] mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Content */}
        <div className="text-left mt-10 lg:mt-0">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm font-semibold tracking-wide uppercase mb-6 shadow-[0_0_15px_rgba(168,85,247,0.15)]">
              <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse"></span>
              Next-Gen Assessment Engine
            </span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-linear-to-r from-white via-purple-100 to-purple-400 tracking-tight leading-tight mb-8"
          >
            Evolutionize <br />
            <span className="text-white">Digital Testing</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-lg md:text-xl text-purple-200/70 max-w-xl leading-relaxed font-light mb-10"
          >
            Deploy AI-driven exams, monitor real-time cheating prevention, and analyze student performance holographically with AssessHub.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button className="px-8 py-4 rounded-full bg-linear-to-r from-purple-600 to-indigo-600 text-white font-bold text-lg hover:shadow-[0_0_30px_rgba(147,51,234,0.5)] hover:scale-105 transition-all duration-300">
              Launch Platform
            </button>
            <button className="px-8 py-4 rounded-full bg-white/5 border border-white/10 text-white font-bold text-lg hover:bg-white/10 transition-colors backdrop-blur-md">
              View Demo
            </button>
          </motion.div>
        </div>

        {/* Right Imagery (Neo-Glassmorphism Floating Display) */}
        <div className="relative h-[600px] w-full hidden lg:block perspective-1000">
          <motion.div 
            style={{ y: yImage }}
            initial={{ opacity: 0, rotateY: -15, scale: 0.8 }}
            animate={{ opacity: 1, rotateY: 0, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
            className="absolute inset-0 rounded-3xl overflow-hidden glass-panel border border-white/10 shadow-[0_0_50px_rgba(147,51,234,0.2)]"
          >
            {/* The hyper-realistic generated image */}
            <motion.img 
              src="/images/assesshub/hero.png" 
              alt="Futuristic Student Interface"
              className="w-full h-full object-cover opacity-90 mix-blend-lighten"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            />
            
            {/* Overlay Glass Highlights */}
            <div className="absolute inset-0 bg-linear-to-tr from-purple-900/40 via-transparent to-white/10" />
          </motion.div>

          {/* Floating UI Elements over the image */}
          <motion.div 
            style={{ y: yOverlay }}
            className="absolute top-[15%] -left-[10%] bg-black/60 backdrop-blur-xl border border-white/10 p-4 rounded-2xl flex items-center gap-4 shadow-2xl"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.8, type: 'spring', bounce: 0.4 }}
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30">
              <CheckCircle className="text-emerald-400" size={24} />
            </div>
            <div>
              <p className="text-white text-sm font-bold">Auto-Grading Complete</p>
              <p className="text-emerald-400 text-xs font-mono">100% Accuracy</p>
            </div>
          </motion.div>

          <motion.div 
            style={{ y: yImage }} // Reverse parallax so it moves differently
            className="absolute bottom-[20%] -right-[5%] bg-black/60 backdrop-blur-xl border border-white/10 p-4 rounded-2xl flex items-center gap-4 shadow-2xl"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 1, type: 'spring', bounce: 0.4 }}
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center border border-blue-500/30">
              <Cpu className="text-blue-400" size={24} />
            </div>
            <div>
              <p className="text-white text-sm font-bold">AI Active Monitoring</p>
              <p className="text-blue-400 text-xs font-mono">Biometric Sync: OK</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
