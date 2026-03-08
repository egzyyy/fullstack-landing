import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, HelpCircle } from 'lucide-react';

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}

const FAQItem = ({ question, answer, isOpen, onClick }: FAQItemProps) => {
  return (
    <div className="border border-white/40 rounded-xl overflow-hidden bg-white/90 backdrop-blur-md mb-4 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 relative z-20">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
      >
        <span className="text-lg font-bold text-[#1c3068] pr-4">{question}</span>
        <div className={`p-2 rounded-full transition-all duration-300 ${isOpen ? 'bg-[#c53336] text-white rotate-180' : 'bg-gray-100 text-gray-500 hover:bg-gray-200 shrink-0'}`}>
           {isOpen ? <Minus size={20} /> : <Plus size={20} />}
        </div>
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-6 pb-6 text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "What happens if a student loses their QR code?",
      answer: "Don't worry! If a student loses their ID card or QR code, administrators can instantly generate a new one from the system. The old code will be deactivated to prevent misuse, ensuring the security of the student's identity."
    },
    {
      question: "Is the data secure and private?",
      answer: "Yes, absolutely. We prioritize data security and privacy. All attendance data is encrypted and stored on secure servers. Only authorized personnel (teachers, admins) and parents with valid credentials can access the relevant information."
    },
    {
      question: "Can I use this on a smartphone or only on a desktop?",
      answer: "I-HADIR is fully responsive and works on all devices. There is a web portal for desktop use, perfect for detailed reports, and a mobile-optimized interface for smartphones, allowing parents to check status on the go."
    },
    {
      question: "How reliable is the QR scanning process?",
      answer: "The scanning process is extremely fast and reliable, taking less than a second per student. It works even with slightly damaged codes, ensuring smooth entry flow during peak morning hours."
    }
  ];

  return (
    <section className="py-32 bg-[#f4f6fa] relative overflow-hidden min-h-[900px] flex items-center">
      
      {/* Animated Characters */}
      
      {/* Left Girl */}
      <motion.img 
        src="/images/faq/girl.png" 
        alt="Student wondering"
        className="absolute left-0 bottom-0 min-w-[200px] w-auto h-[70%] md:h-[85%] max-h-[700px] object-contain object-bottom-left pointer-events-none z-0 origin-bottom"
        initial={{ opacity: 0, x: "27vw", scale: 1.45 }}
        whileInView={{ 
          opacity: [0, 1, 1, 0.4], 
          x: ["27vw", "27vw", "-15vw", "-15vw"], 
          scale: [1.45, 1.45, 1.15, 1.15] 
        }}
        transition={{ duration: 3, times: [0, 0.2, 0.7, 1], ease: "easeInOut" }}
        viewport={{ once: true, margin: "-100px" }}
      />
      
      {/* Right Man (Flipped horizontally via scaleX: -1) */}
      <motion.img 
        src="/images/faq/man.png" 
        alt="Parent thinking"
        className="absolute right-0 bottom-0 min-w-[200px] w-auto h-[70%] md:h-[85%] max-h-[700px] object-contain object-bottom-right pointer-events-none z-0 origin-bottom"
        style={{ WebkitMaskImage: 'linear-gradient(to left, transparent 0%, black 20%)', maskImage: 'linear-gradient(to left, transparent 0%, black 20%)' }}
        initial={{ opacity: 0, x: "-27vw", scaleX: -1.45, scaleY: 1.45 }}
        whileInView={{ 
          opacity: [0, 1, 1, 0.4], 
          x: ["-27vw", "-27vw", "-2vw", "-2vw"], 
          scaleX: [-1.45, -1.45, -1.15, -1.15],
          scaleY: [1.45, 1.45, 1.15, 1.15] 
        }}
        transition={{ duration: 3, times: [0, 0.2, 0.7, 1], ease: "easeInOut" }}
        viewport={{ once: true, margin: "-100px" }}
      />

      {/* Main Content Area */}
      <div className="max-w-3xl w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-16">
        
        {/* Animated Container covering the FAQ content */}
        <motion.div 
          initial={{ opacity: 0, y: 60, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 2.1, duration: 0.8, type: "spring", bounce: 0.3 }}
          viewport={{ once: true, margin: "-100px" }}
          className="bg-white/40 md:bg-white/60 backdrop-blur-xl rounded-3xl p-6 md:p-10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border border-white"
        >
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 bg-[#1c3068]/10 text-[#1c3068] px-4 py-2 rounded-full font-bold text-sm mb-4">
              <HelpCircle size={18} />
              <span>Common Questions</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-[#1c3068] tracking-tight">Got Questions?</h2>
            <p className="text-gray-600 mt-4 text-lg">
              We've got answers. If you don't find what you're looking for, feel free to reach out to our team.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === index}
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
