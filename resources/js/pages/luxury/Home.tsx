import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import RevealText from '../../components/luxury/RevealText';

export default function Home() {
  return (
    <div className="bg-[#0a0a0a] min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Parallax Background */}
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute inset-0 z-0"
        >
          <img
            src="https://images.unsplash.com/photo-1509631179647-0c500ba14194?q=80&w=2000&auto=format&fit=crop"
            alt="Avant-garde Fashion"
            className="w-full h-full object-cover opacity-60 grayscale-80"
          />
          <div className="absolute inset-0 bg-linear-to-b from-[#0a0a0a]/40 via-transparent to-[#0a0a0a]" />
        </motion.div>

        {/* Hero Content */}
        <div className="relative z-10 w-full px-6 md:px-12 flex flex-col pt-32">
          <RevealText>
            <h2 className="text-xs tracking-[0.4em] text-white/60 uppercase mb-8 ml-2">Autumn / Winter 2026</h2>
          </RevealText>
          
          <RevealText delay={0.2}>
            <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-serif leading-none tracking-tighter uppercase text-white mix-blend-difference">
              The <br className="hidden md:block" />
              <span className="italic font-light">Void</span> <br className="hidden md:block" />
              Collection
            </h1>
          </RevealText>

          <RevealText delay={0.6} className="mt-16">
            <Link
              to="/luxury/collections"
              className="group inline-flex items-center gap-6 text-xs tracking-[0.2em] font-medium uppercase text-white border-b border-white pb-2 hover:border-white/30 transition-colors"
            >
              Explore Campaign
              <motion.span 
                className="block w-8 h-px bg-white group-hover:w-12 transition-all duration-300" 
              />
            </Link>
          </RevealText>
        </div>
      </section>

      {/* Featured Editorial Section */}
      <section className="py-32 px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-5 md:col-start-2">
            <RevealText>
              <h2 className="text-3xl md:text-5xl font-serif font-light mb-8">
                Deconstructing <br /> Modernity
              </h2>
            </RevealText>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-white/60 leading-relax max-w-md lowercase"
            >
              A study in structural minimalism. Stripping away the excess to reveal the raw tension between fabric and form. Black is not a color, but an absolute.
            </motion.p>
          </div>

          <div className="md:col-span-6 relative aspect-3/4 md:aspect-square overflow-hidden group">
            <motion.img
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1000&auto=format&fit=crop"
              alt="Editorial"
              className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0"
            />
          </div>
        </div>
      </section>

      {/* Horizontal Scroll / Grid Section */}
      <section className="py-24 border-t border-white/10">
        <div className="px-6 md:px-12 mb-16 flex justify-between items-end">
          <RevealText>
            <h2 className="text-4xl font-serif">New Arrivals</h2>
          </RevealText>
          <Link to="/luxury/collections" className="text-xs uppercase tracking-widest text-white/50 hover:text-white pb-1 border-b border-white/0 hover:border-white transition-all">
            View All
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-1 px-6 md:px-12">
          {[
            { name: "Asymmetric Wool Coat", price: "$1,850", img: "https://images.unsplash.com/photo-1548624149-f9b1859aa7d0?q=80&w=600&auto=format&fit=crop" },
            { name: "Structured Leather Tote", price: "$980", img: "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=600&auto=format&fit=crop" },
            { name: "Minimalist Silk Dress", price: "$1,200", img: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=600&auto=format&fit=crop" },
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="aspect-3/4 overflow-hidden bg-[#111] mb-6 relative">
                <img 
                  src={item.img} 
                  alt={item.name} 
                  className="w-full h-full object-cover grayscale group-hover:scale-105 transition-all duration-1000"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
              </div>
              <div className="flex justify-between items-center text-xs tracking-wider font-light uppercase">
                <span className="text-white/80 group-hover:text-white transition-colors">{item.name}</span>
                <span className="text-white/40">{item.price}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Marquee / Statement */}
      <section className="py-32 overflow-hidden border-t border-white/10 bg-white text-black">
        <motion.div 
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="flex whitespace-nowrap"
        >
          {[1, 2, 3, 4].map((i) => (
            <h2 key={i} className="text-6xl md:text-9xl font-serif uppercase pr-16 font-light italic">
              Embrace the Void —
            </h2>
          ))}
        </motion.div>
      </section>
    </div>
  );
}
