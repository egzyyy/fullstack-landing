import React from 'react';
import { Navbar } from '../components/landing/Navbar';
import { HeroParallax } from '../components/landing/HeroParallax';
import { HeroClean } from '../components/landing/HeroClean';
import { Hero } from '../components/landing/Hero';
import { AboutSystem } from '../components/landing/AboutSystem';
import { AnimatedStats } from '../components/landing/AnimatedStats';
import { HowItWorks } from '../components/landing/HowItWorks';
import { WhoIsItFor } from '../components/landing/WhoIsItFor';
import { FAQ } from '../components/landing/FAQ';
import { Contact } from '../components/landing/Contact';
import { Footer } from '../components/landing/Footer';

function IHadir() {
  return (
    <div className="min-h-screen bg-[#050505] font-sans text-gray-900">
      <Navbar />
      <HeroParallax />
      <div className="bg-white">
        <Hero />
        <AboutSystem />
        <AnimatedStats />
        <HowItWorks />
        <WhoIsItFor />
        <FAQ />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}

export default IHadir;
