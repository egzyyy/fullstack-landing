import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import AnimatedSection from '../../components/sofea/AnimatedSection';

type FaqItemProps = {
  question: string;
  answer: React.ReactNode;
  isOpen: boolean;
  onClick: () => void;
};

function FaqItem({ question, answer, isOpen, onClick }: FaqItemProps) {
  return (
    <div className="border-b border-stone-200">
      <button
        className="w-full text-left py-6 flex justify-between items-center focus:outline-none group"
        onClick={onClick}
      >
        <span className="text-lg font-medium text-stone-900 group-hover:text-amber-500 transition-colors">
          {question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="text-stone-400 group-hover:text-amber-400"
        >
          <ChevronDown size={20} />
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
            <div className="pb-6 text-stone-600 leading-relaxed whitespace-pre-line">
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
      title: 'Temujanji & Booking',
      items: [
        { q: 'Macam mana nak buat appointment?', a: 'Boleh buat appointment melalui WhatsApp/Telefon di 012-345 6789 atau walk-in. Tapi kami sangat galakkan appointment terutama untuk hujung minggu.' },
        { q: 'Berapa awal kena book appointment?', a: 'Kami syorkan book sekurang-kurangnya 1-2 hari awal. Untuk servis premium seperti rebonding, colouring, atau bridal, sila book 3-5 hari awal.' },
        { q: 'Boleh cancel atau reschedule appointment?', a: 'Ya, boleh! Sila inform kami sekurang-kurangnya 24 jam sebelum appointment anda.' },
        { q: 'Ada deposit untuk booking?', a: 'Untuk servis biasa tiada. Untuk servis premium (Rebonding, Keratin, Bridal package), deposit RM50 diperlukan untuk confirm slot.' },
      ]
    },
    {
      title: 'Produk & Polisi',
      items: [
        { q: 'Korang guna produk brand apa?', a: 'Kami menggunakan produk professional antarabangsa berkualiti tinggi seperti L\'Oréal Professionnel, Wella, dan Schwarzkopf. Semua mendapat kelulusan KKM.' },
        { q: 'Sesuai tak untuk semua jenis rambut?', a: 'Ya! Stylist kami berpengalaman mengendalikan semua jenis rambut — lurus, berombak, kerinting, tebal, nipis, mahupun yang telah di-treat. Kami sediakan konsultasi percuma sebelum servis.' },
        { q: 'Ada servis untuk lelaki tak?', a: 'Servis rambut asas (potong, cuci, blow) disediakan untuk lelaki. Untuk servis facial & nail buat masa ini fokus kepada wanita.' },
      ]
    },
    {
      title: 'Operasi & Lokasi',
      items: [
        { q: 'Di mana lokasi salon korang?', a: '📍 No. 12, Jalan Chow Kit, 50350 Kuala Lumpur (Bersebelahan 7-Eleven Chow Kit). Berdekatan LRT Chow Kit (5 minit jalan kaki).' },
        { q: 'Ada parking tak dekat salon?', a: 'Ada! Parking percuma disediakan di belakang bangunan untuk pelanggan. Jika penuh, ada parking roadside berbayar dalam jarak 2 minit jalan kaki.' },
        { q: 'Apa waktu operasi korang?', a: 'Isnin - Jumaat: 10am - 8pm\nSabtu: 9am - 9pm\nAhad: 11am - 6pm' },
      ]
    }
  ];

  let absoluteIndex = -1;

  return (
    <div className="overflow-hidden bg-stone-50 min-h-screen">
      {/* Header */}
      <section className="bg-stone-900 text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-stone-900 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ opacity: [0.1, 0.3, 0.1] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-amber-500/20 blur-[100px]"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <AnimatedSection>
            <h1 className="text-5xl md:text-6xl font-serif mb-6 mt-10">Soalan Lazim (FAQ)</h1>
            <p className="text-xl text-stone-300 max-w-2xl mx-auto font-light leading-relaxed">
              Punya persoalan? Kami sedia membantu. Lihat jawapan untuk soalan yang kerap ditanya oleh pelanggan kami.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white p-8 md:p-12 rounded-4xl shadow-xl shadow-stone-200/50 border border-stone-100">
            {faqCategories.map((category, catIndex) => (
              <AnimatedSection key={catIndex} delay={0.1 * catIndex} direction="up" className="mb-12 last:mb-0">
                <h2 className="text-2xl font-serif text-amber-500 mb-6 flex items-center">
                  <span className="w-8 h-px bg-amber-200 mr-4"></span>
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
             <p className="text-stone-600 mb-6">Masih ada persoalan yang belum terjawab?</p>
             <a
                href="https://wa.me/60123456789"
                target="_blank"
                rel="noreferrer"
                className="inline-block bg-stone-900 hover:bg-stone-800 text-white px-8 py-4 rounded-full text-base font-medium transition-all hover:shadow-lg hover:-translate-y-1 active:scale-95"
              >
                Chat di WhatsApp
              </a>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
