import React from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { BookOpen, ShieldCheck, BarChart3, CheckCircle2 } from 'lucide-react';

const listContainerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    }
  }
};

const listItemVariants: Variants = {
  hidden: { opacity: 0, x: -20, filter: "blur(4px)" },
  show: { opacity: 1, x: 0, filter: "blur(0px)", transition: { type: "spring", stiffness: 300, damping: 24 } }
};

const UserCard = ({ title, icon: Icon, colorClass, features, delay, shadowColor }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 80, scale: 0.95 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.8, delay, ease: [0.25, 0.8, 0.25, 1] }} // Smooth realistic spring
    whileHover={{ 
      y: -15,
      scale: 1.02,
      boxShadow: `0 40px 80px -20px ${shadowColor}`,
      transition: { type: "spring", stiffness: 400, damping: 25 }
    }}
    className="bg-white/80 backdrop-blur-xl rounded-[2rem] overflow-hidden shadow-xl border border-white flex flex-col h-full cursor-pointer group relative z-10"
  >
    {/* Inner glow effect on hover */}
    <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 bg-gradient-to-b from-${colorClass.replace('bg-', '')} to-transparent transition-opacity duration-500 rounded-[2rem] pointer-events-none`} />

    {/* Header Section */}
    <div className={`p-8 ${colorClass} text-white relative overflow-hidden`}>
      {/* Animated Shine Effect */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12"
        initial={{ x: '-200%' }}
        animate={{ x: '200%' }}
        transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 5, ease: "easeInOut" }}
      />
      
      {/* Background Icon Watermark */}
      <div className="absolute -right-6 -top-6 opacity-10 transform rotate-12 group-hover:rotate-0 transition-transform duration-700">
        <Icon size={120} />
      </div>

      <motion.div 
        className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md mb-6 relative z-10 shadow-[0_8px_32px_rgba(0,0,0,0.1)] border border-white/20"
        whileHover={{ scale: 1.15, rotate: 5 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      >
        <Icon size={36} className="text-white drop-shadow-md" />
      </motion.div>
      <h3 className="text-3xl font-black relative z-10 tracking-tight">{title}</h3>
    </div>
    
    {/* Content Section */}
    <div className="p-8 flex-1 flex flex-col relative bg-white">
      <motion.ul 
        className="space-y-5 flex-1"
        variants={listContainerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-50px" }}
      >
        {features.map((feature: string, idx: number) => (
          <motion.li 
            key={idx} 
            variants={listItemVariants as any}
            className="flex items-start gap-4 group/item"
          >
            <motion.div
              whileHover={{ scale: 1.2, rotate: 10 }}
              transition={{ type: 'spring', stiffness: 400 }}
              className="mt-1"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-[#cec43a] opacity-20 blur-sm rounded-full scale-150 group-hover/item:opacity-40 transition-opacity" />
                <CheckCircle2 size={24} className="text-[#cec43a] relative z-10 drop-shadow-sm" />
              </div>
            </motion.div>
            <span className="text-gray-700 font-medium leading-relaxed group-hover/item:text-black transition-colors">{feature}</span>
          </motion.li>
        ))}
      </motion.ul>
      
      <div className="mt-10 pt-6 border-t border-gray-100 flex items-center justify-between">
        <motion.button 
          className="text-sm font-bold text-[#1c3068] group-hover:text-[#c53336] transition-colors flex items-center gap-2 overflow-hidden"
          whileHover="hover"
        >
          <span className="relative z-10">Explore features</span>
          <motion.span
            variants={{
              hover: { x: 5 }
            }}
            transition={{ type: 'spring', stiffness: 400, damping: 10 }}
            className="relative z-10"
          >
            →
          </motion.span>
        </motion.button>
        
        {/* Subtle decorative elements */}
        <div className="flex gap-1">
          {[1,2,3].map(i => (
            <motion.div 
              key={i}
              className={`w-1.5 h-1.5 rounded-full ${colorClass} opacity-20`}
              animate={{ opacity: [0.2, 0.8, 0.2], scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
        </div>
      </div>
    </div>
  </motion.div>
);

export const WhoIsItFor = () => {
  return (
    <section className="py-32 bg-[#fafafc] overflow-hidden relative">
      
      {/* Realistic Animated Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Abstract shapes floating gently */}
        <motion.div 
          className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] rounded-[100%] border-[2px] border-[#1c3068]/5"
          animate={{ rotate: 360, scale: [1, 1.1, 1] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        />
        <motion.div 
          className="absolute top-[60%] -right-[5%] w-[40%] h-[60%] rounded-[100%] border-[1px] border-[#c53336]/10"
          animate={{ rotate: -360, x: [0, -50, 0], y: [0, 30, 0] }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Glowing Orbs */}
        <motion.div 
          className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-gradient-to-r from-[#cec43a]/10 to-[#1c3068]/5 rounded-full blur-[80px]"
          animate={{ x: [0, 100, 0], y: [0, -50, 0], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-gradient-to-r from-[#c53336]/10 to-[#cec43a]/5 rounded-full blur-[100px]"
          animate={{ x: [0, -80, 0], y: [0, 60, 0], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
      </div>

      {/* Noise Texture Overlay for Realism */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none noise-texture mix-blend-overlay z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-block mb-4"
          >
            <span className="px-4 py-2 rounded-full bg-white shadow-sm border border-gray-100 text-[#c53336] font-bold tracking-widest text-xs uppercase flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#c53336] animate-pulse" />
              Ecosystem Benefits
            </span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.8, 0.25, 1] }}
            className="text-5xl md:text-6xl font-black text-[#1c3068] tracking-tight"
          >
            Who is it for?
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="text-gray-600 mt-6 max-w-2xl mx-auto text-xl leading-relaxed"
          >
            The I-HADIR system is meticulously designed to provide immediate, tangible value to every primary stakeholder in the education ecosystem.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 xl:gap-12 relative">
          
          <UserCard
            title="For Teachers"
            icon={BookOpen}
            colorClass="bg-[#1c3068]"
            shadowColor="rgba(28, 48, 104, 0.3)"
            features={[
              "Instant, effortless classroom management with automated rolls",
              "One-click reports generation saving invaluable teaching hours",
              "Drastic reduction in paperwork and manual data entry errors",
              "At-a-glance overview of class attendance trends and analytics"
            ]}
            delay={0.1}
          />

          <UserCard
            title="For Parents"
            icon={ShieldCheck}
            colorClass="bg-[#c53336]"
            shadowColor="rgba(197, 51, 54, 0.3)"
            features={[
              "Immediate peace of mind with real-time push notifications",
              "Automated alerts strictly upon student arrival and departure",
              "Secure, 24/7 access to view historical attendance records",
              "Direct, transparent communication channel with the school"
            ]}
            delay={0.3}
          />

          <UserCard
            title="Administrators"
            icon={BarChart3}
            colorClass="bg-[#cec43a]"
            shadowColor="rgba(206, 196, 58, 0.3)"
            features={[
              "Comprehensive, live data analytics on school-wide trends",
              "Granular punctuality and absenteeism diagnostic reports",
              "A single, centralized master dashboard for all students and staff",
              "Bank-level secure data management and bulk export capabilities"
            ]}
            delay={0.5}
          />
          
        </div>
      </div>
    </section>
  );
};
