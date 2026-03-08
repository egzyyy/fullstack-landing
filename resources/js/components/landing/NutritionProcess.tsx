import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const defaultSteps = [
  {
    number: "01",
    title: "Registration & Verification",
    description: "Donors and recipients submit required medical history and identity documents on our secure portal.",
    image: "/images/nutrition/nutrition_step1.png",
  },
  {
    number: "02",
    title: "Medical Clearance & Tests",
    description: "Donors undergo authorized independent blood testing and are interviewed for lifestyle risks.",
    image: "/images/nutrition/nutrition_medical_tech_1772942626321.png",
  },
  {
    number: "03",
    title: "Secure Expression & Storage",
    description: "Cleared donors receive completely sterile containers to safely express back home.",
    image: "/images/nutrition/nutrition_hero_mother_1772942553430.png",
  },
  {
    number: "04",
    title: "Halal Matching & Kinship",
    description: "The system matches specific nutrient needs while actively recording Rada'ah.",
    image: "/images/nutrition/nutrition_compliance_1772942642597.png",
  },
  {
    number: "05",
    title: "Continuous Monitoring",
    description: "Our pediatric nutritionists continuously monitor the infant’s growth and adjust matches accordingly.",
    image: "/images/nutrition/nutrition_hero_mother_1772942553430.png", // Reuse high quality asset
  }
];

export const NutritionProcess = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  
  // Create an array of 5 cards to ensure there's always a hidden queue to pull from
  const cards = defaultSteps;

  useEffect(() => {
    if (isHovered) return;
    
    // Auto-advance step every 3 seconds
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % cards.length);
    }, 3000); 
    
    return () => clearInterval(timer);
  }, [isHovered, cards.length]);

  return (
    <section className="bg-[#0a0f1c] relative pt-32 pb-40 w-full overflow-hidden text-white border-y border-white/5 shadow-inner">
      
      <div className="text-center mb-20 relative z-10 max-w-[1400px] mx-auto px-6">
         <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
         >
           <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-6">
             The Journey of <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-400">Care</span>
           </h2>
           <p className="text-lg text-gray-400 font-light max-w-2xl mx-auto">
             A meticulously crafted framework guaranteeing purity, presented through seamless tracking.
           </p>
         </motion.div>
      </div>

      {/* 3D Scene Container */}
      <div 
        className="w-full h-[600px] relative flex justify-center perspective-[2000px] mt-12"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="relative w-full max-w-[1200px] h-full preserve-3d flex items-center justify-center">
           <AnimatePresence initial={false}>
             {cards.map((card, index) => {
               // Determine positioning logic
               let position = "hidden";
               
               if (index === currentIndex) {
                 position = "center";
               } else if (index === (currentIndex - 1 + cards.length) % cards.length) {
                 position = "left";
               } else if (index === (currentIndex + 1) % cards.length) {
                 position = "right";
               }

               // Don't render cards that are deep in the queue
               if (position === "hidden") return null;

               // Define Variant properties for the flat sliding i-Hadir style
               const variants = {
                 center: {
                   x: 0,
                   y: 0,
                   scale: 1,
                   zIndex: 30,
                   opacity: 1,
                   filter: "blur(0px) brightness(1)",
                 },
                 left: {
                   x: "-60%", // Positioned off to the left
                   y: 0,
                   scale: 0.8,
                   zIndex: 20,
                   opacity: 0.8,
                   filter: "blur(6px) brightness(0.4)", // Heavy blur and darken
                 },
                 right: {
                   x: "60%", // Positioned off to the right
                   y: 0,
                   scale: 0.8,
                   zIndex: 20,
                   opacity: 0.8,
                   filter: "blur(6px) brightness(0.4)", // Heavy blur and darken
                 }
               };

               return (
                 <motion.div
                   key={card.number}
                   className={`absolute w-[380px] h-[480px] rounded-3xl overflow-hidden cursor-pointer bg-gray-900 transition-all duration-700 ${position === 'center' ? 'shadow-[0_20px_50px_rgba(0,0,0,0.5)]' : 'shadow-none'}`}
                   variants={variants}
                   initial={false}
                   animate={position}
                   // Smooth flat sliding transition, no 3D
                   transition={{ 
                     type: "spring", 
                     stiffness: 120, 
                     damping: 20, 
                     mass: 1,
                   }}
                   onClick={() => {
                     if (position === "left") {
                       setCurrentIndex((currentIndex - 1 + cards.length) % cards.length);
                     } else if (position === "right") {
                       setCurrentIndex((currentIndex + 1) % cards.length);
                     }
                   }}
                 >
                    {/* Realistic Full-Bleed Background Image */}
                    <div className="absolute inset-0 preserve-3d">
                      <img 
                        src={card.image} 
                        alt={card.title} 
                        className={`w-full h-full object-cover transition-all duration-1000 ${position === "center" ? 'opacity-90 scale-100' : 'opacity-100 scale-105'}`} 
                      />
                      {/* Heavy gradient from transparent to dark base for text legibility */}
                      <div className="absolute inset-0 bg-linear-to-t from-[#0f172a] via-[#0f172a]/70 to-transparent"></div>
                    </div>
                    
                    {/* Centered Floating Content exactly matching the screenshot style */}
                    <div className="absolute inset-0 z-10 p-6 md:p-8 flex flex-col justify-end">
                      
                      <div className={`w-full transition-opacity duration-700 ${position === "center" ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                        {/* Title Section with Inline Icon Badge */}
                        <div className="flex items-center gap-4 mb-3">
                           {/* Small red/rose colored icon circle to match reference */}
                           <div className="w-12 h-12 shrink-0 rounded-full bg-rose-600/90 flex items-center justify-center text-white shadow-lg shadow-rose-900/50">
                             <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                               <path d="M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4"></path><path d="M14 2v4a2 2 0 0 0 2 2h4"></path><path d="m3 15 2 2 4-4"></path>
                             </svg>
                           </div>
                           <h3 className="text-2xl font-bold text-white leading-tight">
                             {card.title}
                           </h3>
                        </div>
                        
                        {/* Description */}
                        <p className="text-sm text-gray-300 leading-relaxed font-normal ml-[4rem]">
                          {card.description}
                        </p>
                      </div>

                    </div>
                 </motion.div>
               );
             })}
           </AnimatePresence>
        </div>
      </div>
      
    </section>
  );
};
