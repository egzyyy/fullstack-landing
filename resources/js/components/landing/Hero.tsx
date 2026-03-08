import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform, useInView } from 'motion/react';
import { ArrowRight, Calendar, Clock, MapPin, Users, Award, ChevronLeft, ChevronRight, Trophy, FlaskConical } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

const RollingNumber = ({ value }: { value: number }) => {
  const nodeRef = React.useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { stiffness: 50, damping: 15 });
  
  useEffect(() => {
    motionValue.set(value);
  }, [value, motionValue]);
  
  useEffect(() => {
    return springValue.on("change", (latest) => {
      if (nodeRef.current) {
        nodeRef.current.textContent = Math.round(latest).toString();
      }
    });
  }, [springValue]);
  
  return <span ref={nodeRef}>0</span>;
};

const events = [
  {
    id: 1,
    title: "Hari Anugerah Kecemerlangan 2026",
    highlightText: "Kecemerlangan",
    description: "Celebrating the academic and co-curricular achievements of our outstanding students. Join us in honoring their dedication and hard work throughout the year.",
    date: "29 October 2026",
    time: "08:00 AM - 01:00 PM",
    venue: "Dewan Besar, I-HADIR SK PULAU SERAI",
    image: "https://images.unsplash.com/photo-1762158007643-666f303d91d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBhd2FyZCUyMGNlcmVtb255JTIwYXVkaXRvcml1bSUyMHN0dWRlbnRzJTIwb24lMjBzdGFnZXxlbnwxfHx8fDE3Njk2MTUxMzF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    stats: { label: "Expected", count: 500, suffix: "+ Guests", icon: Users },
    secondaryStats: { label: "Awards given", count: 120, suffix: " Medals", icon: Award },
    tags: ["🏆 Excellence", "🎓 Achievement"]
  },
  {
    id: 2,
    title: "Annual Sports Day Championship",
    highlightText: "Championship",
    description: "Witness the spirit of sportsmanship and athleticism as our houses compete for glory. A day filled with energy, excitement, and teamwork.",
    date: "15 November 2026",
    time: "07:30 AM - 04:00 PM",
    venue: "School Sports Complex",
    image: "https://images.unsplash.com/photo-1623208525215-a573aacb1560?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBzcG9ydHMlMjBkYXklMjBydW5uaW5nJTIwdHJhY2slMjBzdHVkZW50c3xlbnwxfHx8fDE3NzAwMjUwNzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    stats: { label: "Participants", count: 800, suffix: "+ Students", icon: Trophy },
    secondaryStats: { label: "House Points", count: 2500, suffix: " Pts", icon: Award },
    tags: ["🏃‍♂️ Athletics", "🏅 Competition"]
  },
  {
    id: 3,
    title: "Science Fair & Innovation Expo",
    highlightText: "Innovation",
    description: "Explore the incredible projects and inventions by our young scientists. Discover the future of technology and sustainable solutions.",
    date: "05 December 2026",
    time: "09:00 AM - 03:00 PM",
    venue: "School Main Hall",
    image: "https://images.unsplash.com/photo-1660351174962-e2a1fbb9af09?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBzY2llbmNlJTIwZmFpciUyMHByb2plY3QlMjBzdHVkZW50c3xlbnwxfHx8fDE3NzAwMjUwNzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    stats: { label: "Projects", count: 120, suffix: "+ Exhibits", icon: FlaskConical },
    secondaryStats: { label: "Judges Panel", count: 15, suffix: " Experts", icon: Users },
    tags: ["🔬 STEM", "💡 Innovation"]
  }
];

export const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);
  
  const bgX1 = useTransform(mouseXSpring, [-0.5, 0.5], ["-10%", "20%"]);
  const bgY1 = useTransform(mouseYSpring, [-0.5, 0.5], ["-10%", "20%"]);
  const bgX2 = useTransform(mouseXSpring, [-0.5, 0.5], ["10%", "-20%"]);
  const bgY2 = useTransform(mouseYSpring, [-0.5, 0.5], ["10%", "-20%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement, MouseEvent>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      transition: {
        x: { type: "spring" as any, stiffness: 300, damping: 30 },
        opacity: { duration: 0.2 },
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      transition: { duration: 0.2 }
    })
  };

  const childVariants = {
    enter: { opacity: 0, y: 30, scale: 0.95 },
    center: { opacity: 1, y: 0, scale: 1, transition: { type: "spring" as any, stiffness: 300, damping: 24 } },
    exit: { opacity: 0, y: -20, scale: 0.95 }
  };

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity;
  };

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setCurrentIndex((prevIndex) => {
      let nextIndex = prevIndex + newDirection;
      if (nextIndex < 0) nextIndex = events.length - 1;
      if (nextIndex >= events.length) nextIndex = 0;
      return nextIndex;
    });
  };

  // Scroll Animations
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const currentEvent = events[currentIndex];
  if (!currentEvent) return null;

  const StatsIcon = currentEvent.stats.icon;
  const SecondaryStatsIcon = currentEvent.secondaryStats.icon;

  return (
    <section 
      ref={sectionRef}
      className="relative bg-[#fcfafa] py-20 lg:py-32 overflow-hidden min-h-[900px] flex items-center noise-texture w-full"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Background decoration */}
      <motion.div style={{ x: bgX1, y: bgY1 }} className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] bg-[#1c3068] rounded-full blur-[100px] opacity-[0.08] pointer-events-none" />
      <motion.div style={{ x: bgX2, y: bgY2 }} className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[500px] h-[500px] bg-[#c53336] rounded-full blur-[100px] opacity-[0.08] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        {/* Navigation Buttons */}
        <div className="absolute top-1/2 -translate-y-1/2 left-4 z-20 hidden lg:block">
          <MagneticButton strength={0.4}>
            <button 
              onClick={() => paginate(-1)}
              className="bg-white/80 backdrop-blur-sm p-3 rounded-full shadow-lg text-[#1c3068] hover:bg-white hover:scale-110 transition-all"
            >
              <ChevronLeft size={24} />
            </button>
          </MagneticButton>
        </div>
        <div className="absolute top-1/2 -translate-y-1/2 right-4 z-20 hidden lg:block">
          <MagneticButton strength={0.4}>
            <button 
              onClick={() => paginate(1)}
              className="bg-white/80 backdrop-blur-sm p-3 rounded-full shadow-lg text-[#1c3068] hover:bg-white hover:scale-110 transition-all"
            >
              <ChevronRight size={24} />
            </button>
          </MagneticButton>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
          {/* Left Column - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <AnimatePresence initial={false} custom={direction} mode='wait'>
              <motion.div 
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="px-4 lg:px-0"
              >
              <motion.div variants={childVariants} className="inline-block bg-[#c53336]/10 text-[#c53336] px-4 py-1.5 rounded-full text-sm font-semibold mb-6 flex items-center gap-2 w-fit">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#c53336]"></span>
                </span>
                Current School Event
              </motion.div>
              
              <motion.h1 variants={childVariants} className="text-4xl lg:text-5xl font-extrabold text-[#1c3068] leading-tight mb-6 min-h-[120px]">
                {currentEvent.title.split(currentEvent.highlightText)[0]}
                <span className="text-[#cec43a]">{currentEvent.highlightText}</span>
                {currentEvent.title.split(currentEvent.highlightText)[1]}
              </motion.h1>
              
              <motion.p variants={childVariants} className="text-lg text-gray-600 mb-8 max-w-lg leading-relaxed min-h-[84px]">
                {currentEvent.description}
              </motion.p>
              
              <div className="space-y-4 mb-10">
                <motion.div variants={childVariants} className="flex items-center gap-4 text-gray-700 bg-white p-4 rounded-xl shadow-sm border border-gray-100 max-w-md">
                  <div className="p-3 bg-blue-50 text-[#1c3068] rounded-lg">
                    <Calendar size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-500 tracking-wider uppercase mb-1">Date</h4>
                    <p className="font-bold text-[#1c3068] text-lg">{currentEvent.date}</p>
                  </div>
                </motion.div>
                
                <motion.div variants={childVariants} className="flex items-center gap-4 text-gray-700 bg-white p-4 rounded-xl shadow-sm border border-gray-100 max-w-md">
                  <div className="p-3 bg-blue-50 text-[#1c3068] rounded-lg">
                    <Clock size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-500 tracking-wider uppercase mb-1">Time</h4>
                    <p className="font-bold text-[#1c3068] text-lg">{currentEvent.time}</p>
                  </div>
                </motion.div>

                <motion.div variants={childVariants} className="flex items-center gap-4 text-gray-700 bg-white p-4 rounded-xl shadow-sm border border-gray-100 max-w-md">
                  <div className="p-3 bg-blue-50 text-[#1c3068] rounded-lg">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-500 tracking-wider uppercase mb-1">Venue</h4>
                    <p className="font-bold text-[#1c3068] text-lg">{currentEvent.venue}</p>
                  </div>
                </motion.div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <motion.div variants={childVariants} className="flex-1 bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                  <div className="p-3.5 bg-blue-50 text-[#1c3068] shadow-sm rounded-xl"><StatsIcon size={24} /></div>
                  <div>
                    <h4 className="text-2xl font-black text-gray-900 tracking-tight">
                      <RollingNumber value={currentEvent.stats.count} />{currentEvent.stats.suffix}
                    </h4>
                    <p className="text-sm font-semibold text-gray-500">{currentEvent.stats.label}</p>
                  </div>
                </motion.div>
                
                <motion.div variants={childVariants} className="flex-1 bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                  <div className="p-3.5 bg-red-50 text-[#c53336] shadow-sm rounded-xl"><SecondaryStatsIcon size={24} /></div>
                  <div>
                    <h4 className="text-2xl font-black text-gray-900 tracking-tight">
                      <RollingNumber value={currentEvent.secondaryStats.count} />{currentEvent.secondaryStats.suffix}
                    </h4>
                    <p className="text-sm font-semibold text-gray-500">{currentEvent.secondaryStats.label}</p>
                  </div>
                </motion.div>
              </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Right Column - Image/Visuals */}
          <motion.div
            initial={{ opacity: 0, scale: 1.6, x: "-80%" }}
            animate={isInView ? { opacity: 1, scale: 1, x: 0 } : { opacity: 0, scale: 1.6, x: "-80%" }}
            transition={{ duration: 2.8, type: "spring", bounce: 0.15, delay: 0.1 }}
            className="flex justify-center lg:justify-end"
          >
            <AnimatePresence initial={false} custom={direction} mode='wait'>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-full relative flex justify-center lg:justify-end px-4 lg:px-0 mt-10 lg:mt-0"
              >
              <motion.div 
                className="relative rounded-full bg-[#1c3068]/5 p-2 sm:p-5 aspect-square flex items-center justify-center cursor-pointer will-change-transform"
                style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
              >
                {/* Auto-Play Progress Ring */}
                <div className="absolute inset-[6px] pointer-events-none">
                  <svg className="w-full h-full -rotate-90 drop-shadow-lg" viewBox="0 0 100 100" fill="none" preserveAspectRatio="xMidYMid meet">
                    <circle cx="50" cy="50" r="49" stroke="#1c3068" strokeWidth="0.5" strokeOpacity="0.1" />
                    <motion.circle 
                      key={currentIndex}
                      cx="50" cy="50" r="49" 
                      stroke="#c53336" 
                      strokeWidth="1.5" 
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 7, ease: "linear" }}
                      onAnimationComplete={() => paginate(1)}
                    />
                  </svg>
                </div>

                {/* Main Circular Image */}
                <div className="relative rounded-full overflow-hidden border-[6px] border-white shadow-2xl w-full h-full max-w-[500px] max-h-[500px] bg-white z-10">
                  <motion.img 
                    src={currentEvent.image}
                    alt={currentEvent.title}
                    className="w-full h-full object-cover"
                    initial={{ scale: 1.2 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 2.8, ease: "easeOut" }}
                  />
                </div>

                {/* Floating Tags */}
                {currentEvent.tags.map((tag, i) => (
                  <motion.div
                    key={tag}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1, y: [0, i % 2 === 0 ? -8 : 8, 0] }}
                    transition={{ duration: 3 + i, repeat: Infinity, ease: "easeInOut" }}
                    className={`absolute z-20 bg-white/95 backdrop-blur-md border border-white/80 px-4 py-2 rounded-full shadow-lg font-bold text-sm text-[#1c3068] ${i === 0 ? "top-10 -left-6 lg:-left-12" : "bottom-14 -right-4 lg:-right-8"}`}
                    style={{ transform: "translateZ(40px)" }}
                  >
                    {tag}
                  </motion.div>
                ))}
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
        
        {/* Mobile Navigation Dots */}
        <div className="flex justify-center gap-2 mt-8 lg:hidden">
          {events.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setDirection(idx > currentIndex ? 1 : -1);
                setCurrentIndex(idx);
              }}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                idx === currentIndex ? 'bg-[#1c3068] w-6' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
