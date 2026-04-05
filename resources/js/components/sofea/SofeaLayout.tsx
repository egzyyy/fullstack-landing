import type { ReactNode } from 'react';
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Facebook, Instagram, Phone, MapPin } from 'lucide-react';

export default function SofeaLayout({ children }: { children: ReactNode }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Utama', path: '/sofea' },
    { name: 'Tentang Kami', path: '/sofea/about' },
    { name: 'Servis', path: '/sofea/services' },
    { name: 'Soalan Lazim', path: '/sofea/faq' },
    { name: 'Hubungi Kami', path: '/sofea/contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/sofea' && location.pathname !== '/sofea') return false;
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-stone-50 text-stone-900 selection:bg-amber-200 selection:text-amber-900">
      {/* Navigation */}
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link to="/sofea" className="flex items-center space-x-2 z-50">
              <span className={`text-2xl font-serif tracking-tighter ${isScrolled ? 'text-stone-900' : 'text-stone-900 drop-shadow-sm'}`}>
                Sofea<span className="text-amber-400 italic">Beauty</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-medium tracking-wide transition-colors hover:text-amber-500 ${isActive(link.path) ? 'text-amber-500' : isScrolled ? 'text-stone-600' : 'text-stone-800 drop-shadow-sm'}`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden md:block">
              <a
                href="https://wa.me/60123456789"
                target="_blank"
                rel="noreferrer"
                className="bg-stone-900 hover:bg-stone-800 text-white px-5 py-2.5 rounded-full text-sm font-medium transition-all hover:shadow-lg hover:shadow-stone-900/20 active:scale-95"
              >
                Tempah Sekarang
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden z-50 p-2 text-stone-900"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white/95 backdrop-blur-sm md:hidden pt-24 px-6 flex flex-col h-screen"
          >
            <nav className="flex flex-col space-y-6 text-center mt-10">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-2xl font-serif ${isActive(link.path) ? 'text-amber-500' : 'text-stone-800'}`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>
            <div className="mt-auto pb-12 flex flex-col gap-4">
               <a
                href="https://wa.me/60123456789"
                target="_blank"
                rel="noreferrer"
                className="w-full text-center bg-stone-900 text-white px-6 py-4 rounded-xl text-lg font-medium"
              >
                Tempah Janji Temu
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Page Content */}
      <main className="grow pt-[80px]">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-stone-950 text-stone-400 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-8">
            <div className="col-span-1 md:col-span-2">
              <Link to="/sofea" className="text-2xl font-serif tracking-tighter text-white inline-block mb-4">
                Sofea<span className="text-amber-400 italic">Beauty</span>
              </Link>
              <p className="max-w-sm mb-6 leading-relaxed">
                Meningkatkan kecantikan semula jadi anda dengan servis rawatan rambut dan kecantikan profesional dalam persekitaran yang santai.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-amber-500 hover:text-white transition-colors">
                  <Facebook size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-amber-500 hover:text-white transition-colors">
                  <Instagram size={18} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-white font-medium tracking-wide mb-5">Waktu Operasi</h4>
              <ul className="space-y-3">
                <li className="flex justify-between"><span>Isnin - Jumaat</span> <span className="text-stone-300">10am - 8pm</span></li>
                <li className="flex justify-between"><span>Sabtu</span> <span className="text-stone-300">9am - 9pm</span></li>
                <li className="flex justify-between"><span>Ahad</span> <span className="text-stone-300">11am - 6pm</span></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-medium tracking-wide mb-5">Hubungi</h4>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <MapPin size={18} className="mt-1 mr-3 text-amber-400 shrink-0" />
                  <span>No. 12, Jalan Chow Kit, 50350 Kuala Lumpur</span>
                </li>
                <li className="flex items-center">
                  <Phone size={18} className="mr-3 text-amber-400" />
                  <span>012-345 6789</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-stone-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
            <p>&copy; {new Date().getFullYear()} Sofea Beauty Salon. Hak Cipta Terpelihara.</p>
            <div className="mt-4 md:mt-0 space-x-4">
              <a href="#" className="hover:text-white transition-colors">Dasar Privasi</a>
              <a href="#" className="hover:text-white transition-colors">Terma Perkhidmatan</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
