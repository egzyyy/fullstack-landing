import { Scissors, Sparkles, Smile, Droplets } from 'lucide-react';
import AnimatedSection from '../../components/sofea/AnimatedSection';

export default function Services() {
  const serviceCategories = [
    {
      id: 'hair',
      title: 'Servis Rambut',
      icon: <Scissors size={28} />,
      image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=1000&auto=format&fit=crop',
      items: [
        { name: 'Potong Biasa (Wanita)', price: 'RM25+' },
        { name: 'Potong + Cuci + Blow', price: 'RM55+' },
        { name: 'Rebonding (Rambut Sederhana)', price: 'RM200', desc: 'Termasuk treatment selepas rebonding' },
        { name: 'Full Colour (Sederhana)', price: 'RM160' },
        { name: 'Highlight', price: 'RM180+' },
        { name: 'Keratin Treatment', price: 'RM250+' },
      ]
    },
    {
      id: 'nail',
      title: 'Servis Kuku',
      icon: <Smile size={28} />,
      image: 'https://images.unsplash.com/photo-1519014816548-bf5fe059e98b?q=80&w=1000&auto=format&fit=crop',
      items: [
        { name: 'Basic Manicure', price: 'RM35' },
        { name: 'Basic Pedicure', price: 'RM45' },
        { name: 'Gel Manicure', price: 'RM65' },
        { name: 'Nail Art (Per Nail)', price: 'RM5+' },
        { name: 'Pakej Mani + Pedi', price: 'RM100', desc: 'Jimat RM20!' },
      ]
    },
    {
      id: 'face',
      title: 'Servis Muka',
      icon: <Sparkles size={28} />,
      image: 'https://images.unsplash.com/photo-1512496015851-a1c8411b51ab?q=80&w=1000&auto=format&fit=crop',
      items: [
        { name: 'Basic Facial', price: 'RM80' },
        { name: 'Deep Cleansing Facial', price: 'RM120' },
        { name: 'Anti-Aging Facial', price: 'RM180' },
        { name: 'Eyelash Extension (Classic)', price: 'RM120', desc: 'Tahan 4-6 minggu' },
        { name: 'Eyelash Extension (Volume)', price: 'RM160' },
      ]
    },
    {
      id: 'body',
      title: 'Servis Badan & Waxing',
      icon: <Droplets size={28} />,
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1000&auto=format&fit=crop',
      items: [
        { name: 'Underarm Waxing', price: 'RM25' },
        { name: 'Half Leg Waxing', price: 'RM45' },
        { name: 'Brazilian Waxing', price: 'RM90' },
        { name: 'Full Body Waxing', price: 'RM200' },
      ]
    }
  ];

  return (
    <div className="bg-stone-50 min-h-screen">
      {/* Header */}
      <section className="bg-white py-20 border-b border-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h1 className="text-4xl md:text-5xl font-serif text-stone-900 mb-6">Menu Servis Kami</h1>
            <p className="text-lg text-stone-600 max-w-2xl mx-auto">
              Daripada potongan rambut yang trendy hingga rawatan spa yang menenangkan. Kami hanya menggunakan produk berkualiti antarabangsa seperti L'Oréal dan Wella.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {serviceCategories.map((category, idx) => (
              <div key={category.id} id={category.id} className={`flex flex-col lg:flex-row gap-12 ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
                
                {/* Image Side */}
                <div className="w-full lg:w-5/12">
                  <AnimatedSection direction={idx % 2 === 0 ? 'left' : 'right'} className="h-full">
                    <div className="sticky top-32 rounded-4xl overflow-hidden shadow-lg h-[400px] lg:h-[500px]">
                      <img src={category.image} alt={category.title} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-stone-900/20" />
                      <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur-md p-4 rounded-2xl flex items-center gap-4">
                        <div className="text-amber-500 bg-amber-50 p-3 rounded-full">
                          {category.icon}
                        </div>
                        <h2 className="text-2xl font-serif text-stone-900">{category.title}</h2>
                      </div>
                    </div>
                  </AnimatedSection>
                </div>

                {/* List Side */}
                <div className="w-full lg:w-7/12 flex flex-col justify-center">
                  <div className="space-y-6">
                    {category.items.map((item, itemIdx) => (
                      <AnimatedSection key={itemIdx} delay={0.1 * itemIdx} direction="up">
                        <div className="group border-b border-stone-200 pb-6 hover:border-amber-300 transition-colors">
                          <div className="flex justify-between items-baseline mb-2 cursor-pointer">
                            <h3 className="text-lg md:text-xl font-medium text-stone-800 group-hover:text-amber-600 transition-colors">
                              {item.name}
                            </h3>
                            <div className="grow border-b border-dashed border-stone-300 mx-4 relative top-[-6px]" />
                            <span className="text-lg font-bold text-stone-900 ml-4 group-hover:text-amber-500 transition-colors">
                              {item.price}
                            </span>
                          </div>
                          {item.desc && (
                            <p className="text-sm text-stone-500 italic mt-1">{item.desc}</p>
                          )}
                        </div>
                      </AnimatedSection>
                    ))}
                  </div>
                  
                  <AnimatedSection delay={0.5} className="mt-12">
                     <p className="text-sm text-stone-400">
                       * Harga mungkin berbeza mengikut panjang/ketebalan rambut. Sila hubungi kami untuk konsultasi percuma.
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
