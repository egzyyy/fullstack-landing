import { MapPin, Phone, Mail, Clock, Send, Globe, MessageCircle } from 'lucide-react';
import AnimatedSection from '../../components/assesshub/AnimatedSection';

export default function Contact() {
  return (
    <div className="overflow-hidden">
      {/* Header */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-10" />
        <div className="absolute inset-0 bg-linear-to-b from-[#030014] via-transparent to-[#030014]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <AnimatedSection>
            <h1 className="text-5xl md:text-6xl font-black mb-6 mt-10">
              Get In <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 to-indigo-400">Touch</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
              Ready to transform your assessment workflow? Our team is here to help you get started.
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
                <h2 className="text-3xl font-black mb-8">Contact Information</h2>

                <div className="space-y-8 mb-12">
                  {[
                    {
                      icon: <MapPin size={24} />,
                      title: 'Headquarters',
                      content: (
                        <>
                          Cyberjaya Innovation Hub,<br />
                          63000 Cyberjaya, Selangor, Malaysia<br />
                          <span className="text-xs text-gray-600 italic mt-1 block">(Next to MDEC Tower, Level 12)</span>
                        </>
                      ),
                    },
                    {
                      icon: <Phone size={24} />,
                      title: 'Phone / WhatsApp',
                      content: '+60 3-1234 5678',
                    },
                    {
                      icon: <Mail size={24} />,
                      title: 'Email',
                      content: 'hello@assesshub.io',
                    },
                    {
                      icon: <Clock size={24} />,
                      title: 'Support Hours',
                      content: (
                        <ul className="space-y-1">
                          <li>Mon - Fri: 9:00 AM - 6:00 PM (MYT)</li>
                          <li>Sat: 10:00 AM - 2:00 PM (MYT)</li>
                          <li>Sun: Closed</li>
                        </ul>
                      ),
                    },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start">
                      <div className="w-12 h-12 bg-purple-500/10 text-purple-400 rounded-full flex items-center justify-center shrink-0 mr-6 border border-purple-500/20">
                        {item.icon}
                      </div>
                      <div>
                        <h3 className="text-lg font-medium text-white mb-2">{item.title}</h3>
                        <div className="text-gray-400 leading-relaxed font-light">{item.content}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Quick Action Buttons */}
                <div className="flex flex-wrap gap-3">
                  {[
                    { icon: <MessageCircle size={16} />, label: 'Live Chat', color: 'purple' },
                    { icon: <Globe size={16} />, label: 'Schedule Demo', color: 'indigo' },
                  ].map((action, i) => (
                    <button
                      key={i}
                      className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-gray-300 hover:bg-purple-500/10 hover:border-purple-500/30 hover:text-purple-400 transition-all"
                    >
                      {action.icon}
                      {action.label}
                    </button>
                  ))}
                </div>
              </AnimatedSection>
            </div>

            {/* Contact Form */}
            <div>
              <AnimatedSection direction="up" delay={0.2} className="h-full">
                <div className="bg-white/2 border border-white/10 p-10 rounded-3xl backdrop-blur-sm h-full">
                  <h2 className="text-3xl font-black mb-8">Send a Message</h2>
                  <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                    <div className="group">
                      <label
                        htmlFor="ah-name"
                        className="block text-sm font-medium text-gray-400 mb-2 transition-colors group-focus-within:text-purple-400"
                      >
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="ah-name"
                        className="w-full px-5 py-4 rounded-xl border border-white/10 bg-white/5 focus:bg-white/8 focus:ring-2 focus:ring-purple-500/30 focus:border-purple-500/50 outline-none transition-all text-white placeholder-gray-600"
                        placeholder="Your full name"
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="group">
                        <label
                          htmlFor="ah-email"
                          className="block text-sm font-medium text-gray-400 mb-2 transition-colors group-focus-within:text-purple-400"
                        >
                          Email
                        </label>
                        <input
                          type="email"
                          id="ah-email"
                          className="w-full px-5 py-4 rounded-xl border border-white/10 bg-white/5 focus:bg-white/8 focus:ring-2 focus:ring-purple-500/30 focus:border-purple-500/50 outline-none transition-all text-white placeholder-gray-600"
                          placeholder="you@university.edu"
                        />
                      </div>
                      <div className="group">
                        <label
                          htmlFor="ah-role"
                          className="block text-sm font-medium text-gray-400 mb-2 transition-colors group-focus-within:text-purple-400"
                        >
                          Your Role
                        </label>
                        <select
                          id="ah-role"
                          className="w-full px-5 py-4 rounded-xl border border-white/10 bg-white/5 focus:bg-white/8 focus:ring-2 focus:ring-purple-500/30 focus:border-purple-500/50 outline-none transition-all text-white appearance-none"
                        >
                          <option value="" className="bg-[#030014]">Select your role</option>
                          <option value="lecturer" className="bg-[#030014]">Lecturer / Instructor</option>
                          <option value="admin" className="bg-[#030014]">University Admin</option>
                          <option value="student" className="bg-[#030014]">Student</option>
                          <option value="it" className="bg-[#030014]">IT Department</option>
                          <option value="other" className="bg-[#030014]">Other</option>
                        </select>
                      </div>
                    </div>
                    <div className="group">
                      <label
                        htmlFor="ah-message"
                        className="block text-sm font-medium text-gray-400 mb-2 transition-colors group-focus-within:text-purple-400"
                      >
                        Message
                      </label>
                      <textarea
                        id="ah-message"
                        rows={4}
                        className="w-full px-5 py-4 rounded-xl border border-white/10 bg-white/5 focus:bg-white/8 focus:ring-2 focus:ring-purple-500/30 focus:border-purple-500/50 outline-none transition-all resize-none text-white placeholder-gray-600"
                        placeholder="Tell us about your assessment needs..."
                      />
                    </div>
                    <button
                      type="button"
                      className="w-full bg-linear-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white px-8 py-4 rounded-xl text-lg font-medium transition-all hover:shadow-lg hover:shadow-purple-500/25 hover:-translate-y-1 active:scale-95 flex items-center justify-center"
                    >
                      Send Message <Send size={20} className="ml-2" />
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
          <div className="absolute inset-0 bg-linear-to-b from-[#030014] to-transparent z-10 h-20 pointer-events-none" />
          <iframe
            title="AssessHub HQ — Cyberjaya"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31878.56439568685!2d101.6353!3d2.9213!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31cdb656b8b7d833%3A0x5c56ce3dc86f24fb!2sCyberjaya%2C%20Selangor!5e0!3m2!1sen!2smy!4v1715408994784!5m2!1sen!2smy"
            className="absolute inset-0 w-full h-full border-0 grayscale brightness-50 hover:grayscale-0 hover:brightness-100 transition-all duration-700"
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </AnimatedSection>
      </section>
    </div>
  );
}
