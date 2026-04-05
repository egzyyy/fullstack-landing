import type { ReactNode } from 'react';
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Instagram, MapPin } from 'lucide-react';

export default function LuxuryLayout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [menuOpen]);

  const navLinks = [
    { name: 'CAMPAIGN', path: '/luxury' },
    { name: 'COLLECTIONS', path: '/luxury/collections' },
    { name: 'MAISON', path: '/luxury/brand' },
    { name: 'BOUTIQUES', path: '/luxury/contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#0a0a0a] text-[#f5f5f5] selection:bg-white selection:text-black">
      {/* Absolute Navbar (Transparent over hero images) */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-700 ${scrolled ? 'bg-[#0a0a0a]/90 backdrop-blur-md py-4 border-b border-white/10' : 'bg-transparent py-8'}`}>
        <div className="w-full px-6 md:px-12 flex justify-between items-center">
          
          {/* Logo */}
          <Link to="/luxury" className="relative z-50 mix-blend-difference group" onClick={() => setMenuOpen(false)}>
            <div className="font-serif text-2xl tracking-[0.2em] uppercase font-light text-white transition-opacity duration-300 group-hover:opacity-70">
              VØID
            </div>
          </Link>

          {/* Menu Toggle (Text based for minimalist look) */}
          <button 
            onClick={() => setMenuOpen(!menuOpen)}
            className="relative z-50 text-xs tracking-[0.2em] font-medium uppercase mix-blend-difference text-white hover:opacity-70 transition-opacity"
          >
            {menuOpen ? 'CLOSE' : 'MENU'}
          </button>
        </div>
      </header>

      {/* Full Screen Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="fixed inset-0 z-40 bg-[#0a0a0a] flex flex-col justify-center px-6 md:px-24"
          >
            <nav className="flex flex-col space-y-4 md:space-y-8">
              {navLinks.map((link, i) => (
                <div key={link.name} className="overflow-hidden">
                  <motion.div
                    initial={{ y: '100%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '100%' }}
                    transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      to={link.path}
                      onClick={() => setMenuOpen(false)}
                      className={`text-4xl md:text-7xl lg:text-8xl font-serif uppercase tracking-tight hover:italic transition-all duration-500 ${location.pathname === link.path ? 'text-white italic' : 'text-white/40 hover:text-white'}`}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                </div>
              ))}
            </nav>

            {/* Menu Footer Info */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="absolute bottom-12 left-6 md:left-24 flex gap-12 text-xs tracking-widest text-white/50 uppercase"
            >
              <a href="#" className="hover:text-white transition-colors">Instagram</a>
              <a href="#" className="hover:text-white transition-colors">Client Services</a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Page Content */}
      <main className="grow">
        {children}
      </main>

      {/* Ultra Minimal Footer */}
      <footer className="bg-[#0a0a0a] border-t border-white/10 pt-24 pb-12 px-6 md:px-12 text-xs uppercase tracking-widest text-white/50">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-24">
          <div className="col-span-1 md:col-span-2">
            <Link to="/luxury" className="block font-serif text-4xl tracking-[0.2em] font-light text-white mb-6">
              VØID
            </Link>
            <p className="max-w-sm lowercase leading-loose">
              Avant-garde silhouettes redefining modern luxury through brutalist architecture and minimalist discipline.
            </p>
          </div>
          
          <div>
            <h4 className="text-white mb-6">Client Services</h4>
            <ul className="space-y-4 lowercase">
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Care Instructions</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white mb-6">Boutiques</h4>
            <ul className="space-y-4 lowercase">
              <li>Paris</li>
              <li>Milan</li>
              <li>Tokyo</li>
              <li>New York</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center pt-8 border-t border-white/10">
          <p>&copy; {new Date().getFullYear()} VØID MAISON.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Legal</a>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
