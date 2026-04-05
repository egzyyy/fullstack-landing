import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import RevealText from '../../components/luxury/RevealText';

export default function Brand() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Parallax effects for different images
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 150]);

  return (
    <div className="bg-[#0a0a0a] min-h-screen pt-32 pb-32" ref={containerRef}>
      
      {/* Header */}
      <div className="px-6 md:px-12 mb-32 text-center md:text-left">
        <RevealText>
          <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-serif tracking-tighter uppercase font-light">
            THE <span className="italic">MAISON</span>
          </h1>
        </RevealText>
      </div>

      {/* Intro Section */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 px-6 md:px-12 mb-48 items-center">
        <div className="md:col-span-5 relative h-[60vh] overflow-hidden">
          <motion.img 
            style={{ y: y1 }}
            src="https://images.unsplash.com/photo-1574015974293-817f0ebebb74?q=80&w=1000&auto=format&fit=crop"
            alt="Atelier"
            className="absolute inset-0 w-full h-[120%] object-cover grayscale"
          />
        </div>
        
        <div className="md:col-span-5 md:col-start-7 flex flex-col justify-center">
          <RevealText>
            <h2 className="text-3xl font-serif mb-8">Architectural <br /> Tailoring</h2>
          </RevealText>
          <div className="space-y-6 text-white/60 lowercase leading-loose max-w-md">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              Founded in 2026, VØID represents a fundamental shift in contemporary luxury. We do not design clothes; we engineer wearable architecture.
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.4 }}
            >
              Every seam, every pleat, and every cut is a calculated geometric decision designed to interact with the human form. Our aesthetic is rooted in the absence of color—allowing pure form and meticulous craftsmanship to command absolute attention.
            </motion.p>
          </div>
        </div>
      </div>

      {/* Full Width Quote */}
      <div className="w-full bg-white text-[#0a0a0a] py-32 px-6 text-center mb-48">
        <RevealText>
          <p className="text-2xl md:text-4xl lg:text-5xl font-serif max-w-5xl mx-auto uppercase tracking-wide leading-snug font-light italic">
            "We strip away the unnecessary until nothing is left but the absolute truth of the garment."
          </p>
        </RevealText>
      </div>

      {/* Craftsmanship Section */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 px-6 md:px-12 items-center">
        <div className="md:col-span-4 md:col-start-2 order-2 md:order-1">
          <RevealText>
             <h2 className="text-3xl font-serif mb-8 text-right md:text-left">The Atelier</h2>
          </RevealText>
          <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
              className="text-white/60 lowercase leading-loose max-w-md ml-auto md:ml-0 text-right md:text-left"
            >
              Our artisans operate at the intersection of traditional bespoke handcraft and modern avant-garde ideology. Materials are sourced from the most exclusive mills in Japan and Italy, selected not just for luxury, but for structural integrity.
          </motion.p>
        </div>

        <div className="md:col-span-6 md:col-start-7 relative h-[70vh] overflow-hidden order-1 md:order-2 mb-12 md:mb-0">
          <motion.img 
            style={{ y: y2 }}
            src="https://images.unsplash.com/photo-1558769132-cb1fac08b4af?q=80&w=1000&auto=format&fit=crop"
            alt="Craftsmanship"
            className="absolute inset-x-0 -top-[20%] w-full h-[140%] object-cover grayscale"
          />
        </div>
      </div>

    </div>
  );
}
