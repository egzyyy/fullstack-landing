import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, BrainCircuit, ShieldCheck, BarChart4, Sparkles, Users, Clock, Zap } from 'lucide-react';
import AnimatedSection from '../../components/assesshub/AnimatedSection';

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-purple-900/40 blur-[120px]"
          />
          <motion.div
            animate={{ y: [0, 30, 0], rotate: [0, -5, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-indigo-900/30 blur-[120px]"
          />
          {/* Grid Overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-20 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-2xl">
              <AnimatedSection direction="up" delay={0.1}>
                <span className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm font-semibold tracking-wide mb-6">
                  <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
                  Next-Gen Assessment Engine
                </span>
              </AnimatedSection>

              <AnimatedSection direction="up" delay={0.2}>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.1] mb-6">
                  Revolutionize{' '}
                  <br />
                  <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 via-indigo-400 to-purple-300">
                    Digital Testing.
                  </span>
                </h1>
              </AnimatedSection>

              <AnimatedSection direction="up" delay={0.3}>
                <p className="text-lg text-gray-400 mb-8 leading-relaxed max-w-xl font-light">
                  Deploy AI-driven exams, monitor real-time integrity, and analyze student performance with holographic precision. AssessHub transforms education from the ground up.
                </p>
              </AnimatedSection>

              <AnimatedSection direction="up" delay={0.4} className="flex flex-wrap gap-4">
                <Link
                  to="/assesshub/contact"
                  className="bg-linear-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white px-8 py-4 rounded-full text-base font-medium transition-all hover:shadow-xl hover:shadow-purple-500/25 hover:-translate-y-1 active:scale-95 flex items-center"
                >
                  Launch Platform
                  <ArrowRight size={18} className="ml-2" />
                </Link>
                <Link
                  to="/assesshub/features"
                  className="bg-white/5 hover:bg-white/10 text-white border border-white/10 px-8 py-4 rounded-full text-base font-medium transition-all hover:shadow-md active:scale-95 backdrop-blur-md"
                >
                  Explore Features
                </Link>
              </AnimatedSection>
            </div>

            <div className="relative hidden lg:block h-[600px]">
              <AnimatedSection direction="left" delay={0.3} className="absolute inset-0">
                <div className="w-full h-full rounded-3xl overflow-hidden shadow-2xl shadow-purple-900/30 relative border border-white/10">
                  <img
                    src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1974&auto=format&fit=crop"
                    alt="Digital Assessment Platform"
                    className="w-full h-full object-cover opacity-80"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-[#030014] via-[#030014]/40 to-transparent" />
                </div>
              </AnimatedSection>

              {/* Floating Badge - Top Left */}
              <AnimatedSection delay={0.6} className="absolute -top-4 -left-6 bg-black/60 backdrop-blur-xl border border-white/10 p-4 rounded-2xl shadow-2xl flex items-center gap-4">
                <div className="w-12 h-12 bg-emerald-500/20 rounded-full flex items-center justify-center border border-emerald-500/30">
                  <ShieldCheck className="text-emerald-400" size={24} />
                </div>
                <div>
                  <p className="text-white text-sm font-bold">Anti-Cheating Active</p>
                  <p className="text-emerald-400 text-xs font-mono">Integrity: 100%</p>
                </div>
              </AnimatedSection>

              {/* Floating Badge - Bottom Right */}
              <AnimatedSection delay={0.8} className="absolute -bottom-4 -right-4 bg-black/60 backdrop-blur-xl border border-white/10 p-4 rounded-2xl shadow-2xl flex items-center gap-4">
                <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center border border-purple-500/30">
                  <BrainCircuit className="text-purple-400" size={24} />
                </div>
                <div>
                  <p className="text-white text-sm font-bold">AI Grading Active</p>
                  <p className="text-purple-400 text-xs font-mono">Processing: 12ms</p>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services / Core Features */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-linear-to-b from-transparent via-purple-900/5 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <AnimatedSection>
              <h2 className="text-3xl md:text-4xl font-black mb-4">
                Core <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 to-indigo-400">Capabilities</span>
              </h2>
              <p className="text-gray-400 font-light">
                Powerful tools designed to transform every aspect of academic assessment and evaluation.
              </p>
            </AnimatedSection>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <BrainCircuit size={32} />,
                title: 'AI Auto-Grading',
                desc: 'Intelligent grading engine that understands context, nuance, and complex reasoning patterns.',
                link: '/assesshub/features',
                image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800&auto=format&fit=crop',
              },
              {
                icon: <ShieldCheck size={32} />,
                title: 'Integrity Shield',
                desc: 'Advanced biometric monitoring and behaviour analysis to prevent academic dishonesty.',
                link: '/assesshub/features',
                image: 'https://images.unsplash.com/photo-1563986768609-322da13575f2?q=80&w=800&auto=format&fit=crop',
              },
              {
                icon: <BarChart4 size={32} />,
                title: 'Deep Analytics',
                desc: 'Predictive insights that identify knowledge gaps and map personalized learning trajectories.',
                link: '/assesshub/features',
                image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop',
              },
            ].map((service, index) => (
              <AnimatedSection key={index} delay={0.1 * index} direction="up">
                <Link
                  to={service.link}
                  className="group block h-full rounded-2xl overflow-hidden bg-white/2 border border-white/10 transition-all hover:shadow-xl hover:shadow-purple-500/10 hover:-translate-y-1 hover:border-purple-500/30"
                >
                  <div className="h-48 overflow-hidden relative">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-70 group-hover:opacity-90"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-[#030014] to-transparent" />
                  </div>
                  <div className="p-8">
                    <div className="text-purple-400 mb-4 transition-transform group-hover:scale-110 origin-left">
                      {service.icon}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                    <p className="text-gray-400 mb-6 font-light">{service.desc}</p>
                    <span className="text-purple-400 font-medium flex items-center text-sm group-hover:text-purple-300 transition-colors">
                      Learn More <ArrowRight size={16} className="ml-1 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-r from-purple-900/20 via-indigo-900/20 to-purple-900/20" />
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
          className="absolute -right-[20%] -top-[50%] w-[800px] h-[800px] rounded-full border border-purple-500/10 opacity-30 pointer-events-none"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-white/10">
            {[
              { num: '50K+', label: 'Students Assessed', icon: <Users size={20} /> },
              { num: '12K+', label: 'Exams Created', icon: <Sparkles size={20} /> },
              { num: '99.7%', label: 'AI Accuracy', icon: <Zap size={20} /> },
              { num: '99.9%', label: 'Platform Uptime', icon: <Clock size={20} /> },
            ].map((stat, i) => (
              <AnimatedSection key={i} delay={0.1 * i} direction="up" className="px-4">
                <div className="text-purple-400 mb-3 flex justify-center">{stat.icon}</div>
                <div className="text-4xl md:text-5xl font-black text-white mb-2">{stat.num}</div>
                <div className="text-gray-500 text-sm uppercase tracking-wider">{stat.label}</div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="right">
              <h2 className="text-3xl md:text-4xl font-black mb-6">
                What <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 to-indigo-400">Educators</span> Say
              </h2>
              <p className="text-gray-400 mb-8 max-w-md leading-relaxed font-light">
                Trusted by universities and institutions worldwide. See why educators are switching to AssessHub for their digital assessment needs.
              </p>
              <div className="flex gap-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className={`w-12 h-1 rounded-full ${i === 1 ? 'bg-purple-500' : 'bg-white/10'}`} />
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="bg-white/3 border border-white/10 p-10 rounded-3xl relative backdrop-blur-sm">
                <div className="text-purple-400/30 mb-6">
                  <svg width="45" height="36" viewBox="0 0 45 36" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <path d="M13.5 0C6.04416 0 0 6.04416 0 13.5V36H18V13.5H9C9 8.52946 13.0295 4.5 18 4.5V0H13.5ZM40.5 0C33.0442 0 27 6.04416 27 13.5V36H45V13.5H36C36 8.52946 40.0295 4.5 45 4.5V0H40.5Z" />
                  </svg>
                </div>
                <p className="text-xl text-gray-300 italic mb-8 leading-relaxed font-light">
                  "AssessHub has completely transformed how we handle examinations. The AI grading saves our faculty 80% of their time, and the anti-cheating system gives us total confidence in exam integrity."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-purple-500/20 rounded-full overflow-hidden border border-purple-500/30">
                    <img src="https://ui-avatars.com/api/?name=Dr+Aminah&background=7c3aed&color=fff" alt="Dr. Aminah" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">Dr. Aminah Razak</h4>
                    <p className="text-sm text-gray-500">Dean of Engineering, UPM</p>
                  </div>
                  <div className="ml-auto flex gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} size={14} fill="currentColor" className="text-amber-400" />
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-purple-900/30 via-[#030014] to-indigo-900/30" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-10" />
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <AnimatedSection>
            <h2 className="text-4xl md:text-5xl font-black mb-6">
              Ready to <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 to-indigo-400">Transform</span> Assessment?
            </h2>
            <p className="text-lg text-gray-400 mb-10 max-w-2xl mx-auto font-light">
              Join thousands of educators who have already upgraded their assessment workflow. Start with a free trial — no credit card required.
            </p>
            <Link
              to="/assesshub/contact"
              className="inline-block bg-linear-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white px-10 py-5 rounded-full text-lg font-medium transition-all hover:shadow-2xl hover:shadow-purple-500/25 hover:-translate-y-1 active:scale-95"
            >
              Start Free Trial
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
