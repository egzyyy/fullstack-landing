import type { ReactNode } from 'react';
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Github, Twitter, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

export default function AssessHubLayout({ children }: { children: ReactNode }) {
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
    { name: 'Home', path: '/assesshub' },
    { name: 'About', path: '/assesshub/about' },
    { name: 'Features', path: '/assesshub/features' },
    { name: 'FAQ', path: '/assesshub/faq' },
    { name: 'Contact', path: '/assesshub/contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/assesshub' && location.pathname !== '/assesshub') return false;
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#030014] text-white selection:bg-purple-500/30 selection:text-purple-100">
      {/* Navigation */}
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#030014]/80 backdrop-blur-xl shadow-lg shadow-purple-900/10 py-3 border-b border-white/5'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link to="/assesshub" className="flex items-center space-x-2 z-50">
              <div className="w-9 h-9 rounded-xl bg-linear-to-br from-purple-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-purple-500/25">
                <span className="text-white font-black text-sm">A</span>
              </div>
              <span className="text-xl font-bold tracking-tight">
                Assess<span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 to-indigo-400">Hub</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-medium tracking-wide transition-colors relative group ${
                    isActive(link.path)
                      ? 'text-purple-400'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {link.name}
                  <span
                    className={`absolute -bottom-1 left-0 h-px transition-all duration-300 ${
                      isActive(link.path)
                        ? 'w-full bg-purple-400'
                        : 'w-0 group-hover:w-full bg-purple-500/50'
                    }`}
                  />
                </Link>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden md:block">
              <Link
                to="/assesshub/contact"
                className="bg-linear-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white px-6 py-2.5 rounded-full text-sm font-medium transition-all hover:shadow-lg hover:shadow-purple-500/25 active:scale-95"
              >
                Get Started
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden z-50 p-2 text-white"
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
            className="fixed inset-0 z-40 bg-[#030014]/98 backdrop-blur-xl md:hidden pt-24 px-6 flex flex-col h-screen"
          >
            <nav className="flex flex-col space-y-6 text-center mt-10">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-2xl font-bold ${
                    isActive(link.path) ? 'text-purple-400' : 'text-gray-300'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>
            <div className="mt-auto pb-12 flex flex-col gap-4">
              <Link
                to="/assesshub/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center bg-linear-to-r from-purple-600 to-indigo-600 text-white px-6 py-4 rounded-xl text-lg font-medium"
              >
                Get Started
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Page Content */}
      <main className="grow pt-[80px]">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-[#020010] text-gray-500 py-16 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-8">
            <div className="col-span-1 md:col-span-2">
              <Link to="/assesshub" className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-linear-to-br from-purple-500 to-indigo-600 flex items-center justify-center">
                  <span className="text-white font-black text-xs">A</span>
                </div>
                <span className="text-lg font-bold text-white tracking-tight">
                  Assess<span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 to-indigo-400">Hub</span>
                </span>
              </Link>
              <p className="max-w-sm mb-6 leading-relaxed text-sm">
                Next-generation AI-powered assessment platform that revolutionizes how educators create, deliver, and analyze digital examinations.
              </p>
              <div className="flex space-x-3">
                {[
                  { icon: <Github size={16} />, href: '#' },
                  { icon: <Twitter size={16} />, href: '#' },
                  { icon: <Linkedin size={16} />, href: '#' },
                ].map((social, i) => (
                  <a
                    key={i}
                    href={social.href}
                    className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-purple-500/20 hover:border-purple-500/30 hover:text-purple-400 transition-all"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-white font-medium tracking-wide mb-5 text-sm uppercase">Platform</h4>
              <ul className="space-y-3 text-sm">
                <li><Link to="/assesshub/features" className="hover:text-purple-400 transition-colors">Features</Link></li>
                <li><Link to="/assesshub/about" className="hover:text-purple-400 transition-colors">About Us</Link></li>
                <li><Link to="/assesshub/faq" className="hover:text-purple-400 transition-colors">FAQ</Link></li>
                <li><Link to="/assesshub/contact" className="hover:text-purple-400 transition-colors">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-medium tracking-wide mb-5 text-sm uppercase">Contact</h4>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start">
                  <MapPin size={16} className="mt-0.5 mr-3 text-purple-400 shrink-0" />
                  <span>Cyberjaya, Selangor, Malaysia</span>
                </li>
                <li className="flex items-center">
                  <Phone size={16} className="mr-3 text-purple-400" />
                  <span>+60 3-1234 5678</span>
                </li>
                <li className="flex items-center">
                  <Mail size={16} className="mr-3 text-purple-400" />
                  <span>hello@assesshub.io</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/5 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs">
            <p>&copy; {new Date().getFullYear()} AssessHub. All Rights Reserved.</p>
            <div className="mt-4 md:mt-0 space-x-4">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
