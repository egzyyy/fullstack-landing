import React, { useRef, useEffect, useState } from 'react';
import { useInView, motion } from 'framer-motion';
import { MagneticButton } from './MagneticButton';

// Dynamically import all frames (up to 240) from the Dashboard tracking folder
const imageModules = import.meta.glob('../../assets/ihadir/Dashboard/ezgif-frame-*.png', { eager: true });
const preloadUrls = Object.keys(imageModules)
  .sort()
  .map(key => (imageModules[key] as any).default as string);

export const DashboardScroll = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [currentFrame, setCurrentFrame] = useState(0);

  const [scrollDirection, setScrollDirection] = useState<'down' | 'up'>('down');
  const lastScrollY = useRef(0);

  // Trigger animation when the section comes into view, without 'once: true' 
  // so it fires every time it enters the viewport.
  const isInView = useInView(containerRef, { amount: 0.4 });

  // Preload Images
  useEffect(() => {
    let loadedCount = 0;
    const imgArray: HTMLImageElement[] = [];

    preloadUrls.forEach((url, i) => {
      const img = new Image();
      img.src = url;
      img.onload = () => {
        loadedCount++;
        if (loadedCount === preloadUrls.length) {
          setLoaded(true);
        }
      };
      imgArray[i] = img;
    });

    setImages(imgArray);
  }, []);

  // Track scroll direction to know whether to play forward or reverse
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY.current) {
        setScrollDirection('down');
      } else if (currentScrollY < lastScrollY.current) {
        setScrollDirection('up');
      }
      lastScrollY.current = currentScrollY;
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Animation Playback Logic (Bidirectional playback)
  useEffect(() => {
    if (!loaded) return;

    let animationFrameId: number;
    let startTime: number | null = null;
    const duration = 5000; // Animation plays over 5 seconds (240 high-res PNG frames)
    const totalFrames = preloadUrls.length;
    
    // Where are we starting from? 
    // If scrolling down into view, we start at 0 and go to max.
    // If scrolling up into view (or we left and came back), we start at max and go to 0.
    // We base the start on the *actual* current frame to smoothly continue.
    const startFrame = currentFrame;
    const targetFrame = isInView ? (scrollDirection === 'down' ? totalFrames - 1 : 0) : currentFrame;

    // If we are already at the target, don't run animation
    if (startFrame === targetFrame) return;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Easing function (easeOutCubic) for smoother stopping
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      
      // Interpolate between the start frame and the target frame
      const nextFrame = Math.round(startFrame + (targetFrame - startFrame) * easeProgress);
      
      setCurrentFrame(nextFrame);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [loaded, isInView, scrollDirection]);

  // Canvas Drawing Logic
  useEffect(() => {
    if (!loaded || !canvasRef.current || images.length === 0) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Handle High DPI displays
    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.scale(dpr, dpr);

    // Force high-quality image interpolation
    ctx.imageSmoothingEnabled = true;
    // @ts-ignore - Some older TS lib versions might not have this, but all modern browsers support it
    ctx.imageSmoothingQuality = 'high';

    const render = (index: number) => {
      const img = images[index];
      if (!img) return;

      const cw = window.innerWidth;
      const ch = window.innerHeight;

      ctx.clearRect(0, 0, cw, ch);

      const imgRatio = img.width / img.height;
      const canvasRatio = cw / ch;

      let drawWidth, drawHeight, drawX, drawY;

      if (canvasRatio > imgRatio) {
        drawWidth = cw;
        drawHeight = cw / imgRatio;
        drawX = 0;
        drawY = (ch - drawHeight) / 2;
      } else {
        drawWidth = ch * imgRatio;
        drawHeight = ch;
        drawX = (cw - drawWidth) / 2;
        drawY = 0;
      }

      ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
    };

    render(currentFrame);

    const handleResize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.scale(dpr, dpr);
      render(currentFrame);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [loaded, images, currentFrame]);

  // Calculate text opacities based on the current animated frame
  const progressRatio = currentFrame / (preloadUrls.length || 1);
  
  // Phase 1 (Frames 0-10)
  const isPhase1 = progressRatio <= 0.25;
  // Phase 2 (Frames 11-20)
  const isPhase2 = progressRatio > 0.25 && progressRatio <= 0.5;
  // Phase 3 (Frames 21-30)
  const isPhase3 = progressRatio > 0.5 && progressRatio <= 0.75;
  // Phase 4 (Frames 31+)
  const isPhase4 = progressRatio > 0.75;

  return (
    // We change height from 400vh to 100vh since we don't need scroll-scrubbing anymore
    <div ref={containerRef} className="relative h-screen bg-[#050505] overflow-hidden">
      
      {!loaded && preloadUrls.length > 0 && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white z-20">
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-gray-400 font-medium">Loading 3D Assets...</p>
        </div>
      )}

      {!loaded && preloadUrls.length === 0 && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white z-20">
            <div className="text-red-500 mb-2">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <p className="text-gray-400 font-medium text-center">No images found at <br/><code className="text-sm bg-gray-900 px-2 py-1 rounded mt-2 inline-block">resources/js/assets/ihadir/Dashboard/ezgif-frame-*.png</code></p>
          </div>
      )}
      
      {/* The sequence image canvas with 3D perspective tilt */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ 
          perspective: '1200px',
          opacity: loaded ? 1 : 0, 
          transition: 'opacity 0.5s ease' 
        }}
      >
        <motion.div
          style={{
            transformStyle: 'preserve-3d',
            rotateX: isInView ? (scrollDirection === 'down' ? 2 : -2) : 0,
            rotateY: isInView ? (scrollDirection === 'down' ? -1 : 1) : 0,
          }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="w-full h-full"
        >
          <canvas 
            ref={canvasRef} 
            className="w-full h-full object-cover" 
          />
        </motion.div>
      </motion.div>
      
      {/* Typography Overlays triggered by auto-play frames */}
      <div className="absolute inset-0 w-full max-w-7xl mx-auto px-6 z-10 pointer-events-none">
        
        <motion.div 
          initial={{ opacity: 1 }}
          animate={{ opacity: isPhase1 ? 1 : 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center pb-20"
        >
          <h2 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white/90 drop-shadow-2xl">
            I-Hadir.
            <br />
            <span className="text-blue-500">Perfect Control.</span>
          </h2>
        </motion.div>

        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: isPhase2 ? 1 : 0 }}
            transition={{ duration: 0.5 }}
            className="absolute left-6 md:left-20 top-1/2 -translate-y-1/2 max-w-lg"
        >
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white/90 drop-shadow-2xl">
            Precision Engineering.
          </h2>
          <p className="mt-4 text-xl text-white/60 font-medium">
            Geofenced accuracy that completely eliminates buddy punching.
          </p>
        </motion.div>

        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: isPhase3 ? 1 : 0 }}
            transition={{ duration: 0.5 }}
            className="absolute right-6 md:right-20 top-1/2 -translate-y-1/2 max-w-lg text-right"
        >
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white/90 drop-shadow-2xl">
            Dynamic Live Nodes.
          </h2>
          <p className="mt-4 text-xl text-white/60 font-medium ml-auto">
            Real-time synchronization across your entire organizational hierarchy.
          </p>
        </motion.div>

        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: isPhase4 ? 1 : 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center pt-20"
        >
            <h2 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white/90 drop-shadow-2xl mb-8">
            See Everything.
          </h2>
          <MagneticButton strength={0.3}>
            <button className="pointer-events-auto bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-[0_0_30px_rgba(37,99,235,0.4)] animate-glow-pulse">
              Discover Features
            </button>
          </MagneticButton>
        </motion.div>

      </div>
    </div>
  );
};
