import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Scissors, Sparkles, Smile } from 'lucide-react';
import AnimatedSection from '../../components/sofea/AnimatedSection';

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-stone-100 overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-amber-200/40 blur-3xl"
          />
          <motion.div
            animate={{ y: [0, 30, 0], rotate: [0, -5, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-stone-200/60 blur-3xl"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-20 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-2xl">
              <AnimatedSection direction="up" delay={0.1}>
                <span className="inline-block py-1 px-3 rounded-full bg-amber-100 text-amber-800 text-sm font-medium tracking-wide mb-6">
                  ✨ Sofea Beauty Salon Kuala Lumpur
                </span>
              </AnimatedSection>
              
              <AnimatedSection direction="up" delay={0.2}>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif tracking-tight text-stone-900 leading-[1.1] mb-6">
                  Keanggunan & Kecantikan, <br />
                  <span className="text-amber-400 italic">Ditakrifkan Semula.</span>
                </h1>
              </AnimatedSection>
              
              <AnimatedSection direction="up" delay={0.3}>
                <p className="text-lg text-stone-600 mb-8 leading-relaxed max-w-xl">
                  Alami layanan kecantikan premium yang mengubah penampilan dan membina keyakinan diri anda. Dari penjagaan rambut hingga kuku, kami menyediakan semuanya untuk anda.
                </p>
              </AnimatedSection>

              <AnimatedSection direction="up" delay={0.4} className="flex flex-wrap gap-4">
                <a
                  href="https://wa.me/60123456789"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-stone-900 hover:bg-stone-800 text-white px-8 py-4 rounded-full text-base font-medium transition-all hover:shadow-xl hover:-translate-y-1 active:scale-95 flex items-center"
                >
                  Tempah Janji Temu
                  <ArrowRight size={18} className="ml-2" />
                </a>
                <Link
                  to="/sofea/services"
                  className="bg-white hover:bg-stone-50 text-stone-900 border border-stone-200 px-8 py-4 rounded-full text-base font-medium transition-all hover:shadow-md active:scale-95"
                >
                  Lihat Servis
                </Link>
              </AnimatedSection>
            </div>

            <div className="relative hidden lg:block h-[600px]">
              <AnimatedSection direction="left" delay={0.3} className="absolute inset-0">
                <div className="w-full h-full rounded-4xl overflow-hidden shadow-2xl relative">
                  <img
                    src="https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1974&auto=format&fit=crop"
                    alt="Salon Interior"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-stone-900/40 to-transparent" />
                </div>
              </AnimatedSection>
              
              {/* Floating Badge */}
              <AnimatedSection delay={0.6} className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl flex items-center gap-4">
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center text-amber-500">
                  <Star fill="currentColor" size={24} />
                </div>
                <div>
                  <p className="text-stone-900 font-bold text-lg">4.9/5 Rating</p>
                  <p className="text-stone-500 text-sm">Dari 500+ Pelanggan</p>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <AnimatedSection>
              <h2 className="text-3xl md:text-4xl font-serif text-stone-900 mb-4">Servis Utama Kami</h2>
              <p className="text-stone-600">
                Kami menawarkan pelbagai rawatan khusus yang direka untuk menyerlahkan kecantikan semula jadi anda.
              </p>
            </AnimatedSection>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Scissors size={32} />,
                title: 'Penjagaan Rambut',
                desc: 'Potongan, warna, dan rawatan premium menggunakan produk L\'Oréal & Wella.',
                link: '/sofea/services#hair',
                image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=800&auto=format&fit=crop'
              },
              {
                icon: <Sparkles size={32} />,
                title: 'Kecantikan Wajah',
                desc: 'Facial mendalam dan Eyelash Extension untuk wajah yang lebih berseri.',
                link: '/sofea/services#face',
                image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=800&auto=format&fit=crop'
              },
              {
                icon: <Smile size={32} />,
                title: 'Nail & Body',
                desc: 'Manicure, Pedicure, dan layanan Waxing yang selesa dan higienik.',
                link: '/sofea/services#nail',
                image: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=800&auto=format&fit=crop'
              }
            ].map((service, index) => (
              <AnimatedSection key={index} delay={0.1 * index} direction="up">
                <Link to={service.link} className="group block h-full rounded-2xl overflow-hidden bg-stone-50 border border-stone-100 transition-all hover:shadow-xl hover:-translate-y-1">
                  <div className="h-48 overflow-hidden relative">
                    <img src={service.image} alt={service.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-stone-900/10 group-hover:bg-transparent transition-colors duration-300" />
                  </div>
                  <div className="p-8">
                    <div className="text-amber-400 mb-4 transition-transform group-hover:scale-110 origin-left">
                      {service.icon}
                    </div>
                    <h3 className="text-xl font-bold text-stone-900 mb-2">{service.title}</h3>
                    <p className="text-stone-600 mb-6">{service.desc}</p>
                    <span className="text-stone-900 font-medium flex items-center text-sm group-hover:text-amber-500 transition-colors">
                      Lihat Detail <ArrowRight size={16} className="ml-1 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-stone-900 text-white relative overflow-hidden">
        <motion.div
           animate={{ rotate: [0, 360] }}
           transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
           className="absolute -right-[20%] -top-[50%] w-[800px] h-[800px] rounded-full border border-stone-800/50 opacity-20 pointer-events-none"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-stone-800">
            {[
              { num: '10+', label: 'Tahun Pengalaman' },
              { num: '5k+', label: 'Pelanggan Gembira' },
              { num: '4', label: 'Pakar Penggaya' },
              { num: '50+', label: 'Pilihan Servis' },
            ].map((stat, i) => (
              <AnimatedSection key={i} delay={0.1 * i} direction="up" className="px-4">
                <div className="text-4xl md:text-5xl font-serif text-amber-400 mb-2">{stat.num}</div>
                <div className="text-stone-400 text-sm uppercase tracking-wider">{stat.label}</div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Snippet */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="right">
              <h2 className="text-3xl md:text-4xl font-serif text-stone-900 mb-6">Apa Kata Pelanggan Kami?</h2>
              <p className="text-stone-600 mb-8 max-w-md leading-relaxed">
                Kepuasan anda adalah keutamaan kami. Lihat mengapa pelanggan kami sentiasa kembali untuk pengalaman potongan rambut dan penjagaan diri yang terbaik.
              </p>
              <div className="flex gap-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className={`w-12 h-1 rounded-full ${i === 1 ? 'bg-amber-400' : 'bg-stone-300'}`} />
                ))}
              </div>
            </AnimatedSection>
            
            <AnimatedSection delay={0.2}>
              <div className="bg-white p-10 rounded-3xl shadow-lg relative">
                <div className="text-amber-200 mb-6">
                  <svg width="45" height="36" viewBox="0 0 45 36" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <path d="M13.5 0C6.04416 0 0 6.04416 0 13.5V36H18V13.5H9C9 8.52946 13.0295 4.5 18 4.5V0H13.5ZM40.5 0C33.0442 0 27 6.04416 27 13.5V36H45V13.5H36C36 8.52946 40.0295 4.5 45 4.5V0H40.5Z" />
                  </svg>
                </div>
                <p className="text-xl text-stone-700 italic mb-8 leading-relaxed">
                  "Servis memang tiptop. Rebonding yang saya buat tahan lama dan rambut tak rosak. Stylist pun sangat ramah dan beri consultation yang sangat membantu!"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-stone-200 rounded-full overflow-hidden">
                    <img src="https://ui-avatars.com/api/?name=Aisyah+Ahmad&background=f43f5e&color=fff" alt="User" />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900">Aisyah Ahmad</h4>
                    <p className="text-sm text-stone-500">Pelanggan Setia</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden bg-amber-50">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-10" />
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <AnimatedSection>
            <h2 className="text-4xl md:text-5xl font-serif text-stone-900 mb-6">Sedia untuk Melangkaui Batasan Kecantikan Anda?</h2>
            <p className="text-lg text-stone-700 mb-10 max-w-2xl mx-auto">
              Tempah slot anda sekarang. Untuk elak tunggu lama, lebih baik buat appointment dulu especially hujung minggu.
            </p>
            <a
              href="https://wa.me/60123456789"
              target="_blank"
              rel="noreferrer"
              className="inline-block bg-stone-900 hover:bg-stone-800 text-white px-10 py-5 rounded-full text-lg font-medium transition-all hover:shadow-2xl hover:-translate-y-1 active:scale-95"
            >
              Tempah Appointment Sekarang
            </a>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
