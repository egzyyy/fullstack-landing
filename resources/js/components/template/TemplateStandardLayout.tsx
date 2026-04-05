import type { ReactNode } from 'react';
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, MapPin, Phone } from 'lucide-react';

export default function TemplateStandardLayout({ children }: { children: ReactNode }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/sofea/templateStandard' },
    { name: 'About', path: '/sofea/templateStandard/about' },
    { name: 'Services', path: '/sofea/templateStandard/services' },
    { name: 'FAQ', path: '/sofea/templateStandard/faq' },
    { name: 'Contact', path: '/sofea/templateStandard/contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/sofea/templateStandard' && location.pathname !== '/sofea/templateStandard') return false;
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-white text-black selection:bg-black selection:text-white">
      {/* ── NAVBAR ── */}
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/90 backdrop-blur-md shadow-sm py-3 border-b border-neutral-100'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link to="/sofea/templateStandard" className="z-50">
              <span className={`text-2xl font-bold tracking-tight ${isScrolled ? 'text-black' : 'text-black'}`}>
                Logo
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-medium tracking-wide transition-colors hover:text-black ${
                    isActive(link.path)
                      ? 'text-black'
                      : isScrolled
                        ? 'text-neutral-400'
                        : 'text-neutral-500'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* CTA */}
            <div className="hidden md:block">
              <span className="bg-black hover:bg-neutral-800 text-white px-5 py-2.5 rounded-full text-sm font-medium transition-all cursor-pointer">
                CTA Button
              </span>
            </div>

            {/* Mobile Toggle */}
            <button
              className="md:hidden z-50 p-2 text-black"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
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
                  className={`text-2xl font-bold ${isActive(link.path) ? 'text-black' : 'text-neutral-400'}`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>
            <div className="mt-auto pb-12">
              <span className="block w-full text-center bg-black text-white px-6 py-4 rounded-xl text-lg font-medium cursor-pointer">
                CTA Button
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Page Content */}
      <main className="grow pt-[80px]">{children}</main>

      {/* ── FOOTER ── */}
      <footer className="bg-black text-neutral-400 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-8">
            <div className="col-span-1 md:col-span-2">
              <Link to="/sofea/templateStandard" className="text-2xl font-bold text-white inline-block mb-4">
                Logo
              </Link>
              <p className="max-w-sm mb-6 leading-relaxed text-sm">
                Brand description paragraph. One or two sentences about who you are and what you do.
              </p>
              <div className="flex space-x-3">
                {[1, 2].map((i) => (
                  <span key={i} className="w-10 h-10 rounded-full bg-neutral-800 border border-neutral-700 flex items-center justify-center text-neutral-500 hover:bg-white hover:text-black transition-colors cursor-pointer text-xs font-mono">
                    S{i}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-white font-medium tracking-wide mb-5">Column Title</h4>
              <ul className="space-y-3 text-sm">
                <li className="flex justify-between"><span>Label</span><span className="text-neutral-300">Value</span></li>
                <li className="flex justify-between"><span>Label</span><span className="text-neutral-300">Value</span></li>
                <li className="flex justify-between"><span>Label</span><span className="text-neutral-300">Value</span></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-medium tracking-wide mb-5">Column Title</h4>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start"><MapPin size={16} className="mt-0.5 mr-3 text-neutral-500 shrink-0" /><span>Address placeholder</span></li>
                <li className="flex items-center"><Phone size={16} className="mr-3 text-neutral-500" /><span>Phone placeholder</span></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-neutral-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-neutral-600">
            <p>&copy; {new Date().getFullYear()} Brand Name. All Rights Reserved.</p>
            <div className="mt-4 md:mt-0 space-x-4">
              <span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span>
              <span className="hover:text-white transition-colors cursor-pointer">Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
