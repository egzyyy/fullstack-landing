import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';

export const NutritionFAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "How does milk kinship work in Islam?",
      a: "According to Shariah, when an infant is fed milk from a woman under specific conditions (in terms of amount and age), a milk kinship (Radā'ah) is established. This creates an unmarriageable bond identical to blood relations between the child and the nursing mother's lineage. We meticulously track this to protect families."
    },
    {
      q: "Is donor milk permissible in Islam?",
      a: "Yes, utilizing donor breast milk for a medical or critical need is entirely permissible, provided that the precise identities of all parties are recorded and acknowledged by both families to respect the lineage laws governed by Islam."
    },
    {
      q: "How do you ensure medical safety alongside Shariah compliance?",
      a: "All donors undergo a comprehensive screening process akin to a blood donation center. We perform tests for HIV, Hepatitis B/C, Syphilis, and other pathogens. The milk is then pasteurized to eliminate bacteria while retaining the majority of its vital immune properties."
    },
    {
      q: "Are the services really free for families in need?",
      a: "Yes. In keeping with Islamic altruism, the milk itself is not bought or sold. Costs covering logistics, testing, and pasteurization are subsidized through generous community waqf (endowments) and charitable donations."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-[800px] mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-[#1a5f7a] tracking-tight mb-4"
          >
            Clear <span className="text-teal-400">Answers.</span>
          </motion.h2>
          <p className="text-lg text-gray-500 font-light">Resolving your most sensitive concerns with clarity.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="border border-gray-200 rounded-2xl overflow-hidden bg-white"
            >
              <button 
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full text-left px-8 py-6 flex justify-between items-center bg-transparent hover:bg-gray-50 transition-colors"
                aria-expanded={openIndex === idx}
              >
                <span className={`font-semibold text-lg transition-colors ${openIndex === idx ? 'text-[#1a5f7a]' : 'text-gray-700'}`}>
                  {faq.q}
                </span>
                <motion.div
                  animate={{ rotate: openIndex === idx ? 45 : 0 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  className={`flex items-center justify-center rounded-full p-1 ml-4 shrink-0 transition-colors ${openIndex === idx ? 'bg-[#1a5f7a] text-white' : 'bg-gray-100 text-gray-500'}`}
                >
                  <Plus className="w-5 h-5" />
                </motion.div>
              </button>

              <AnimatePresence initial={false}>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-8 pb-6 pt-0 text-gray-600 font-light leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
