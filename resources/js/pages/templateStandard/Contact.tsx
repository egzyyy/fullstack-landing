import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { Reveal, Placeholder, SectionLabel, PageHeader } from '../../components/template/TemplateHelpers';

export default function Contact() {
  return (
    <div className="overflow-hidden bg-neutral-50 min-h-screen">
      {/* ═══ PAGE HEADER ═══ */}
      <PageHeader title="Contact Page" subtitle="Dark header with background image overlay at 20% opacity." />

      {/* ═══ MAIN CONTENT ═══ */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionLabel number={1} title="Contact Info + Form" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 relative">
            {/* Contact Info */}
            <Reveal direction="left">
              <h2 className="text-3xl font-bold mb-8">Contact Information</h2>
              <div className="space-y-8 mb-12">
                {[
                  { icon: <MapPin size={22} />, label: 'Address', value: 'Full business address here', sub: '(Nearby landmark or directions)' },
                  { icon: <Phone size={22} />, label: 'Phone / WhatsApp', value: '012-345 6789' },
                  { icon: <Mail size={22} />, label: 'Email', value: 'hello@yourbrand.com' },
                  { icon: <Clock size={22} />, label: 'Operating Hours', value: 'Mon-Fri: 10am-8pm | Sat: 9am-9pm | Sun: 11am-6pm' },
                ].map((c, i) => (
                  <div key={i} className="flex items-start">
                    <div className="w-12 h-12 bg-neutral-100 rounded-full flex items-center justify-center shrink-0 mr-6">
                      {c.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-medium mb-1">{c.label}</h3>
                      <p className="text-neutral-500 leading-relaxed text-sm">{c.value}</p>
                      {c.sub && <p className="text-xs text-neutral-400 italic mt-1">{c.sub}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Contact Form */}
            <Reveal direction="up" delay={0.15} className="h-full">
              <div className="bg-white p-10 rounded-3xl shadow-sm border-2 border-neutral-100 h-full">
                <h2 className="text-2xl font-bold mb-8">Send a Message</h2>
                <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                  <div className="group">
                    <label className="block text-sm font-medium text-neutral-600 mb-2 transition-colors group-focus-within:text-black">Full Name</label>
                    <input
                      type="text"
                      className="w-full px-5 py-4 rounded-xl border-2 border-neutral-200 bg-neutral-50 focus:bg-white focus:border-black focus:ring-0 outline-none transition-all text-sm"
                      placeholder="Your name"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="group">
                      <label className="block text-sm font-medium text-neutral-600 mb-2 transition-colors group-focus-within:text-black">Phone</label>
                      <input
                        type="tel"
                        className="w-full px-5 py-4 rounded-xl border-2 border-neutral-200 bg-neutral-50 focus:bg-white focus:border-black focus:ring-0 outline-none transition-all text-sm"
                        placeholder="012-345 6789"
                      />
                    </div>
                    <div className="group">
                      <label className="block text-sm font-medium text-neutral-600 mb-2 transition-colors group-focus-within:text-black">Service</label>
                      <select className="w-full px-5 py-4 rounded-xl border-2 border-neutral-200 bg-neutral-50 focus:bg-white focus:border-black focus:ring-0 outline-none transition-all text-sm appearance-none">
                        <option>General Inquiry</option>
                        <option>Service 1</option>
                        <option>Service 2</option>
                      </select>
                    </div>
                  </div>
                  <div className="group">
                    <label className="block text-sm font-medium text-neutral-600 mb-2 transition-colors group-focus-within:text-black">Message</label>
                    <textarea
                      rows={4}
                      className="w-full px-5 py-4 rounded-xl border-2 border-neutral-200 bg-neutral-50 focus:bg-white focus:border-black focus:ring-0 outline-none transition-all resize-none text-sm"
                      placeholder="Tell us what you need..."
                    />
                  </div>
                  <button
                    type="button"
                    className="w-full bg-black hover:bg-neutral-800 text-white px-8 py-4 rounded-xl text-base font-medium transition-all hover:shadow-lg hover:-translate-y-0.5 active:scale-[0.98] flex items-center justify-center"
                  >
                    Submit <Send size={18} className="ml-2" />
                  </button>
                </form>
              </div>
            </Reveal>
          </div>

          {/* Map Placeholder */}
          <div className="mt-20">
            <SectionLabel number={2} title="Embedded Map" />
            <Reveal direction="up">
              <Placeholder label="Google Maps / Mapbox Embed — grayscale default, color on hover" className="h-[400px] !rounded-3xl" />
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
