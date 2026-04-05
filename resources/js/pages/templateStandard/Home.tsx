import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Star } from 'lucide-react';
import { Reveal, Placeholder, SectionLabel } from '../../components/template/TemplateHelpers';

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* ═══ SECTION 1: HERO ═══ */}
      <section className="relative min-h-[90vh] flex items-center bg-neutral-50 overflow-hidden">
        {/* Background blobs */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-neutral-200/60 blur-3xl"
          />
          <motion.div
            animate={{ y: [0, 30, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-neutral-100/80 blur-3xl"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-20 pb-16">
          <SectionLabel number={1} title="Hero" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-2xl">
              <Reveal delay={0.1}>
                <Placeholder label="Badge / Tagline" className="w-fit mb-6 !p-2 !px-4" />
              </Reveal>
              <Reveal delay={0.15}>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
                  Main Headline<br />
                  <span className="text-neutral-300">Accent Text</span>
                </h1>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="text-lg text-neutral-500 mb-8 leading-relaxed max-w-xl">
                  Supporting paragraph — value proposition in 2-3 sentences. Describe what makes you unique and why visitors should care.
                </p>
              </Reveal>
              <Reveal delay={0.25} className="flex flex-wrap gap-4">
                <span className="bg-black text-white px-8 py-4 rounded-full text-base font-medium flex items-center cursor-pointer hover:bg-neutral-800 transition-all hover:shadow-lg hover:-translate-y-0.5">
                  Primary CTA <ArrowRight size={18} className="ml-2" />
                </span>
                <Link
                  to="/sofea/templateStandard/services"
                  className="bg-white text-black border-2 border-neutral-200 px-8 py-4 rounded-full text-base font-medium hover:border-black transition-all"
                >
                  Secondary CTA
                </Link>
              </Reveal>
            </div>

            <div className="relative hidden lg:block h-[600px]">
              <Reveal direction="left" delay={0.2} className="absolute inset-0">
                <Placeholder label="Hero Image" className="!h-full !rounded-3xl" />
              </Reveal>
              <Reveal delay={0.5} className="absolute -bottom-6 -left-6 bg-white p-5 rounded-2xl shadow-xl flex items-center gap-4 border border-neutral-100">
                <div className="w-12 h-12 bg-neutral-100 rounded-full flex items-center justify-center">
                  <Star size={20} />
                </div>
                <div>
                  <p className="font-bold text-sm">Social Proof</p>
                  <p className="text-neutral-400 text-xs">e.g. rating, reviews</p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ SECTION 2: FEATURED SERVICES ═══ */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionLabel number={2} title="Featured Services / Features" />
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Section Heading</h2>
              <p className="text-neutral-500">Sub-description about what this section covers.</p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <Reveal key={i} delay={0.1 * i} direction="up">
                <Link to="/sofea/templateStandard/services" className="group block h-full rounded-2xl overflow-hidden bg-neutral-50 border-2 border-neutral-100 transition-all hover:border-black hover:shadow-lg hover:-translate-y-1">
                  <Placeholder label={`Image ${i}`} className="h-48 !rounded-none !border-0 !border-b-2" />
                  <div className="p-8">
                    <Placeholder label="Icon" className="w-10 h-10 mb-4 !rounded-lg !p-0" />
                    <h3 className="text-xl font-bold mb-2">Feature Title {i}</h3>
                    <p className="text-neutral-500 mb-6 text-sm">Short description of this service or feature.</p>
                    <span className="text-black font-medium flex items-center text-sm group-hover:gap-2 transition-all">
                      View Details <ArrowRight size={16} className="ml-1 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ SECTION 3: STATISTICS ═══ */}
      <section className="py-20 bg-black text-white relative overflow-hidden">
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
          className="absolute -right-[20%] -top-[50%] w-[800px] h-[800px] rounded-full border border-neutral-800/50 opacity-20 pointer-events-none"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionLabel number={3} title="Statistics / Social Proof" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-neutral-800">
            {[
              { num: '00+', label: 'Stat Label One' },
              { num: '0k+', label: 'Stat Label Two' },
              { num: '00', label: 'Stat Label Three' },
              { num: '00+', label: 'Stat Label Four' },
            ].map((stat, i) => (
              <Reveal key={i} delay={0.1 * i} direction="up" className="px-4">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.num}</div>
                <div className="text-neutral-500 text-xs uppercase tracking-[0.15em]">{stat.label}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ SECTION 4: TESTIMONIAL ═══ */}
      <section className="py-24 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionLabel number={4} title="Testimonial" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <Reveal direction="right">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">What Clients Say</h2>
              <p className="text-neutral-500 mb-8 max-w-md leading-relaxed">
                Brief intro about customer satisfaction and trust. This builds credibility.
              </p>
              <div className="flex gap-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className={`w-12 h-1 rounded-full ${i === 1 ? 'bg-black' : 'bg-neutral-200'}`} />
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="bg-white p-10 rounded-3xl shadow-lg border border-neutral-100">
                <div className="text-neutral-200 mb-6">
                  <svg width="40" height="32" viewBox="0 0 45 36" fill="currentColor">
                    <path d="M13.5 0C6.04416 0 0 6.04416 0 13.5V36H18V13.5H9C9 8.52946 13.0295 4.5 18 4.5V0H13.5ZM40.5 0C33.0442 0 27 6.04416 27 13.5V36H45V13.5H36C36 8.52946 40.0295 4.5 45 4.5V0H40.5Z" />
                  </svg>
                </div>
                <p className="text-xl text-neutral-700 italic mb-8 leading-relaxed">
                  "Customer testimonial quote goes here. Keep it authentic, specific, and result-oriented."
                </p>
                <div className="flex items-center gap-4">
                  <Placeholder label="Ava" className="w-12 h-12 !rounded-full !p-0 shrink-0" />
                  <div>
                    <h4 className="font-bold">Customer Name</h4>
                    <p className="text-sm text-neutral-400">Role / Label</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══ SECTION 5: CTA ═══ */}
      <section className="py-24 relative overflow-hidden bg-neutral-100">
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <SectionLabel number={5} title="Call-to-Action" />
          <Reveal>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Closing CTA Headline</h2>
            <p className="text-lg text-neutral-500 mb-10 max-w-2xl mx-auto">
              Final persuasive message. Keep it urgent and benefit-focused. Encourage the visitor to take action now.
            </p>
            <span className="inline-block bg-black text-white px-10 py-5 rounded-full text-lg font-medium cursor-pointer hover:bg-neutral-800 transition-all hover:shadow-xl hover:-translate-y-0.5">
              Final CTA Button
            </span>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
