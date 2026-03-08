import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useAnimationControls } from 'framer-motion';
import { ShieldCheck, HeartPulse, Activity } from 'lucide-react';

export const NutritionHero = () => {
  const { scrollY } = useScroll();
  const imageY = useTransform(scrollY, [0, 500], [0, 80]);
  const badgeY1 = useTransform(scrollY, [0, 500], [0, -40]);
  const badgeY2 = useTransform(scrollY, [0, 500], [0, -60]);

  // Master sequence controls
  const controlsImage = useAnimationControls();
  const controlsText = useAnimationControls();
  const controlsBadges = useAnimationControls();

  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const sequence = async () => {
      // Step 1: Image starts massive and centered (handled by CSS initial state on the div)
      // Wait a tiny bit on load
      await new Promise(r => setTimeout(r, 300));

      // Step 2: Image scales down and translates into its natural grid slot
      await controlsImage.start({
        scale: 1,
        x: 0,
        y: 0,
        opacity: 1,
        transition: { duration: 1.5, type: "spring", bounce: 0.15 }
      });

      // Step 3: Reveal the text lines staggered
      controlsText.start(i => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, delay: i * 0.15, ease: "easeOut" }
      }));

      // Step 4: Float in the badges
      controlsBadges.start(i => ({
        opacity: 1,
        scale: 1,
        x: 0,
        transition: { duration: 0.8, delay: i * 0.2, type: "spring" }
      }));
      
      setHasAnimated(true);
    };

    if (!hasAnimated) {
      sequence();
    }
  }, [controlsImage, controlsText, controlsBadges, hasAnimated]);

  const splitHeadline = "Nurturing Life, Upholding Ethics.".split(" ");

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-white pt-24 pb-16">
      {/* Premium ambient glows */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-emerald-100/40 rounded-full blur-[120px] mix-blend-multiply opacity-70 pointer-events-none transform translate-x-1/3 -translate-y-1/3"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#1a5f7a]/5 rounded-full blur-[100px] mix-blend-multiply opacity-60 pointer-events-none transform -translate-x-1/3 translate-y-1/3"></div>
      
      {/* Subtle Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_20%,transparent_100%)] opacity-30 pointer-events-none"></div>

      <div className="max-w-[1400px] mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10 w-full">
        
        {/* Left Column: Typography & CTA */}
        <div className="flex flex-col items-start pt-10 lg:pt-0 relative z-20">
          <motion.div
            custom={0}
            initial={{ opacity: 0, y: 20 }}
            animate={controlsText}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 font-semibold text-sm mb-8 shadow-sm"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Halimatus Saadia Milk Bank Authorized
          </motion.div>

          <h1 className="text-5xl lg:text-7xl font-black text-[#1a5f7a] leading-[1.1] tracking-tight mb-8 overflow-hidden flex flex-wrap gap-x-4">
            {splitHeadline.map((word, index) => (
              <motion.span
                key={index}
                custom={1 + index}
                initial={{ opacity: 0, y: 50 }}
                animate={controlsText}
                className={index >= 2 ? "text-transparent bg-clip-text bg-linear-to-r from-emerald-500 to-[#1a5f7a] block" : "block"}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            custom={6}
            initial={{ opacity: 0, y: 20 }}
            animate={controlsText}
            className="text-xl text-gray-600 mb-10 max-w-lg leading-relaxed font-light origin-left"
          >
            A Shariah-compliant, clinically secure, and elegantly simple milk sharing platform. Connecting generous donors with infants in need, while meticulously preserving Mahram lineages.
          </motion.p>

          <motion.div
            custom={7}
            initial={{ opacity: 0, y: 20 }}
            animate={controlsText}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <button className="px-8 py-4 rounded-full bg-linear-to-r from-[#1a5f7a] to-teal-700 text-white font-bold text-lg hover:shadow-[0_0_30px_rgba(26,95,122,0.3)] hover:-translate-y-1 transition-all duration-300">
              Become a Donor
            </button>
            <button className="px-8 py-4 rounded-full bg-white border border-gray-200 text-[#1a5f7a] font-bold text-lg hover:bg-gray-50 hover:border-gray-300 transition-all duration-300 shadow-xs">
              Request Milk
            </button>
          </motion.div>
          
          <motion.div 
            custom={8}
            initial={{ opacity: 0, y: 20 }}
            animate={controlsText}
            className="mt-12 flex items-center gap-4 text-sm font-medium text-gray-500"
          >
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden shadow-xs">
                  <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="Donor" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <p>Trusted by <strong className="text-[#1a5f7a]">500+</strong> verified families</p>
          </motion.div>
        </div>

        {/* Right Column: Parallax Image + Floating Badges */}
        <div className="relative w-full h-[600px] lg:h-[700px] perspective-[2000px] flex items-center justify-center">
          
          {/* Main Cinematic Image Container - starts absolutely huge and centered via initial x/scale offsets */}
          <motion.div
            initial={{ 
              opacity: 0, 
              scale: 1.8, 
              x: "-50vw", // Push image perfectly to screen center relative to this right-column container
              y: "10vh" 
            }}
            animate={controlsImage}
            style={hasAnimated ? { y: imageY } : {}}
            className="w-full h-[85%] relative rounded-3xl overflow-hidden shadow-2xl ring-1 ring-gray-900/5 z-40"
          >
            <img 
              src="/images/nutrition/nutrition_hero_mother_1772942553430.png" 
              alt="Muslim mother cradling baby"
              className="w-full h-full object-cover object-center scale-105"
            />
            {/* Elegant glass gradient overlay mapping the bottom edge */}
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black/40 to-transparent"></div>
          </motion.div>

          {/* Floating Badge 1 - Shariah Compliance */}
          <motion.div
             custom={0}
             initial={{ opacity: 0, x: -50, scale: 0.8 }}
             animate={controlsBadges}
             style={{ y: badgeY1 }}
             className="absolute z-50 top-[10%] -left-8 lg:-left-12 bg-white/80 backdrop-blur-xl border border-white p-4 rounded-2xl shadow-xl flex items-center gap-4 hover:scale-105 transition-transform cursor-pointer"
          >
            <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div className="pr-4">
              <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Certified</p>
              <p className="text-[#1a5f7a] font-bold text-lg">100% Halal</p>
            </div>
          </motion.div>

          {/* Floating Badge 2 - Clinical Safety */}
          <motion.div
             custom={1}
             initial={{ opacity: 0, x: 50, scale: 0.8 }}
             animate={controlsBadges}
             style={{ y: badgeY2 }}
             className="absolute z-50 bottom-[20%] -right-8 lg:-right-6 bg-white/80 backdrop-blur-xl border border-white p-4 rounded-2xl shadow-xl flex items-center gap-4 hover:scale-105 transition-transform cursor-pointer"
          >
            <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center text-red-500 shrink-0">
              <HeartPulse className="w-6 h-6" />
            </div>
            <div className="pr-4">
              <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Screening</p>
              <p className="text-[#1a5f7a] font-bold text-lg">Clinical Grade</p>
            </div>
          </motion.div>

          {/* Floating Badge 3 - Activity Ring (Subtle) */}
          <motion.div
             animate={{ y: [0, -15, 0] }}
             transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
             className="absolute z-50 top-[45%] lg:top-[50%] -left-4 lg:-left-2 bg-white/90 backdrop-blur-md p-3 rounded-full shadow-lg text-[#1a5f7a]"
          >
             <Activity className="w-6 h-6" />
          </motion.div>
        </div>

      </div>
    </section>
  );
};
