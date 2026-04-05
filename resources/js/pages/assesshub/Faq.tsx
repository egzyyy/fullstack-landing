import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import AnimatedSection from '../../components/assesshub/AnimatedSection';

type FaqItemProps = {
  question: string;
  answer: React.ReactNode;
  isOpen: boolean;
  onClick: () => void;
};

function FaqItem({ question, answer, isOpen, onClick }: FaqItemProps) {
  return (
    <div className="border-b border-white/5">
      <button
        className="w-full text-left py-6 flex justify-between items-center focus:outline-none group"
        onClick={onClick}
      >
        <span className="text-lg font-medium text-white group-hover:text-purple-400 transition-colors">
          {question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className={`shrink-0 ml-4 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
            isOpen ? 'bg-purple-500/20 text-purple-400' : 'bg-white/5 text-gray-500 group-hover:text-purple-400'
          }`}
        >
          <ChevronDown size={18} />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="pb-6 text-gray-400 leading-relaxed font-light whitespace-pre-line">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqCategories = [
    {
      title: 'Platform & Getting Started',
      items: [
        {
          q: 'How do I get started with AssessHub?',
          a: 'Simply sign up for a free trial on our platform. You\'ll get immediate access to the exam builder, AI grading engine, and basic analytics. No credit card required — upgrade anytime when you\'re ready.',
        },
        {
          q: 'What types of exams does AssessHub support?',
          a: 'AssessHub supports multiple-choice, short answer, essay, coding challenges, mathematical proofs, multimedia questions, and even interactive lab simulations. If you can think it, we can assess it.',
        },
        {
          q: 'Can I import my existing questions from other platforms?',
          a: 'Yes! We support bulk import from CSV, Excel, QTI (Moodle/Blackboard), and even plain Word documents. Our AI will automatically categorize and tag your questions during import.',
        },
        {
          q: 'Is there a limit on the number of students or exams?',
          a: 'Free plans support up to 50 students per exam. Our Professional and Enterprise plans scale to thousands of concurrent test-takers with dedicated infrastructure.',
        },
      ],
    },
    {
      title: 'AI & Security',
      items: [
        {
          q: 'How accurate is the AI grading?',
          a: 'Our AI grading engine achieves 99.7% alignment with human graders across standardized benchmarks. You can also calibrate the AI with your own rubric for even higher accuracy on your specific content.',
        },
        {
          q: 'How does the anti-cheating system work?',
          a: 'Integrity Shield uses a multi-layered approach: facial recognition verification, browser lockdown, keystroke pattern analysis, screen recording detection, and network anomaly monitoring. All data is processed locally on the student\'s device for privacy compliance.',
        },
        {
          q: 'Is student data secure and PDPA compliant?',
          a: 'Absolutely. All data is encrypted end-to-end (AES-256) and stored on Malaysian-hosted servers. We are fully compliant with PDPA, GDPR, and FERPA regulations. We never sell or share student data.',
        },
      ],
    },
    {
      title: 'Pricing & Support',
      items: [
        {
          q: 'What pricing plans are available?',
          a: 'We offer three tiers:\n• Free: Up to 50 students, basic features\n• Professional (RM199/mo): Unlimited students, AI grading, analytics\n• Enterprise: Custom pricing with dedicated support, SSO, and API access',
        },
        {
          q: 'Do you offer institutional licensing?',
          a: 'Yes! We provide volume licensing for universities and school districts. Contact our sales team for a custom quote tailored to your institution\'s size and needs.',
        },
        {
          q: 'What kind of technical support do you provide?',
          a: 'All plans include email support with 24-hour response time. Professional plans get live chat support, and Enterprise customers receive a dedicated account manager with phone access and guaranteed 2-hour SLA.',
        },
      ],
    },
  ];

  let absoluteIndex = -1;

  return (
    <div className="overflow-hidden">
      {/* Header */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ opacity: [0.1, 0.3, 0.1] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-purple-500/15 blur-[100px]"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <AnimatedSection>
            <h1 className="text-5xl md:text-6xl font-black mb-6 mt-10">
              Frequently Asked <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 to-indigo-400">Questions</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
              Everything you need to know about AssessHub. Can't find what you're looking for? Let's talk.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white/2 border border-white/10 p-8 md:p-12 rounded-3xl backdrop-blur-sm">
            {faqCategories.map((category, catIndex) => (
              <AnimatedSection key={catIndex} delay={0.1 * catIndex} direction="up" className="mb-12 last:mb-0">
                <h2 className="text-xl font-bold text-purple-400 mb-6 flex items-center">
                  <span className="w-8 h-px bg-purple-500/30 mr-4" />
                  {category.title}
                </h2>
                <div className="space-y-2">
                  {category.items.map((item) => {
                    absoluteIndex++;
                    const currIndex = absoluteIndex;
                    return (
                      <FaqItem
                        key={currIndex}
                        question={item.q}
                        answer={item.a}
                        isOpen={openIndex === currIndex}
                        onClick={() => toggleFaq(currIndex)}
                      />
                    );
                  })}
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection delay={0.5} direction="up" className="mt-16 text-center">
            <p className="text-gray-500 mb-6">Still have unanswered questions?</p>
            <Link
              to="/assesshub/contact"
              className="inline-block bg-linear-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white px-8 py-4 rounded-full text-base font-medium transition-all hover:shadow-lg hover:shadow-purple-500/25 hover:-translate-y-1 active:scale-95"
            >
              Contact Our Team
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
