import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

export const NutritionCompliance = () => {
  const points = [
    "Precise donor and recipient family tracking to establish verifiable Mahram lineages.",
    "Certified processes audited by independent Shariah experts and scholars.",
    "Transparent digital certificates issued to both families for immutable, long-term genealogical records.",
    "No commercial buying/selling of milk. Altruistic donation only, funded by community charity."
  ];

  return (
    <section className="py-24 bg-[#0d2f3d] relative overflow-hidden text-white">
      {/* Abstract dark tech background elements */}
      <div className="absolute -top-1/2 -right-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(87,204,153,0.1)_0%,transparent_50%)] blur-2xl"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-teal-900/30 rounded-full blur-[100px]"></div>

      <div className="max-w-[1400px] mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        
        {/* Left Side: Compliance Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, rotateX: -10 }}
          whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, type: "spring" }}
          className="relative rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10 group"
        >
           <img 
             src="/images/nutrition/nutrition_compliance_1772942642597.png" 
             alt="Shariah Compliance Digital Certificate"
             className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-[2000ms] ease-out brightness-90 group-hover:brightness-100"
           />
           {/* Scanline overlay running down the image */}
           <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,rgba(87,204,153,0.1)_50%,transparent_100%)] bg-[length:100%_4px] animate-scan pointer-events-none opacity-50"></div>
        </motion.div>

        {/* Right Side: Compliance Text */}
        <div className="lg:pl-8">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
             <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">
               Built entirely on <br />
               <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-300">
                 Uncompromising Ethics.
               </span>
             </h2>

             <p className="text-lg text-emerald-100/70 mb-10 leading-relaxed font-light">
               We deeply understand the monumental weight of Radā'ah. That's why AssessHub's Halimatus Saadia program integrates directly with identity bureaus to produce legally and religiously binding kinship decrees.
             </p>
          </motion.div>

          <div className="space-y-6">
            {points.map((point, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 + (index * 0.1) }}
                className="flex items-start gap-4"
              >
                <CheckCircle2 className="text-emerald-400 w-6 h-6 shrink-0 mt-1" />
                <p className="text-gray-300 font-light leading-relaxed">{point}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="mt-12"
          >
             <button className="flex items-center gap-2 text-emerald-400 font-semibold hover:text-emerald-300 transition-colors group">
                Read Complete Fatwa Documentation
                <span className="group-hover:translate-x-1 transition-transform">→</span>
             </button>
          </motion.div>
        </div>

      </div>
    </section>
  );
};
