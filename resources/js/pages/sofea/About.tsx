import { motion } from 'motion/react';
import { Target, Heart, Award } from 'lucide-react';
import AnimatedSection from '../../components/sofea/AnimatedSection';

export default function About() {
  return (
    <div className="overflow-hidden">
      {/* Header Section */}
      <section className="relative py-24 bg-stone-950 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1521590832167-7bfc17484d20?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-30" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <AnimatedSection>
            <h1 className="text-5xl md:text-6xl font-serif mb-6 mt-10">Mengenai Kami</h1>
            <p className="text-xl text-stone-300 max-w-2xl mx-auto font-light leading-relaxed">
              Kisah di sebalik pengalaman kecantikan premium anda.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="left">
              <div className="relative">
                <div className="absolute -inset-4 bg-amber-50 rounded-[3rem] transform -rotate-3 z-0" />
                <img
                  src="https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?q=80&w=1000&auto=format&fit=crop"
                  alt="Our Salon Story"
                  className="rounded-4xl shadow-xl relative z-10 w-full h-[500px] object-cover"
                />
              </div>
            </AnimatedSection>

            <AnimatedSection direction="up" delay={0.2}>
              <h2 className="text-4xl font-serif text-stone-900 mb-6">Cerita Kami</h2>
              <div className="space-y-6 text-stone-600 text-lg leading-relaxed">
                <p>
                  Ditubuhkan lebih sedekad yang lalu, <strong>Sofea Beauty Salon</strong> bermula dengan satu visi ringkas: untuk menyediakan perkhidmatan kecantikan berkualiti antarabangsa dengan sentuhan mesra tempatan.
                </p>
                <p>
                  Terletak di tengah-tengah kesibukan Kuala Lumpur, kami telah berkembang dari sebuah kedai kecil menjadi pusat kecantikan pilihan ramai wanita yang mengutamakan kualiti, keselesaan, dan hasil yang dijamin.
                </p>
                <p>
                  Setiap layanan kami direka khas bukan sahaja untuk menyerlahkan kecantikan fizikal, tetapi juga untuk memberi anda ruang berehat dan kembali yakin untuk menghadapi dunia.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: <Target size={32} />,
                title: 'Misi Kami',
                desc: 'Memberikan servis kecantikan terbaik bermula dari rambut sehingga ke hujung jari dengan menggunakan produk premium antarabangsa.'
              },
              {
                icon: <Heart size={32} />,
                title: 'Visi Kami',
                desc: 'Menjadi salon pilihan nombor satu di Malaysia yang dikenali kerana kualiti, konsistensi dan layanan peribadi.'
              },
              {
                icon: <Award size={32} />,
                title: 'Nilai Kami',
                desc: 'Kejujuran, profesionalisme, kebersihan dan kepuasan pelanggan adalah tunjang kekuatan kami setiap hari.'
              }
            ].map((item, index) => (
              <AnimatedSection key={index} delay={index * 0.15} direction="up">
                <div className="bg-white p-10 rounded-3xl shadow-sm border border-stone-100 text-center h-full hover:shadow-lg transition-shadow duration-300">
                  <div className="w-16 h-16 bg-amber-50 text-amber-500 rounded-full flex items-center justify-center mx-auto mb-6">
                    {item.icon}
                  </div>
                  <h3 className="text-2xl font-serif text-stone-900 mb-4">{item.title}</h3>
                  <p className="text-stone-600 leading-relaxed">{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <AnimatedSection>
              <h2 className="text-4xl font-serif text-stone-900 mb-4">Pakar Kecantikan Anda</h2>
              <p className="text-stone-600">
                Temui 4 orang stylist profesional kami yang mempunyai pengalaman dari 3 hingga 10 tahun, masing-masing dengan kepakaran unik mereka.
              </p>
            </AnimatedSection>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: 'Sofea', role: 'Pengasas & Master Stylist', exp: '10 Tahun', image: 'https://images.unsplash.com/photo-1595959183082-7b570b7e08e2?q=80&w=800&auto=format&fit=crop' },
              { name: 'Diana', role: 'Pakar Perawatan Kulit', exp: '7 Tahun', image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?q=80&w=800&auto=format&fit=crop' },
              { name: 'Sarah', role: 'Pakar Warna Kreatif', exp: '5 Tahun', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop' },
              { name: 'Aina', role: 'Seniman Kuku & Lash', exp: '3 Tahun', image: 'https://images.unsplash.com/photo-1588516903720-8ceb67f9ef84?q=80&w=800&auto=format&fit=crop' },
            ].map((member, i) => (
              <AnimatedSection key={i} delay={0.1 * i} direction="up">
                <div className="group relative overflow-hidden rounded-3xl bg-stone-100 aspect-3/4 cursor-pointer">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-stone-900/80 via-stone-900/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
                  
                  <div className="absolute bottom-0 left-0 w-full p-6 translate-y-4 transition-transform duration-300 group-hover:translate-y-0 text-white">
                    <h3 className="text-2xl font-serif font-medium mb-1">{member.name}</h3>
                    <p className="text-amber-300 text-sm mb-3">{member.role}</p>
                    <div className="h-0 opacity-0 group-hover:h-auto group-hover:opacity-100 transition-all duration-300 overflow-hidden">
                      <p className="text-stone-300 text-sm border-t border-stone-600/50 pt-3">
                        Pengalaman: {member.exp}
                      </p>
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
