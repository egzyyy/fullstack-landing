import { BrainCircuit, ShieldCheck, BarChart4, Sparkles, Eye, Lock, FileText, Cpu, Workflow, Globe } from 'lucide-react';
import AnimatedSection from '../../components/assesshub/AnimatedSection';

export default function Features() {
  const featureCategories = [
    {
      id: 'ai-grading',
      title: 'AI Auto-Grading Engine',
      icon: <BrainCircuit size={28} />,
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1000&auto=format&fit=crop',
      items: [
        { name: 'Essay Comprehension', desc: 'AI understands context, nuance, and argumentation quality' },
        { name: 'Mathematical Reasoning', desc: 'Step-by-step solution validation with partial credit logic' },
        { name: 'Multi-Language Support', desc: 'Grade submissions in Bahasa, English, Arabic, and more' },
        { name: 'Rubric Calibration', desc: 'Train the AI on your specific grading rubric for consistency' },
        { name: 'Instant Feedback Generation', desc: 'Provide personalized, constructive feedback automatically' },
      ],
    },
    {
      id: 'integrity',
      title: 'Integrity Shield',
      icon: <ShieldCheck size={28} />,
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f2?q=80&w=1000&auto=format&fit=crop',
      items: [
        { name: 'Facial Recognition Lockdown', desc: 'Biometric verification at exam start and continuous monitoring' },
        { name: 'Browser Lockdown Mode', desc: 'Prevent tab switching, copy-paste, and screen recording' },
        { name: 'Keystroke Pattern Analysis', desc: 'Detect unusual typing patterns that indicate impersonation' },
        { name: 'Plagiarism Detection', desc: 'Cross-reference submissions against global databases' },
        { name: 'Real-Time Alert System', desc: 'Instant notifications for suspicious activity to proctors' },
      ],
    },
    {
      id: 'analytics',
      title: 'Deep Analytics Dashboard',
      icon: <BarChart4 size={28} />,
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop',
      items: [
        { name: 'Predictive Performance Modelling', desc: 'Identify at-risk students before they fall behind' },
        { name: 'Knowledge Gap Mapping', desc: 'Visualize topic-level strengths and weaknesses' },
        { name: 'Cohort Comparison Reports', desc: 'Compare performance across sections, semesters, and years' },
        { name: 'Custom Exportable Reports', desc: 'Generate PDF/Excel reports for faculty meetings and accreditation' },
      ],
    },
    {
      id: 'creation',
      title: 'Generative Exam Creation',
      icon: <Sparkles size={28} />,
      image: 'https://images.unsplash.com/photo-1456406644174-8ddd4cd52a06?q=80&w=1000&auto=format&fit=crop',
      items: [
        { name: 'Syllabus-to-Exam Generator', desc: 'Upload your syllabus, get a balanced exam in seconds' },
        { name: 'Difficulty Calibration', desc: 'Automatically distribute questions across Bloom\'s Taxonomy levels' },
        { name: 'Question Variant Engine', desc: 'Generate unique variants to prevent answer sharing' },
        { name: 'Media-Rich Questions', desc: 'Support for images, audio, video, and interactive elements' },
        { name: 'Question Bank Management', desc: 'Build, tag, and organize reusable question repositories' },
      ],
    },
  ];

  return (
    <div className="overflow-hidden">
      {/* Header */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-purple-500/10 blur-[100px]" />
          <div className="absolute bottom-[-20%] right-[-10%] w-[400px] h-[400px] rounded-full bg-indigo-500/10 blur-[100px]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <AnimatedSection>
            <h1 className="text-5xl md:text-6xl font-black mb-6 mt-10">
              Platform <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 to-indigo-400">Features</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
              Every tool you need to create, deliver, monitor, and analyze assessments — powered by state-of-the-art AI.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Quick Feature Icons Bar */}
      <section className="py-8 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            {[
              { icon: <BrainCircuit size={20} />, label: 'AI Grading' },
              { icon: <Eye size={20} />, label: 'Proctoring' },
              { icon: <Lock size={20} />, label: 'Security' },
              { icon: <FileText size={20} />, label: 'Reports' },
              { icon: <Cpu size={20} />, label: 'Automation' },
              { icon: <Workflow size={20} />, label: 'Workflows' },
              { icon: <Globe size={20} />, label: 'Multi-Language' },
            ].map((item, i) => (
              <AnimatedSection key={i} delay={0.05 * i} direction="up">
                <div className="flex items-center gap-2 text-gray-500 hover:text-purple-400 transition-colors cursor-pointer group">
                  <span className="group-hover:scale-110 transition-transform">{item.icon}</span>
                  <span className="text-sm font-medium">{item.label}</span>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid — Alternating Layout like Sofea Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {featureCategories.map((category, idx) => (
              <div
                key={category.id}
                id={category.id}
                className={`flex flex-col lg:flex-row gap-12 ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
              >
                {/* Image Side */}
                <div className="w-full lg:w-5/12">
                  <AnimatedSection direction={idx % 2 === 0 ? 'left' : 'right'} className="h-full">
                    <div className="sticky top-32 rounded-3xl overflow-hidden shadow-lg shadow-purple-900/20 h-[400px] lg:h-[500px] relative border border-white/10 group">
                      <img
                        src={category.image}
                        alt={category.title}
                        className="w-full h-full object-cover opacity-70 group-hover:opacity-90 transition-opacity duration-700"
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-[#030014] via-[#030014]/40 to-transparent" />
                      <div className="absolute bottom-8 left-8 bg-black/60 backdrop-blur-xl border border-white/10 p-4 rounded-2xl flex items-center gap-4">
                        <div className="text-purple-400 bg-purple-500/10 p-3 rounded-full border border-purple-500/20">
                          {category.icon}
                        </div>
                        <h2 className="text-xl font-bold text-white">{category.title}</h2>
                      </div>
                    </div>
                  </AnimatedSection>
                </div>

                {/* List Side */}
                <div className="w-full lg:w-7/12 flex flex-col justify-center">
                  <div className="space-y-6">
                    {category.items.map((item, itemIdx) => (
                      <AnimatedSection key={itemIdx} delay={0.1 * itemIdx} direction="up">
                        <div className="group border-b border-white/5 pb-6 hover:border-purple-500/30 transition-colors">
                          <div className="flex justify-between items-baseline mb-2">
                            <h3 className="text-lg md:text-xl font-medium text-white group-hover:text-purple-400 transition-colors">
                              {item.name}
                            </h3>
                          </div>
                          {item.desc && (
                            <p className="text-sm text-gray-500 font-light mt-1">{item.desc}</p>
                          )}
                        </div>
                      </AnimatedSection>
                    ))}
                  </div>

                  <AnimatedSection delay={0.5} className="mt-12">
                    <p className="text-sm text-gray-600 italic">
                      * All features are continuously updated with the latest AI models and security protocols.
                    </p>
                  </AnimatedSection>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
