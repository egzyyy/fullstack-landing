import React from 'react';
import { motion } from 'motion/react';
import { MagneticButton } from './MagneticButton';
import { CheckCircle, Users, MapPin, BarChart3, Clock, Shield } from 'lucide-react';
import heroLaptop from '../../assets/ihadir/hero_laptop.png';

// Floating glassmorphic cards data
const floatingCards = [
  {
    id: 1,
    position: 'top-[8%] left-[2%]',
    delay: 0.4,
    content: (
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
          <CheckCircle size={20} className="text-emerald-500" />
        </div>
        <div>
          <p className="text-[11px] text-gray-400 font-medium">Clock-in Status</p>
          <p className="text-sm font-bold text-gray-800">Verified ✓</p>
        </div>
      </div>
    ),
  },
  {
    id: 2,
    position: 'top-[15%] right-[0%]',
    delay: 0.7,
    content: (
      <div className="text-center">
        <p className="text-[11px] text-gray-400 font-medium mb-1">Attendance Today</p>
        <p className="text-3xl font-black text-[#1c3068]">98<span className="text-lg">%</span></p>
        <div className="w-full bg-gray-100 rounded-full h-1.5 mt-2">
          <div className="bg-[#1c3068] h-1.5 rounded-full" style={{ width: '98%' }} />
        </div>
      </div>
    ),
  },
  {
    id: 3,
    position: 'bottom-[25%] left-[-2%]',
    delay: 1.0,
    content: (
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
          <MapPin size={20} className="text-blue-500" />
        </div>
        <div>
          <p className="text-[11px] text-gray-400 font-medium">Location</p>
          <p className="text-sm font-bold text-gray-800">Geofenced ✓</p>
        </div>
      </div>
    ),
  },
  {
    id: 4,
    position: 'bottom-[15%] right-[-3%]',
    delay: 1.3,
    content: (
      <div>
        <div className="flex items-center gap-2 mb-2">
          <Users size={14} className="text-[#c53336]" />
          <p className="text-[11px] text-gray-400 font-medium">Active Users</p>
        </div>
        <div className="flex items-baseline gap-1">
          <p className="text-2xl font-black text-gray-800">1,247</p>
          <span className="text-[10px] text-emerald-500 font-bold">+12%</span>
        </div>
      </div>
    ),
  },
];

export const HeroClean = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-b from-[#f8f9fc] via-white to-[#f0f2f8] overflow-hidden">
      {/* Subtle background accents */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#1c3068]/[0.03] rounded-full blur-[100px]" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#c53336]/[0.03] rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        {/* Top badge */}
        <motion.div
          className="flex justify-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="inline-flex items-center gap-2 bg-[#1c3068]/5 border border-[#1c3068]/10 rounded-full px-5 py-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-sm font-semibold text-[#1c3068]">Trusted by 500+ Schools Nationwide</span>
          </div>
        </motion.div>

        {/* Hero headline */}
        <motion.div
          className="text-center max-w-4xl mx-auto mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-[#0f172a] leading-[1.1]">
            Smart Attendance.
            <br />
            <span className="text-[#1c3068]">Smarter</span>{' '}
            <span className="bg-gradient-to-r from-[#c53336] to-[#e85d5d] bg-clip-text text-transparent">
              Control.
            </span>
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          className="text-center text-lg md:text-xl text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          The most advanced QR-based attendance tracking system for schools.
          Real-time monitoring, geofenced verification, and seamless reporting.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <MagneticButton strength={0.2}>
            <button className="bg-[#1c3068] text-white px-8 py-4 rounded-full font-bold text-base transition-all hover:bg-[#263f7a] hover:shadow-[0_8px_30px_rgba(28,48,104,0.3)] hover:scale-105">
              Get Started Free
            </button>
          </MagneticButton>
          <MagneticButton strength={0.2}>
            <button className="bg-white text-[#1c3068] border-2 border-gray-200 px-8 py-4 rounded-full font-bold text-base transition-all hover:border-[#1c3068]/30 hover:shadow-lg hover:scale-105">
              Watch Demo
            </button>
          </MagneticButton>
        </motion.div>

        {/* Laptop hero with floating cards */}
        <div className="relative max-w-4xl mx-auto">
          {/* Floating glassmorphic cards */}
          {floatingCards.map((card) => (
            <motion.div
              key={card.id}
              className={`absolute z-20 ${card.position}`}
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, delay: card.delay, type: 'spring', stiffness: 100 }}
            >
              <motion.div
                className="bg-white/80 backdrop-blur-xl border border-white/60 rounded-2xl px-4 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.08)] min-w-[160px]"
                animate={{ y: [0, -6, 0] }}
                transition={{
                  duration: 3 + card.id * 0.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: card.id * 0.3,
                }}
                whileHover={{ scale: 1.05, y: -10 }}
              >
                {card.content}
              </motion.div>
            </motion.div>
          ))}

          {/* Main laptop image */}
          <motion.div
            className="relative z-10"
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {/* Soft glow behind laptop */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#1c3068]/10 to-transparent rounded-3xl blur-3xl scale-110 -z-10" />

            <img
              src={heroLaptop}
              alt="I-HADIR Dashboard on Laptop"
              className="w-full h-auto rounded-2xl"
            />
          </motion.div>

          {/* Decorative dots pattern */}
          <div className="absolute -bottom-4 -right-8 w-24 h-24 opacity-20">
            <div className="grid grid-cols-4 gap-2">
              {[...Array(16)].map((_, i) => (
                <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#1c3068]" />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom trust bar */}
        <motion.div
          className="mt-16 flex flex-wrap justify-center items-center gap-8 md:gap-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.5 }}
        >
          {[
            { icon: Shield, text: 'Bank-level Security' },
            { icon: Clock, text: 'Real-time Tracking' },
            { icon: BarChart3, text: 'Smart Analytics' },
            { icon: MapPin, text: 'Geofenced Zones' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2 text-gray-400">
              <item.icon size={16} />
              <span className="text-sm font-medium">{item.text}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
