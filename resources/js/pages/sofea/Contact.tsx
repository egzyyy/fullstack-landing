import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import AnimatedSection from '../../components/sofea/AnimatedSection';

export default function Contact() {
  return (
    <div className="overflow-hidden bg-stone-50 min-h-screen">
      {/* Header */}
      <section className="bg-stone-900 text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <AnimatedSection>
            <h1 className="text-5xl md:text-6xl font-serif mb-6 mt-10">Hubungi Kami</h1>
            <p className="text-xl text-stone-300 max-w-2xl mx-auto font-light leading-relaxed">
              Kami sedia membantu anda. Tempah appointment atau ajukan sebarang pertanyaan kepada pasukan kami.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 relative">
            
            {/* Contact Info */}
            <div>
              <AnimatedSection direction="left">
                <h2 className="text-3xl font-serif text-stone-900 mb-8">Maklumat Hubungan</h2>
                
                <div className="space-y-8 mb-12">
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-amber-100 text-amber-500 rounded-full flex items-center justify-center shrink-0 mr-6">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-medium text-stone-900 mb-2">Lokasi Kami</h3>
                      <p className="text-stone-600 leading-relaxed">
                        No. 12, Jalan Chow Kit,<br />
                        50350 Kuala Lumpur<br />
                        <span className="text-sm text-stone-500 italic mt-1 block">(Bersebelahan 7-Eleven Chow Kit, tingkat bawah bangunan putih)</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-amber-100 text-amber-500 rounded-full flex items-center justify-center shrink-0 mr-6">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-medium text-stone-900 mb-2">Telefon / WhatsApp</h3>
                      <p className="text-stone-600 leading-relaxed">012-345 6789</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-amber-100 text-amber-500 rounded-full flex items-center justify-center shrink-0 mr-6">
                      <Mail size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-medium text-stone-900 mb-2">E-mel</h3>
                      <p className="text-stone-600 leading-relaxed">hello@sofeasalon.com.my</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-amber-100 text-amber-500 rounded-full flex items-center justify-center shrink-0 mr-6">
                      <Clock size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-medium text-stone-900 mb-2">Waktu Operasi</h3>
                      <ul className="text-stone-600 space-y-1">
                        <li>Isn - Jum: 10:00 AM - 8:00 PM</li>
                        <li>Sabtu: 9:00 AM - 9:00 PM</li>
                        <li>Ahad: 11:00 AM - 6:00 PM</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            </div>

            {/* Contact Form */}
            <div>
              <AnimatedSection direction="up" delay={0.2} className="h-full">
                <div className="bg-white p-10 rounded-4xl shadow-xl shadow-stone-200/50 border border-stone-100 h-full">
                  <h2 className="text-3xl font-serif text-stone-900 mb-8">Hantar Mesej</h2>
                  <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                    <div className="group">
                      <label htmlFor="name" className="block text-sm font-medium text-stone-700 mb-2 transition-colors group-focus-within:text-amber-500">Nama Penuh</label>
                      <input
                        type="text"
                        id="name"
                        className="w-full px-5 py-4 rounded-xl border border-stone-200 bg-stone-50 focus:bg-white focus:ring-2 focus:ring-amber-200 focus:border-amber-400 outline-none transition-all"
                        placeholder="Nama anda"
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="group">
                        <label htmlFor="phone" className="block text-sm font-medium text-stone-700 mb-2 transition-colors group-focus-within:text-amber-500">No. Telefon</label>
                        <input
                          type="tel"
                          id="phone"
                          className="w-full px-5 py-4 rounded-xl border border-stone-200 bg-stone-50 focus:bg-white focus:ring-2 focus:ring-amber-200 focus:border-amber-400 outline-none transition-all"
                          placeholder="012-345 6789"
                        />
                      </div>
                      <div className="group">
                        <label htmlFor="service" className="block text-sm font-medium text-stone-700 mb-2 transition-colors group-focus-within:text-amber-500">Pilih Servis</label>
                        <select
                          id="service"
                          className="w-full px-5 py-4 rounded-xl border border-stone-200 bg-stone-50 focus:bg-white focus:ring-2 focus:ring-amber-200 focus:border-amber-400 outline-none transition-all appearance-none"
                        >
                          <option value="">Pertanyaan Umum</option>
                          <option value="hair">Servis Rambut</option>
                          <option value="nail">Servis Kuku</option>
                          <option value="face">Servis Muka</option>
                          <option value="body">Servis Badan</option>
                        </select>
                      </div>
                    </div>
                    <div className="group">
                      <label htmlFor="message" className="block text-sm font-medium text-stone-700 mb-2 transition-colors group-focus-within:text-amber-500">Mesej Anda</label>
                      <textarea
                        id="message"
                        rows={4}
                        className="w-full px-5 py-4 rounded-xl border border-stone-200 bg-stone-50 focus:bg-white focus:ring-2 focus:ring-amber-200 focus:border-amber-400 outline-none transition-all resize-none"
                        placeholder="Beritahu kami apa yang anda perlukan..."
                      ></textarea>
                    </div>
                    <button
                      type="button"
                      className="w-full bg-stone-900 hover:bg-stone-800 text-white px-8 py-4 rounded-xl text-lg font-medium transition-all hover:shadow-lg hover:-translate-y-1 active:scale-95 flex items-center justify-center"
                    >
                      Hantar Mesej <Send size={20} className="ml-2" />
                    </button>
                  </form>
                </div>
              </AnimatedSection>
            </div>
            
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[500px] w-full relative">
        <AnimatedSection direction="up" className="h-full w-full">
           <iframe
            title="Sofea Salon Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15934.909988470518!2d101.6918!3d3.1652!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31cc49cd74c93547%3A0xc0c422aa6a5661d9!2sChow%20Kit%2C%20Kuala%20Lumpur!5e0!3m2!1sen!2smy!4v1715408994784!5m2!1sen!2smy"
            className="absolute inset-0 w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-700"
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </AnimatedSection>
      </section>
    </div>
  );
}
