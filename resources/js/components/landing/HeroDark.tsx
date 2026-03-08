import React, { useRef, useState, useCallback } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { MagneticButton } from './MagneticButton';
import { QrCode, Shield, BarChart3, Bell, Smartphone, Users } from 'lucide-react';
import qrCardImage from '../../assets/ihadir/glassmorphic_qr.png';

const features = [
  { icon: QrCode, label: 'QR Scan', color: '#00d4ff' },
  { icon: Shield, label: 'Secure', color: '#7c3aed' },
  { icon: BarChart3, label: 'Analytics', color: '#10b981' },
  { icon: Bell, label: 'Alerts', color: '#f59e0b' },
  { icon: Smartphone, label: 'Mobile', color: '#ec4899' },
  { icon: Users, label: 'Multi-role', color: '#6366f1' },
];

export const HeroDark = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Parallax transforms
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const cardRotateX = useTransform(scrollYProgress, [0, 1], [0, 15]);
  const gridY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  // Mouse-follow 3D tilt for the card
  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setMousePos({ x, y });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setMousePos({ x: 0, y: 0 });
  }, []);

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen bg-[#020206] overflow-hidden flex flex-col items-center justify-center px-4"
    >
      {/* Animated background glow blobs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full blur-[120px] opacity-20"
        style={{ background: 'radial-gradient(circle, #00d4ff, transparent)' }}
        animate={{ x: [0, 50, 0], y: [0, -30, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full blur-[100px] opacity-15"
        style={{ background: 'radial-gradient(circle, #7c3aed, transparent)' }}
        animate={{ x: [0, -40, 0], y: [0, 40, 0], scale: [1, 1.3, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[150px] opacity-10"
        style={{ background: 'radial-gradient(circle, #c53336, transparent)' }}
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Noise overlay */}
      <div className="absolute inset-0 noise-texture opacity-40 pointer-events-none" />

      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Floating glassmorphic 3D QR card */}
      <motion.div
        style={{ y: cardY, rotateX: cardRotateX }}
        className="relative z-10 mb-8"
      >
        <motion.div
          className="relative"
          style={{
            perspective: '1000px',
          }}
          animate={{
            rotateX: mousePos.y * -8,
            rotateY: mousePos.x * 8,
          }}
          transition={{ type: 'spring', stiffness: 100, damping: 20 }}
        >
          {/* Glow ring behind the card */}
          <motion.div
            className="absolute inset-0 rounded-3xl blur-2xl opacity-60 -z-10"
            style={{
              background: 'linear-gradient(135deg, #00d4ff, #7c3aed, #c53336)',
              transform: 'scale(1.1)',
            }}
            animate={{ opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          />

          <motion.img
            src={qrCardImage}
            alt="I-HADIR Glassmorphic QR Card"
            className="w-[280px] md:w-[350px] h-auto rounded-3xl drop-shadow-2xl"
            initial={{ opacity: 0, scale: 0.8, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          />

          {/* Floating particles around the card */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1.5 h-1.5 rounded-full bg-cyan-400"
              style={{
                top: `${15 + Math.random() * 70}%`,
                left: `${10 + Math.random() * 80}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                repeat: Infinity,
                delay: i * 0.5,
                ease: 'easeInOut',
              }}
            />
          ))}
        </motion.div>
      </motion.div>

      {/* Hero text */}
      <motion.div
        style={{ y: textY }}
        className="relative z-10 text-center max-w-4xl mx-auto"
      >
        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight text-white mb-6"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          Smart Attendance
          <br />
          <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
            Reimagined.
          </span>
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          The most advanced QR-based attendance tracking system for schools.
          Real-time monitoring, instant alerts, and comprehensive analytics.
        </motion.p>

        <motion.div
          className="flex flex-wrap justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
        >
          <MagneticButton strength={0.25}>
            <button className="bg-white text-black px-8 py-4 rounded-full font-bold text-lg transition-all hover:shadow-[0_0_40px_rgba(255,255,255,0.2)] hover:scale-105">
              Get Started
            </button>
          </MagneticButton>
          <MagneticButton strength={0.25}>
            <button className="border border-white/20 text-white/80 px-8 py-4 rounded-full font-bold text-lg transition-all hover:bg-white/10 hover:border-white/40 backdrop-blur-sm">
              Watch Demo
            </button>
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* 3D Perspective Feature Grid */}
      <motion.div
        style={{ y: gridY }}
        className="relative z-10 mt-20 w-full max-w-5xl mx-auto"
      >
        <motion.div
          className="grid grid-cols-3 md:grid-cols-6 gap-4"
          style={{ perspective: '800px' }}
          initial={{ opacity: 0, rotateX: 25 }}
          animate={{ opacity: 1, rotateX: 8 }}
          transition={{ duration: 1.2, delay: 1.2 }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="relative group cursor-pointer"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.4 + index * 0.1 }}
              whileHover={{ y: -8, scale: 1.05 }}
            >
              <div className="bg-white/[0.04] backdrop-blur-sm border border-white/[0.08] rounded-2xl p-5 text-center transition-all duration-300 group-hover:bg-white/[0.08] group-hover:border-white/[0.15]">
                {/* Glow dot */}
                <div
                  className="w-2 h-2 rounded-full mx-auto mb-3 opacity-60 group-hover:opacity-100 transition-opacity"
                  style={{ backgroundColor: feature.color, boxShadow: `0 0 12px ${feature.color}` }}
                />
                <feature.icon size={28} className="mx-auto mb-2 text-white/70 group-hover:text-white transition-colors" />
                <span className="text-xs font-medium text-white/40 group-hover:text-white/70 transition-colors tracking-wider uppercase">
                  {feature.label}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <span className="text-white/30 text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          className="w-5 h-8 border border-white/20 rounded-full flex justify-center"
          animate={{ opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <motion.div
            className="w-1 h-2 bg-white/50 rounded-full mt-1.5"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
};
