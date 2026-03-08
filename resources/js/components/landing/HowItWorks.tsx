import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { QrCode, ScanLine, BellRing } from 'lucide-react';

const steps: any[] = [
  {
    id: 0,
    number: "01",
    title: "Generate QR Code",
    description: "Students receive a highly secure, dynamically generated QR code printed on their ID card or accessed instantly via the mobile application.",
    image: "/images/generate_qr.png",
    icon: QrCode,
    color: "bg-[#1c3068]"
  },
  {
    id: 1,
    number: "02",
    title: "Scan at Entrance",
    description: "Rapid check-in process. Students scan their code at ultra-fast kiosk readers or teacher devices the moment they enter school premises.",
    video: "/videos/scan_at_entrance.mp4",
    icon: ScanLine,
    color: "bg-[#cec43a]"
  },
  {
    id: 2,
    number: "03",
    title: "Real-Time Update",
    description: "Cloud servers immediately process the scan, instantly notifying parents via the app and updating the school's live attendance dashboard.",
    image: "/images/realtime_update.png",
    icon: BellRing,
    color: "bg-[#c53336]"
  }
];

const VerticalCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  // Explicitly play the active video and pause others when currentIndex changes
  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;
    const currentStep = steps[currentIndex];

    // If the current step relies on an image, set a timer to auto-rotate
    if (currentStep.image && !currentStep.video) {
      timeoutId = setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % steps.length);
      }, 4500);
    }

    videoRefs.current.forEach((video, idx) => {
      if (!video) return;
      if (idx === currentIndex && steps[idx].video) {
        video.currentTime = 0; // Start from beginning
        video.play().catch(e => console.log("Video auto-play was prevented:", e));
      } else {
        video.pause();
      }
    });

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [currentIndex]);

  const getSlideStyles = (index: number) => {
    // Relative position
    let offset = index - currentIndex;
    if (offset < -1) offset += steps.length;
    if (offset > 1) offset -= steps.length;

    const isCenter = offset === 0;
    
    // Vertical Rolodex Rotation
    // rotateX gives the tumbling effect around the horizontal axis
    return {
      y: offset * 220, // Stack vertically
      z: isCenter ? 0 : -250, // Push top/bottom cards backward
      scale: isCenter ? 1 : 0.85,
      rotateX: offset * -25, // Tumble
      opacity: isCenter ? 1 : 0.4,
      filter: isCenter ? "blur(0px) brightness(1)" : "blur(6px) brightness(0.6)",
      zIndex: isCenter ? 10 : 0
    };
  };

  return (
    <div className="relative w-full h-[600px] flex items-center justify-center perspective-[1500px] overflow-visible">
      <div className="absolute w-[450px] sm:w-[550px] h-[350px] transform-style-3d">
        {steps.map((step, index) => {
          const styles = getSlideStyles(index);
          const Icon = step.icon;

          return (
            <motion.div
              key={step.id}
              initial={false}
              animate={{
                y: styles.y,
                z: styles.z,
                scale: styles.scale,
                rotateX: styles.rotateX,
                opacity: styles.opacity,
                filter: styles.filter
              }}
              transition={{
                duration: 0.9,
                ease: [0.25, 0.8, 0.25, 1] // Super smooth spring
              }}
              style={{ 
                zIndex: styles.zIndex,
                transformOrigin: "center center"
              }}
              className="absolute inset-0 rounded-[2.5rem] overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] bg-gray-900 cursor-pointer border border-white/10"
              onClick={() => setCurrentIndex(index)}
            >
              {step.video ? (
                <video 
                  ref={el => { videoRefs.current[index] = el; }}
                  src={step.video} 
                  title={step.title} 
                  autoPlay={styles.zIndex === 10}
                  loop={false}
                  muted
                  playsInline
                  onEnded={() => {
                    if (styles.zIndex === 10) {
                      setCurrentIndex((prev) => (prev + 1) % steps.length);
                    }
                  }}
                  className={`absolute inset-0 w-full h-full object-cover scale-[1.2] opacity-80 pointer-events-none transition-opacity duration-500 ${styles.zIndex === 10 ? 'opacity-100' : 'opacity-40'}`}
                />
              ) : step.image ? (
                <img 
                  src={step.image} 
                  alt={step.title} 
                  className={`absolute inset-0 w-full h-full object-cover opacity-80 pointer-events-none transition-opacity duration-500 ${styles.zIndex === 10 ? 'opacity-100' : 'opacity-40'}`}
                />
              ) : null}
              
              <div className="absolute inset-0 bg-linear-to-r from-black/95 via-black/70 to-transparent pointer-events-none" />

              {/* Card Content Side */}
              <motion.div 
                className="absolute inset-y-0 left-0 w-3/4 p-10 flex flex-col justify-center"
                animate={{ x: styles.zIndex === 10 ? 0 : -30, opacity: styles.zIndex === 10 ? 1 : 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <div className="flex items-center gap-6 mb-6">
                  <div className={`w-16 h-16 rounded-2xl ${step.color} text-white flex items-center justify-center shadow-[0_0_30px_rgba(255,255,255,0.1)]`}>
                    <Icon size={32} />
                  </div>
                  <div>
                    <span className="text-white/50 text-sm font-black tracking-widest uppercase">STEP {step.number}</span>
                    <h3 className="text-3xl font-bold text-white leading-tight">{step.title}</h3>
                  </div>
                </div>
                
                <p className="text-gray-300 text-lg leading-relaxed border-l-2 border-white/20 pl-4 mt-2">
                  {step.description}
                </p>
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export const HowItWorks = () => {
  return (
    <section className="py-32 bg-[#f8f9fc] overflow-hidden relative noise-texture">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-linear-to-l from-white to-transparent opacity-80 z-0"></div>
      <motion.div 
        className="absolute top-1/4 left-0 w-[800px] h-[800px] bg-[#1c3068]/5 rounded-full blur-[100px]"
        animate={{ scale: [1, 1.1, 1], x: [-50, 0, -50] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div 
        className="absolute bottom-1/4 right-0 w-[600px] h-[600px] bg-[#c53336]/5 rounded-full blur-[100px]"
        animate={{ scale: [1, 1.2, 1], x: [50, 0, 50] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Header Area - Left Side */}
          <motion.div 
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, type: "spring", bounce: 0.2 }}
            className="w-full lg:w-1/3 flex flex-col justify-center text-center lg:text-left"
          >
            <span className="text-[#c53336] font-bold tracking-widest text-sm uppercase inline-flex lg:justify-start justify-center items-center gap-2 mb-6">
              <span className="w-8 h-[2px] bg-[#c53336]"></span>
              The Process
            </span>
            <h2 className="text-5xl md:text-6xl font-black text-[#1c3068] mb-8 leading-[1.1]">
              How It <br/> <span className="text-transparent bg-clip-text bg-linear-to-r from-[#c53336] to-[#f472b6]">Works.</span>
            </h2>
            <p className="text-gray-600 text-xl leading-relaxed">
              We've stripped away the complexity. Three simple, automated steps that completely modernize daily school attendance tracking.
            </p>
          </motion.div>

          {/* 3D Vertical Carousel Area - Right Side */}
          <motion.div
             initial={{ opacity: 0, y: 150, scale: 0.9 }}
             whileInView={{ opacity: 1, y: 0, scale: 1 }}
             viewport={{ once: true, margin: "-100px" }}
             transition={{ duration: 1.2, type: "spring", bounce: 0.15, delay: 0.2 }}
             className="w-full lg:w-2/3"
          >
            <VerticalCarousel />
          </motion.div>

        </div>
      </div>
    </section>
  );
};
