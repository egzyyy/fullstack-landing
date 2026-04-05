import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { Reveal, SectionLabel, PageHeader } from '../../components/template/TemplateHelpers';

function FaqItem({ question, answer, isOpen, onClick }: { question: string; answer: string; isOpen: boolean; onClick: () => void }) {
  return (
    <div className="border-b border-neutral-100 last:border-b-0">
      <button className="w-full text-left py-5 flex justify-between items-center focus:outline-none group" onClick={onClick}>
        <span className="text-base font-medium text-neutral-800 group-hover:text-black transition-colors">{question}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="text-neutral-300 group-hover:text-black shrink-0 ml-4"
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
            <p className="pb-5 text-neutral-500 leading-relaxed text-sm">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqCategories = [
    {
      title: 'Category 1',
      items: [
        { q: 'First question goes here?', a: 'Answer providing clear, concise information that addresses the question directly.' },
        { q: 'Second question about the topic?', a: 'Another helpful answer. Be specific and anticipate follow-up questions.' },
        { q: 'Third relevant question?', a: 'Detailed answer. Can include multiple points if needed for clarity.' },
      ],
    },
    {
      title: 'Category 2',
      items: [
        { q: 'Question from another category?', a: 'Answer that helps the visitor. Group questions logically by topic.' },
        { q: 'Another common question here?', a: 'Provide practical, actionable answers. Include specifics when possible.' },
      ],
    },
    {
      title: 'Category 3',
      items: [
        { q: 'Question about operations or logistics?', a: 'Answer with specific details — hours, locations, processes, etc.' },
        { q: 'Final example question?', a: 'Last answer in this category. Keep tone consistent throughout.' },
      ],
    },
  ];

  let absoluteIndex = -1;

  return (
    <div className="overflow-hidden bg-neutral-50 min-h-screen">
      {/* ═══ PAGE HEADER ═══ */}
      <PageHeader title="FAQ Page" subtitle="Dark header with animated glow background. Grouped accordion layout below." />

      {/* ═══ FAQ CONTENT ═══ */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionLabel number={1} title="Grouped Accordion" />

          <Reveal delay={0.1}>
            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border-2 border-neutral-100">
              {faqCategories.map((category, catIndex) => (
                <Reveal key={catIndex} delay={0.1 * catIndex} direction="up" className="mb-10 last:mb-0">
                  <h2 className="text-sm font-mono uppercase tracking-[0.15em] text-neutral-400 mb-6 flex items-center">
                    <span className="w-6 h-px bg-neutral-300 mr-3" />
                    {category.title}
                  </h2>
                  <div>
                    {category.items.map((item) => {
                      absoluteIndex++;
                      const currIndex = absoluteIndex;
                      return (
                        <FaqItem
                          key={currIndex}
                          question={item.q}
                          answer={item.a}
                          isOpen={openIndex === currIndex}
                          onClick={() => setOpenIndex(openIndex === currIndex ? null : currIndex)}
                        />
                      );
                    })}
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.3} direction="up" className="mt-16 text-center">
            <p className="text-neutral-400 text-sm mb-4">Still have questions?</p>
            <span className="inline-block bg-black text-white px-8 py-4 rounded-full text-base font-medium cursor-pointer hover:bg-neutral-800 transition-all hover:shadow-lg hover:-translate-y-0.5">
              Contact CTA
            </span>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
