import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { NutritionHero } from '../components/landing/NutritionHero';
import { NutritionServices } from '../components/landing/NutritionServices';
import { NutritionProcess } from '../components/landing/NutritionProcess';
import { NutritionCompliance } from '../components/landing/NutritionCompliance';
import { NutritionFAQ } from '../components/landing/NutritionFAQ';
import { MapPin, Phone, Mail } from 'lucide-react';

const Nutrition = () => {
  const [apiStatus, setApiStatus] = useState('Checking...');

  useEffect(() => {
    // Calling Laravel API
    const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';
    axios.get(`${baseUrl}/nutrition/status`)
      .then(res => setApiStatus(res.data.status))
      .catch(err => setApiStatus('API Connection Failed'));
  }, []);

  return (
    <div className="bg-white min-h-screen font-sans selection:bg-emerald-500/30 overflow-x-hidden">
      
      {/* Simple Sticky Navigation */}
      <nav className="fixed w-full bg-white/80 backdrop-blur-xl z-50 border-b border-gray-100">
        <div className="max-w-[1400px] mx-auto px-6 h-20 flex justify-between items-center">
          <a href="/" className="flex items-center">
            <img 
              src="/images/hmmc_logo_clear.png" 
              alt="HALIMATUSSAADIA Logo" 
              className="h-10 w-auto"
            />
          </a>
          <ul className="hidden md:flex items-center gap-8">
            <li>
              <a href="/register" className="text-emerald-600 font-medium hover:text-emerald-700 transition-colors">
                Become A Donor
              </a>
            </li>
            <li>
              <a href="/login" className="px-6 py-2 rounded-full bg-gray-900 text-white font-medium hover:bg-gray-800 transition-colors">
                Login
              </a>
            </li>
          </ul>
        </div>
      </nav>

      <NutritionHero />
      <NutritionServices />
      <NutritionProcess />
      <NutritionCompliance />
      <NutritionFAQ />

      {/* Futuristic Final CTA Section */}
      <section className="py-24 relative overflow-hidden bg-linear-to-br from-[#1a5f7a] to-[#0b2935] text-white">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/20 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="max-w-[1000px] mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">
            Secure the <span className="text-emerald-400">Future.</span>
          </h2>
          <p className="text-xl md:text-2xl text-emerald-100/70 mb-10 font-light max-w-2xl mx-auto">
            Whether your infant needs clinical-grade milk safely, or you wish to donate altruistically, our doors are open and Shariah certified.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="px-8 py-4 rounded-full bg-white text-[#1a5f7a] font-bold text-lg hover:shadow-[0_0_30px_rgba(87,204,153,0.5)] transition-all duration-300">
              Start Evaluation
            </button>
          </div>
          
          {/* API Status Badge replacing old card */}
          <div className="mt-16 inline-flex items-center gap-3 bg-white/10 border border-white/20 backdrop-blur-md py-3 px-6 rounded-full shadow-lg">
            <div className={`w-3 h-3 rounded-full ${apiStatus === 'API is working' ? 'bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,1)]' : 'bg-red-500 animate-pulse'}`}></div>
            <span className="font-medium text-emerald-50 tracking-wide text-sm uppercase">Nutrition API: {apiStatus}</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#051116] text-gray-400 pt-20 pb-10">
        <div className="max-w-[1400px] mx-auto px-6 mb-16">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <img 
                src="/images/hmmc_logo_clear.png" 
                alt="HALIMATUSSAADIA Logo" 
                className="h-12 w-auto mb-6 invert brightness-0 opacity-80"
              />
              <p className="leading-relaxed max-w-[400px] font-light">
                Providing precise, automated, Shariah-compliant human milk sharing logistics to support mothers and safeguard infant lineages.
              </p>
            </div>
            <div className="md:text-right">
              <h4 className="text-emerald-400 mb-6 text-lg font-bold tracking-wide uppercase">Contact Registry</h4>
              <ul className="space-y-4 flex flex-col md:items-end font-light">
                <li className="flex items-center gap-3">
                  <MapPin size={18} className="text-white/30" />
                  <span>123 Islamic Center, Medina Road</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={18} className="text-white/30" />
                  <span>+966 12 345 6789</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail size={18} className="text-white/30" />
                  <span>info@rahmamilk.org</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="max-w-[1400px] mx-auto px-6 text-center border-t border-white/5 pt-8 text-sm font-light">
          <p>&copy; 2026 Halimatus Saadia Mother's Milk Centre powered by AssessHub Framework.</p>
        </div>
      </footer>

    </div>
  );
};

export default Nutrition;
