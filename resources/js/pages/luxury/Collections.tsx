import { motion } from 'motion/react';
import RevealText from '../../components/luxury/RevealText';

export default function Collections() {
  const collectionLinks = ['All', 'Outerwear', 'Dresses', 'Accessories', 'Footwear'];
  
  const products = [
    { name: "Sculpted Wool Blazer", price: "$1,200", img: "https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=800&auto=format&fit=crop", aspect: "aspect-[3/4]" },
    { name: "Asymmetric Silk Gown", price: "$2,450", img: "https://images.unsplash.com/photo-1515347619253-ab0d603e8310?q=80&w=800&auto=format&fit=crop", aspect: "aspect-[4/5]" },
    { name: "Leather Corset Belt", price: "$450", img: "https://images.unsplash.com/photo-1596704017254-9bdacab8ff14?q=80&w=800&auto=format&fit=crop", aspect: "aspect-square" },
    { name: "Oversized Cashmere Coat", price: "$3,100", img: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?q=80&w=800&auto=format&fit=crop", aspect: "aspect-[3/4]" },
    { name: "Pleated Trousers", price: "$890", img: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=800&auto=format&fit=crop", aspect: "aspect-square" },
    { name: "Architectural Heel", price: "$750", img: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=800&auto=format&fit=crop", aspect: "aspect-[4/5]" },
  ];

  return (
    <div className="bg-[#0a0a0a] min-h-screen pt-32 px-6 md:px-12 pb-24">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24 border-b border-white/10 pb-12">
        <RevealText>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif tracking-tighter uppercase font-light">
            FW <span className="italic">26</span> <br /> Collection
          </h1>
        </RevealText>
        
        <RevealText delay={0.2} className="mt-8 md:mt-0">
          <p className="text-white/50 max-w-sm lowercase">
            Exploring the intersection of brutalist architecture and fluid garments. A study in black.
          </p>
        </RevealText>
      </div>

      {/* Filter Menu */}
      <div className="flex flex-wrap gap-8 mb-16 text-xs tracking-[0.2em] uppercase text-white/40">
        {collectionLinks.map((link, i) => (
          <button 
            key={link} 
            className={`hover:text-white transition-colors ${i === 0 ? 'text-white border-b border-white pb-1' : ''}`}
          >
            {link}
          </button>
        ))}
      </div>

      {/* Masonry/Uneven Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
        {products.map((item, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: (i % 2) * 0.2, ease: [0.16, 1, 0.3, 1] }}
            className={`group cursor-pointer ${i % 2 !== 0 ? 'md:mt-32' : ''}`}
          >
            <div className={`w-full overflow-hidden bg-[#111] mb-6 relative ${item.aspect}`}>
              <img 
                src={item.img} 
                alt={item.name} 
                className="w-full h-full object-cover grayscale transition-all duration-[1.5s] ease-out group-hover:scale-105 group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
            </div>
            
            <div className="flex justify-between items-center text-xs tracking-widest uppercase mt-4">
              <span className="text-white/90 font-medium group-hover:text-white transition-colors">{item.name}</span>
              <span className="text-white/40 font-light">{item.price}</span>
            </div>
          </motion.div>
        ))}
      </div>

    </div>
  );
}
