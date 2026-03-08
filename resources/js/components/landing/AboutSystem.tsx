import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Scan, MonitorSmartphone, Send } from 'lucide-react';

const features = [
  {
    id: 0,
    title: "Instant QR Scanning",
    description: "Lightning-fast attendance capture using high-resolution QR scanning technology. Eliminates bottlenecks at entry points.",
    image: "https://images.unsplash.com/photo-1596558450268-9c27524ba856?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxRUiUyMGNvZGUlMjBwaG9uZXxlbnwxfHx8fDE3NzAwMjg1OTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    icon: Scan,
    color: "bg-[#1c3068]"
  },
  {
    id: 1,
    title: "Real-Time Tracking",
    description: "Monitor movement and attendance instantly through our dedicated mobile applications for both parents and administrators.",
    image: "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjB0cmFja2luZ3xlbnwxfHx8fDE3NzAwMjg2MjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    icon: MonitorSmartphone,
    color: "bg-[#c53336]"
  },
  {
    id: 2,
    title: "Cloud Infrastructure",
    description: "Secured enterprise-grade database architecture ensuring 99.9% uptime and impenetrable data protection for student records.",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXJ2ZXIlMjBkYXRhYmFzZXxlbnwxfHx8fDE3NzAwMjg2NDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    icon: Send,
    color: "bg-[#cec43a]"
  }
];

const CoverflowCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-rotate every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % features.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const getSlideStyles = (index: number) => {
    // Determine relative position
    // If we have 3 items, the possible relative positions are 0 (center), -1 (left), 1 (right)
    let offset = index - currentIndex;
    if (offset < -1) offset += features.length;
    if (offset > 1) offset -= features.length;

    const isCenter = offset === 0;
    
    return {
      x: offset * 350,
      z: isCenter ? 0 : -200,
      scale: isCenter ? 1 : 0.75,
      rotateY: offset * -25,
      opacity: isCenter ? 1 : 0.6,
      filter: isCenter ? "blur(0px) brightness(1)" : "blur(4px) brightness(0.5)",
      zIndex: isCenter ? 10 : 0
    };
  };

  return (
    <div className="relative w-full h-[500px] flex items-center justify-center [perspective:1200px] overflow-hidden">
      {features.map((feature, index) => {
        const styles = getSlideStyles(index);
        const Icon = feature.icon;

        return (
          <motion.div
            key={feature.id}
            initial={false}
            animate={{
              x: styles.x,
              z: styles.z,
              scale: styles.scale,
              rotateY: styles.rotateY,
              opacity: styles.opacity,
              filter: styles.filter
            }}
            transition={{
              duration: 0.8,
              ease: [0.32, 0.72, 0, 1] // Custom snappy spring-like easing
            }}
            style={{ zIndex: styles.zIndex }}
            className="absolute top-0 w-[400px] sm:w-[500px] h-full rounded-3xl overflow-hidden shadow-2xl bg-black cursor-pointer"
            onClick={() => setCurrentIndex(index)}
          >
            <img 
              src={feature.image} 
              alt={feature.title} 
              className="absolute inset-0 w-full h-full object-cover"
            />
            
            {/* Gradient Overlay for Text Visibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />

            {/* Content pinned to bottom */}
            <motion.div 
              className="absolute bottom-0 left-0 w-full p-8"
              animate={{ y: styles.zIndex === 10 ? 0 : 20, opacity: styles.zIndex === 10 ? 1 : 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className={`p-3 rounded-full ${feature.color} text-white shadow-lg`}>
                  <Icon size={24} />
                </div>
                <h3 className="text-2xl font-bold text-white">{feature.title}</h3>
              </div>
              <p className="text-gray-300 leading-relaxed text-sm">
                {feature.description}
              </p>
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
};

export const AboutSystem = () => {
  return (
    <section className="py-24 bg-[#0a0f1d] relative overflow-hidden noise-texture">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.03]"></div>
      
      {/* Floating gradient orbs */}
      <motion.div 
        className="absolute top-20 right-10 w-[500px] h-[500px] rounded-full bg-[#1c3068]/20 blur-[120px]"
        animate={{ x: [0, 50, 0], y: [0, -30, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div 
        className="absolute bottom-20 left-10 w-[600px] h-[600px] rounded-full bg-[#c53336]/15 blur-[120px]"
        animate={{ x: [0, -40, 0], y: [0, 50, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Text Area - Enters from Left/Right */}
        <div className="flex flex-col lg:flex-row justify-between items-end mb-20 gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, type: "spring", bounce: 0.2 }}
            className="max-w-2xl"
          >
            <span className="text-[#c53336] font-bold tracking-widest text-sm uppercase inline-flex items-center gap-2 mb-4">
              <span className="w-8 h-[2px] bg-[#c53336]"></span>
              Smart Attendance
            </span>
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight">
              Experience the Future of <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c53336] to-[#ff6b6b]">i-HADIR</span>
            </h2>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, type: "spring", bounce: 0.2, delay: 0.2 }}
            className="max-w-lg lg:pb-3"
          >
            <p className="text-gray-400 text-lg leading-relaxed border-l-2 border-[#1c3068] pl-6">
              i-HADIR transforms the traditional daily routine into a seamless, contactless experience using high-speed QR technology, providing clarity and peace of mind for everyone.
            </p>
          </motion.div>
        </div>

        {/* 3D Carousel Area - Enters from Bottom */}
        <motion.div
           initial={{ opacity: 0, y: 150, scale: 0.9 }}
           whileInView={{ opacity: 1, y: 0, scale: 1 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 1.2, type: "spring", bounce: 0.15 }}
           className="w-full mt-10"
        >
          <CoverflowCarousel />
        </motion.div>

      </div>
    </section>
  );
};
