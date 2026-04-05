import { motion } from 'motion/react';
import RevealText from '../../components/luxury/RevealText';

export default function Contact() {
  const boutiques = [
    { city: "Paris", address: "23 Place Vendôme\n75001 Paris, France", phone: "+33 1 42 61 11 11" },
    { city: "Milan", address: "Via Monte Napoleone 1\n20121 Milano MI, Italy", phone: "+39 02 7600 0000" },
    { city: "Tokyo", address: "5-7-5 Minamiaoyama\nMinato City, Tokyo 107-0062", phone: "+81 3-3499-1111" },
    { city: "New York", address: "812 Madison Avenue\nNew York, NY 10065", phone: "+1 212-744-1111" },
  ];

  return (
    <div className="bg-[#0a0a0a] min-h-screen pt-32 px-6 md:px-12 pb-32">
      
      {/* Header */}
      <div className="mb-32">
        <RevealText>
          <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-serif tracking-tighter uppercase font-light">
            CLIENT <span className="italic">SERVICES</span>
          </h1>
        </RevealText>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
        
        {/* Contact Form / Info */}
        <div>
          <RevealText>
            <h2 className="text-2xl font-serif mb-12">Digital Inquiries</h2>
          </RevealText>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-12"
          >
            <div>
              <p className="text-xs tracking-widest uppercase text-white/40 mb-2">General Direct</p>
              <a href="mailto:contact@void-maison.com" className="text-xl md:text-3xl font-light hover:italic transition-all">
                contact@void-maison.com
              </a>
            </div>
            
            <div>
              <p className="text-xs tracking-widest uppercase text-white/40 mb-2">Press & Editorial</p>
              <a href="mailto:press@void-maison.com" className="text-xl md:text-3xl font-light hover:italic transition-all">
                press@void-maison.com
              </a>
            </div>

            <form className="mt-16 space-y-8 max-w-md">
              <div className="relative">
                <input 
                  type="email" 
                  placeholder="Your Email" 
                  className="w-full bg-transparent border-b border-white/20 pb-4 text-white focus:outline-none focus:border-white transition-colors placeholder:text-white/20 placeholder:tracking-widest placeholder:uppercase placeholder:text-xs"
                />
              </div>
              <div className="relative">
                <textarea 
                  placeholder="Your Message" 
                  rows={4}
                  className="w-full bg-transparent border-b border-white/20 pb-4 text-white focus:outline-none focus:border-white transition-colors resize-none placeholder:text-white/20 placeholder:tracking-widest placeholder:uppercase placeholder:text-xs"
                />
              </div>
              <button 
                type="button"
                className="text-xs tracking-[0.2em] font-medium uppercase text-white border-b border-white pb-2 hover:border-white/30 transition-colors"
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </div>

        {/* Boutiques */}
        <div>
           <RevealText>
            <h2 className="text-2xl font-serif mb-12">Global Boutiques</h2>
          </RevealText>

          <div className="space-y-16">
            {boutiques.map((boutique, i) => (
              <motion.div 
                key={boutique.city}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                className="group"
              >
                <h3 className="text-xl tracking-widest uppercase font-light mb-4 group-hover:text-white/60 transition-colors">
                  {boutique.city}
                </h3>
                <p className="text-white/40 text-sm leading-relaxed whitespace-pre-line mb-2">
                  {boutique.address}
                </p>
                <p className="text-white/40 text-sm">
                  {boutique.phone}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
