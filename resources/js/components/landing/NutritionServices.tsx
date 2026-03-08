import React from 'react';
import { motion } from 'framer-motion';
import { Stethoscope, LibraryBig, ThermometerSnowflake, Scale } from 'lucide-react';

export const NutritionServices = () => {
  return (
    <section className="py-24 bg-gray-50 relative overflow-hidden">
      {/* Decorative accent */}
      <div className="absolute top-0 right-1/4 w-1/2 h-[1px] bg-linear-to-r from-transparent via-emerald-200 to-transparent"></div>

      <div className="max-w-[1400px] mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-[#1a5f7a] tracking-tight mb-4"
          >
            Engineered for <span className="text-emerald-500">Trust</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-600 max-w-2xl mx-auto font-light"
          >
            We merge state-of-the-art medical screening with rigorous Islamic principles to ensure unconditional safety and transparency.
          </motion.p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[320px]">
          
          {/* Card 1: Donor Screening (Large, spans 2 cols) */}
          <motion.div 
            initial={{ opacity: 0, rotateX: -15, y: 40, scale: 0.95 }}
            whileInView={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1, duration: 0.8, type: "spring", bounce: 0.3 }}
            className="group relative md:col-span-2 rounded-4xl bg-white border border-gray-100 p-8 overflow-hidden hover:shadow-[0_20px_40px_-15px_rgba(26,95,122,0.1)] transition-all duration-500"
          >
            <div className="absolute inset-0 bg-linear-to-br from-emerald-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            {/* Glowing Border effect */}
            <div className="absolute inset-0 rounded-[2rem] border-2 border-transparent group-hover:border-emerald-500/20 transition-colors duration-500"></div>
            
            <div className="relative z-10 flex flex-col h-full justify-between w-2/3">
               <div className="w-14 h-14 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-600 mb-6 group-hover:scale-110 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-500">
                  <Stethoscope className="w-7 h-7" />
               </div>
               <div>
                  <h3 className="text-2xl font-bold text-[#1a5f7a] mb-3">Comprehensive Donor Screening</h3>
                  <p className="text-gray-600 leading-relaxed font-light">
                    Every donor undergoes rigorous medical interviews and comprehensive blood panels. We test for viruses and bacteria to ensure absolute clinical safety for every drop of milk donated.
                  </p>
               </div>
            </div>

            {/* Decorative Graphic */}
            <div className="absolute right-0 bottom-0 w-1/2 h-full opacity-10 group-hover:opacity-20 transition-opacity duration-700 pointer-events-none translate-x-12 translate-y-12 group-hover:translate-x-4 group-hover:translate-y-4">
              <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                <path fill="#57cc99" d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,81.3,-46.3C90.8,-33.5,96.8,-18,97.7,-2.1C98.6,13.8,94.5,29.9,85.4,43.3C76.3,56.7,62.3,67.3,47.3,74.7C32.3,82.1,16.2,86.3,0.3,85.8C-15.6,85.3,-31.2,80.1,-45.5,72C-59.8,63.9,-72.8,52.8,-80.7,39C-88.6,25.2,-91.4,8.8,-88.7,-6.7C-86,-22.2,-77.8,-36.8,-66.6,-48C-55.4,-59.2,-41.2,-67.1,-27.2,-73.4C-13.2,-79.7,0.6,-84.4,14.6,-82.1C28.6,-79.8,42.6,-70.5,44.7,-76.4Z" transform="translate(100 100)" />
              </svg>
            </div>
          </motion.div>

          {/* Card 2: Fatwa Compliance (Tall, spans 1 col) */}
          <motion.div 
            initial={{ opacity: 0, rotateX: -15, y: 40, scale: 0.95 }}
            whileInView={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.25, duration: 0.8, type: "spring", bounce: 0.3 }}
            className="group relative md:col-span-1 border border-gray-100 rounded-4xl bg-white p-8 overflow-hidden hover:shadow-[0_20px_40px_-15px_rgba(26,95,122,0.1)] transition-all duration-500"
          >
             <div className="absolute inset-0 bg-linear-to-bl from-amber-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
             <div className="absolute inset-0 rounded-[2rem] border-2 border-transparent group-hover:border-amber-400/20 transition-colors duration-500"></div>

             <div className="relative z-10 flex flex-col h-full">
               <div className="w-14 h-14 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-600 mb-6 group-hover:scale-110 group-hover:bg-amber-400 group-hover:text-white transition-all duration-500">
                  <Scale className="w-7 h-7" />
               </div>
               <div className="mt-auto">
                  <h3 className="text-2xl font-bold text-[#1a5f7a] mb-3">Fatwa Board Supervised</h3>
                  <p className="text-gray-600 leading-relaxed font-light">
                    Governed entirely by certified Islamic scholars. Our protocols mirror the exact requirements established in recognized fataawa regarding Radā'ah.
                  </p>
               </div>
            </div>
          </motion.div>

          {/* Card 3: Mahram Trait Tracking */}
          <motion.div 
            initial={{ opacity: 0, rotateX: -15, y: 40, scale: 0.95 }}
            whileInView={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.4, duration: 0.8, type: "spring", bounce: 0.3 }}
            className="group relative md:col-span-1 border border-gray-100 rounded-4xl bg-white p-8 overflow-hidden hover:shadow-[0_20px_40px_-15px_rgba(26,95,122,0.1)] transition-all duration-500"
          >
             <div className="absolute inset-0 bg-linear-to-tr from-[#1a5f7a]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
             <div className="absolute inset-0 rounded-[2rem] border-2 border-transparent group-hover:border-[#1a5f7a]/20 transition-colors duration-500"></div>

             <div className="relative z-10 flex flex-col h-full">
               <div className="w-14 h-14 rounded-2xl bg-[#1a5f7a]/10 flex items-center justify-center text-[#1a5f7a] mb-6 group-hover:scale-110 group-hover:bg-[#1a5f7a] group-hover:text-white transition-all duration-500">
                  <LibraryBig className="w-7 h-7" />
               </div>
               <div className="mt-auto">
                  <h3 className="text-xl font-bold text-[#1a5f7a] mb-3">Immutable Kinship Tracking</h3>
                  <p className="text-gray-600 leading-relaxed font-light text-sm">
                    Irreversible digital storage explicitly tracking the exact lineage of the donor and recipient to prevent future consanguinity.
                  </p>
               </div>
            </div>
          </motion.div>

          {/* Card 4: Safe Cold-Chain Storage (Spans 2 cols) */}
          <motion.div 
            initial={{ opacity: 0, rotateX: -15, y: 40, scale: 0.95 }}
            whileInView={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.55, duration: 0.8, type: "spring", bounce: 0.3 }}
            className="group relative md:col-span-2 border border-gray-100 rounded-4xl bg-white p-8 overflow-hidden hover:shadow-[0_20px_40px_-15px_rgba(26,95,122,0.1)] transition-all duration-500 flex"
          >
             <div className="absolute inset-0 bg-linear-to-tl from-cyan-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
             <div className="absolute inset-0 rounded-[2rem] border-2 border-transparent group-hover:border-cyan-500/20 transition-colors duration-500"></div>

             <div className="relative z-10 flex flex-col justify-center w-1/2 pr-8">
               <div className="w-14 h-14 rounded-2xl bg-cyan-100 flex items-center justify-center text-cyan-600 mb-6 group-hover:scale-110 group-hover:bg-cyan-500 group-hover:text-white transition-all duration-500">
                  <ThermometerSnowflake className="w-7 h-7" />
               </div>
               <div>
                  <h3 className="text-2xl font-bold text-[#1a5f7a] mb-3">Clinical Cold-Chain Logistics</h3>
                  <p className="text-gray-600 leading-relaxed font-light">
                    Donated milk is immediately pastuerized and securely transported via strict temperature-controlled logistics, ensuring nutrient preservation and halting bacterial growth.
                  </p>
               </div>
            </div>

            {/* Injected image from the generated assets for flair via inline CSS pseudo-element or just an actual img */}
            <div className="absolute right-0 top-0 h-full w-1/2 overflow-hidden rounded-r-[2rem]">
               <div className="absolute inset-0 bg-linear-to-r from-white via-white/80 to-transparent z-10 w-1/2" />
               <img 
                 src="/images/nutrition/nutrition_medical_tech_1772942626321.png" 
                 alt="Cold Storage Tech" 
                 className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2000ms] ease-out"
               />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
