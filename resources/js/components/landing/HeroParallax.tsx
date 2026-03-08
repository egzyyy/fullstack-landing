import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { MagneticButton } from './MagneticButton';
import { QrCode, MapPin, BarChart3, Bell } from 'lucide-react';

import classroomBg from '../../assets/ihadir/classroom_bg.png';
import studentTeacher from '../../assets/ihadir/student_teacher.png';


export const HeroParallax = () => {
  const containerRef = React.useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const classroomScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#f0f4f8] to-white"
    >
      {/* ===== CLASSROOM BACKGROUND LAYER ===== */}
      <motion.div
        className="absolute inset-0 z-0"
        initial={{ opacity: 0, scale: 1.15 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        style={{ scale: classroomScale }}
      >
        <img
          src={classroomBg}
          alt="Classroom"
          className="w-full h-full object-cover"
        />
        {/* Gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-white/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-white/60" />
      </motion.div>

      {/* ===== CONTENT LAYER ===== */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 min-h-screen flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
          
          {/* LEFT SIDE: Text + Features */}
          <div className="relative z-20">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mb-6"
            >
              <span className="inline-flex items-center gap-2 bg-[#1c3068]/10 border border-[#1c3068]/15 rounded-full px-4 py-1.5 text-sm font-semibold text-[#1c3068]">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Trusted by 500+ Schools
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-black text-[#0f172a] leading-[1.1] mb-6"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.0 }}
            >
              I-HADIR:
              <br />
              <span className="text-[#1c3068]">Smart Attendance</span>
              <br />
              <span className="bg-gradient-to-r from-[#c53336] to-[#e85d5d] bg-clip-text text-transparent">
                Management System
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              className="text-base md:text-lg text-gray-600 leading-relaxed mb-8 max-w-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.2 }}
            >
              QR-based tracking with Geofenced Verification for Malaysian schools.
              Real-time analytics, instant alerts, and secure data for admins,
              teachers, parents, and students.
            </motion.p>
          </div>

          {/* RIGHT SIDE: Student + Teacher combined */}
          <div className="relative h-[550px] md:h-[700px] hidden lg:block">
            {/* Student & Teacher - slides up from BOTTOM */}
            <motion.div
              className="absolute inset-0 flex items-center justify-end z-10"
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.img
                src={studentTeacher}
                alt="Student scanning QR code with teacher"
                className="w-full max-w-none h-auto drop-shadow-2xl object-contain scale-[1.5] origin-bottom-right translate-x-40"
                style={{ maskImage: 'linear-gradient(to bottom, black 75%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to bottom, black 75%, transparent 100%)' }}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              />
            </motion.div>

            {/* Floating pill badge — QR Code Scanning (top-left) */}
            <motion.div
              className="absolute top-[5%] left-[-8%] z-30"
              initial={{ opacity: 0, scale: 0.6, x: -40 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 1.2, type: 'spring', stiffness: 150 }}
            >
              <motion.div
                className="bg-white/95 backdrop-blur-md rounded-2xl px-4 py-3.5 shadow-[0_15px_40px_-5px_rgba(0,0,0,0.15)] flex items-center gap-3.5 border border-white"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="w-11 h-11 rounded-[14px] bg-gradient-to-br from-[#2a458f] to-[#1c3068] flex items-center justify-center shrink-0 shadow-[inset_0_2px_4px_rgba(255,255,255,0.2),_0_4px_10px_rgba(28,48,104,0.4)]">
                  <QrCode size={20} className="text-white drop-shadow-md" />
                </div>
                <div>
                  <p className="text-[15px] font-bold text-gray-900 leading-tight">QR Code Scanning</p>
                  <p className="text-xs text-gray-500 mt-0.5">Instant check-in</p>
                </div>
              </motion.div>
            </motion.div>

            {/* Floating pill badge — Geofenced Verification (top-right) */}
            <motion.div
              className="absolute top-[2%] right-[-5%] z-30"
              initial={{ opacity: 0, scale: 0.6, x: 40 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 1.5, type: 'spring', stiffness: 150 }}
            >
              <motion.div
                className="bg-white/95 backdrop-blur-md rounded-2xl px-4 py-3.5 shadow-[0_15px_40px_-5px_rgba(0,0,0,0.15)] flex items-center gap-3.5 border border-white"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              >
                <div className="w-11 h-11 rounded-[14px] bg-gradient-to-br from-[#e85d5d] to-[#c53336] flex items-center justify-center shrink-0 shadow-[inset_0_2px_4px_rgba(255,255,255,0.3),_0_4px_10px_rgba(197,51,54,0.4)]">
                  <MapPin size={20} className="text-white drop-shadow-md" />
                </div>
                <div>
                  <p className="text-[15px] font-bold text-gray-900 leading-tight">Geofenced Verification</p>
                  <p className="text-xs text-gray-500 mt-0.5">Location verified</p>
                </div>
              </motion.div>
            </motion.div>

            {/* Floating pill badge — Real-time Analytics (middle-left) */}
            <motion.div
              className="absolute top-[45%] left-[-12%] z-30"
              initial={{ opacity: 0, scale: 0.6, x: -40 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 1.8, type: 'spring', stiffness: 150 }}
            >
              <motion.div
                className="bg-white/95 backdrop-blur-md rounded-2xl px-4 py-3.5 shadow-[0_15px_40px_-5px_rgba(0,0,0,0.15)] flex items-center gap-3.5 border border-white"
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              >
                <div className="w-11 h-11 rounded-[14px] bg-gradient-to-br from-[#38bdf8] to-[#0284c7] flex items-center justify-center shrink-0 shadow-[inset_0_2px_4px_rgba(255,255,255,0.3),_0_4px_10px_rgba(2,132,199,0.4)]">
                  <BarChart3 size={20} className="text-white drop-shadow-md" />
                </div>
                <div>
                  <p className="text-[15px] font-bold text-gray-900 leading-tight">Real-time Analytics</p>
                  <p className="text-xs text-gray-500 mt-0.5">Live dashboard</p>
                </div>
              </motion.div>
            </motion.div>

            {/* Floating pill badge — Instant Alerts (bottom-right) */}
            <motion.div
              className="absolute bottom-[30%] right-[-8%] z-30"
              initial={{ opacity: 0, scale: 0.6, x: 40 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 2.0, type: 'spring', stiffness: 150 }}
            >
              <motion.div
                className="bg-white/95 backdrop-blur-md rounded-2xl px-4 py-3.5 shadow-[0_15px_40px_-5px_rgba(0,0,0,0.15)] flex items-center gap-3.5 border border-white"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
              >
                <div className="w-11 h-11 rounded-[14px] bg-gradient-to-br from-[#facc15] to-[#ca8a04] flex items-center justify-center shrink-0 shadow-[inset_0_2px_4px_rgba(255,255,255,0.3),_0_4px_10px_rgba(202,138,4,0.4)]">
                  <Bell size={20} className="text-white drop-shadow-md" />
                </div>
                <div>
                  <p className="text-[15px] font-bold text-gray-900 leading-tight">Instant Alerts</p>
                  <p className="text-xs text-gray-500 mt-0.5">Auto notifications</p>
                </div>
              </motion.div>
            </motion.div>

            {/* Decorative glow behind the people */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-[60%] bg-[#1c3068]/5 rounded-full blur-[60px] -z-10" />
          </div>
        </div>
      </div>

      {/* Bottom wave separator */}
      <div className="absolute bottom-0 left-0 w-full">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V121H1380C1320 121 1200 121 1080 121C960 121 840 121 720 121C600 121 480 121 360 121C240 121 120 121 60 121H0V120Z" fill="white"/>
        </svg>
      </div>
    </section>
  );
};
