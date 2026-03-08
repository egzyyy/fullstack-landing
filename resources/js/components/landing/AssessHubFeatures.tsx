import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Sparkles, BrainCircuit, BarChart4 } from 'lucide-react';

export const AssessHubFeatures = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section className="py-32 bg-[#030014] relative overflow-hidden text-white" ref={containerRef}>
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay"></div>
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-purple-900/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
             <h2 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-linear-to-r from-white to-purple-400 mb-6">
              Neural Assessment Core
            </h2>
            <p className="text-xl text-purple-200/60 max-w-3xl mx-auto font-light">
              Experience the future of evaluations. Our proprietary AI engine completely removes manual grading while protecting academic integrity through biometric monitoring.
            </p>
          </motion.div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[400px]">
          
          {/* Card 1: Full Width Analytics Hologram */}
          <motion.div 
            className="md:col-span-3 rounded-3xl bg-white/2 border border-white/10 overflow-hidden relative group hover:border-purple-500/50 transition-colors duration-500"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="absolute inset-0 bg-linear-to-t from-[#030014] via-[#030014]/80 to-transparent z-10" />
            <motion.img 
              src="/images/assesshub/analytics.png" 
              alt="Holographic Analytics"
              className="absolute inset-0 w-full h-[150%] object-cover object-top opacity-60 group-hover:opacity-100 transition-opacity duration-700"
              whileHover={{ y: "-10%" }}
              transition={{ type: "spring", stiffness: 100, damping: 30 }}
            />
            
            <div className="absolute bottom-0 left-0 p-10 z-20 w-full md:w-2/3">
              <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center border border-purple-500/30 mb-6 backdrop-blur-md">
                <BarChart4 className="text-purple-400" />
              </div>
              <h3 className="text-3xl font-bold mb-4">Holographic Data Cortex</h3>
              <p className="text-purple-200/70 text-lg leading-relaxed">
                Dive deep into predictive student analytics. Our engine identifies knowledge gaps before they become failures, mapping out personalized learning trajectories automatically.
              </p>
            </div>
          </motion.div>

          {/* Card 2: AI Grading */}
          <motion.div 
            className="md:col-span-2 rounded-3xl bg-white/2 border border-white/10 overflow-hidden relative group hover:border-blue-500/50 transition-colors duration-500"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="absolute inset-0 bg-linear-to-r from-[#030014] via-[#030014]/60 to-transparent z-10" />
            <motion.img 
              src="/images/assesshub/grading.png" 
              alt="AI Grading Core"
              className="absolute right-0 top-0 h-full w-2/3 object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 origin-right"
            />
            
            <div className="absolute inset-0 p-10 z-20 flex flex-col justify-center w-full md:w-2/3">
              <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center border border-blue-500/30 mb-6 backdrop-blur-md">
                <BrainCircuit className="text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Synaptic Auto-Grading</h3>
              <p className="text-purple-200/70">
                Essays, mathematics, and complex reasoning—graded instantly. Our AI understands context, nuance, and logic patterns, returning comprehensive feedback in milliseconds.
              </p>
            </div>
          </motion.div>

          {/* Card 3: Creation Engine */}
          <motion.div 
            className="md:col-span-1 rounded-3xl bg-white/2 border border-white/10 overflow-hidden relative group hover:border-pink-500/50 transition-colors duration-500 p-10 flex flex-col justify-between"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {/* Ambient Background Glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/20 blur-[50px] group-hover:bg-pink-500/40 transition-colors duration-500"></div>

            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-pink-500/20 flex items-center justify-center border border-pink-500/30 mb-6 backdrop-blur-md">
                <Sparkles className="text-pink-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Generative Creation</h3>
              <p className="text-purple-200/70 text-sm">
                Provide a prompt or an existing syllabus, and the engine will instantly forge a highly-secure, balanced assessment tailored exactly to your curriculum.
              </p>
            </div>

            {/* Simulated UI lines */}
            <div className="space-y-3 relative z-10 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-linear-to-r from-pink-500 to-purple-500" 
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  transition={{ duration: 2, delay: 1 }}
                />
              </div>
              <div className="h-2 w-3/4 bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-linear-to-r from-pink-500 to-purple-500" 
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  transition={{ duration: 2, delay: 1.2 }}
                />
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
