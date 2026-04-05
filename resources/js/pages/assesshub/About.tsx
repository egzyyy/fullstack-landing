import { motion } from 'motion/react';
import { Target, Heart, Award, Code, Shield, Lightbulb } from 'lucide-react';
import AnimatedSection from '../../components/assesshub/AnimatedSection';

export default function About() {
  return (
    <div className="overflow-hidden">
      {/* Header Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-15" />
        <div className="absolute inset-0 bg-linear-to-b from-[#030014] via-transparent to-[#030014]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <AnimatedSection>
            <h1 className="text-5xl md:text-6xl font-black mb-6 mt-10">
              About <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 to-indigo-400">AssessHub</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
              The story behind the platform that's transforming digital education.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="left">
              <div className="relative">
                <div className="absolute -inset-4 bg-purple-500/5 rounded-[3rem] transform -rotate-3 z-0 border border-purple-500/10" />
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1000&auto=format&fit=crop"
                  alt="Our Team Collaborating"
                  className="rounded-3xl shadow-xl relative z-10 w-full h-[500px] object-cover border border-white/10"
                />
              </div>
            </AnimatedSection>

            <AnimatedSection direction="up" delay={0.2}>
              <h2 className="text-4xl font-black mb-6">Our Story</h2>
              <div className="space-y-6 text-gray-400 text-lg leading-relaxed font-light">
                <p>
                  Founded by a team of <strong className="text-white font-medium">educators and engineers</strong>, AssessHub was born from a simple frustration: the traditional exam process was broken. Hours spent on grading, concerns about integrity, and zero data-driven insights.
                </p>
                <p>
                  We set out to build a platform that leverages cutting-edge AI to automate the tedious, protect the serious, and illuminate the invisible. Today, AssessHub serves universities across <strong className="text-white font-medium">Southeast Asia</strong> and beyond.
                </p>
                <p>
                  Our mission is clear: <strong className="text-purple-400 font-medium">make assessment smarter, faster, and fairer</strong> — for both educators and students.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-linear-to-b from-transparent via-purple-900/5 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Target size={32} />,
                title: 'Our Mission',
                desc: 'To empower educators with AI-driven tools that eliminate manual grading, protect integrity, and unlock deep learning analytics.',
                color: 'purple',
              },
              {
                icon: <Heart size={32} />,
                title: 'Our Vision',
                desc: 'To become the world\'s most trusted assessment platform — where every exam is fair, every grade is accurate, and every student thrives.',
                color: 'indigo',
              },
              {
                icon: <Award size={32} />,
                title: 'Our Values',
                desc: 'Integrity, innovation, inclusivity, and excellence. These principles guide every feature we build and every decision we make.',
                color: 'violet',
              },
            ].map((item, index) => (
              <AnimatedSection key={index} delay={index * 0.15} direction="up">
                <div className="bg-white/2 border border-white/10 p-10 rounded-3xl text-center h-full hover:border-purple-500/30 hover:shadow-lg hover:shadow-purple-900/20 transition-all duration-300 group">
                  <div className="w-16 h-16 bg-purple-500/10 text-purple-400 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-purple-500/20 group-hover:scale-110 transition-all">
                    {item.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                  <p className="text-gray-400 leading-relaxed font-light">{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <AnimatedSection>
              <h2 className="text-4xl font-black mb-4">
                The <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 to-indigo-400">Team</span>
              </h2>
              <p className="text-gray-400 font-light">
                A passionate group of engineers, designers, and educators building the future of assessment.
              </p>
            </AnimatedSection>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                name: 'Ariff Danial',
                role: 'Founder & Lead Engineer',
                exp: 'AI / Full-Stack',
                image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop',
                icon: <Code size={16} />,
              },
              {
                name: 'Dr. Farah Izzati',
                role: 'Head of AI Research',
                exp: 'NLP / ML',
                image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=800&auto=format&fit=crop',
                icon: <Lightbulb size={16} />,
              },
              {
                name: 'Ahmad Zulkifli',
                role: 'Security Architect',
                exp: 'Cybersecurity',
                image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=800&auto=format&fit=crop',
                icon: <Shield size={16} />,
              },
              {
                name: 'Nur Aisyah',
                role: 'UX Director',
                exp: 'Design / Research',
                image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=800&auto=format&fit=crop',
                icon: <Heart size={16} />,
              },
            ].map((member, i) => (
              <AnimatedSection key={i} delay={0.1 * i} direction="up">
                <div className="group relative overflow-hidden rounded-3xl bg-white/2 border border-white/10 aspect-3/4 cursor-pointer hover:border-purple-500/30 transition-colors">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-[#030014] via-[#030014]/30 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />

                  <div className="absolute bottom-0 left-0 w-full p-6 translate-y-4 transition-transform duration-300 group-hover:translate-y-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-purple-400">{member.icon}</span>
                      <p className="text-purple-400 text-xs font-mono uppercase tracking-wider">{member.exp}</p>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-1">{member.name}</h3>
                    <p className="text-gray-400 text-sm">{member.role}</p>
                    <div className="h-0 opacity-0 group-hover:h-auto group-hover:opacity-100 transition-all duration-300 overflow-hidden">
                      <div className="h-px bg-white/10 my-3" />
                      <p className="text-gray-500 text-xs">Specialization: {member.exp}</p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
