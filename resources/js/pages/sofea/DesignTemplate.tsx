import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ArrowRight, Star, Play, Mail, Phone, MapPin, Clock } from 'lucide-react';

/* ──── Generic AnimatedSection (black & white) ──── */
function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ──── Section Label ──── */
function SectionLabel({ number, title }: { number: number; title: string }) {
  return (
    <Reveal>
      <div className="flex items-center gap-3 mb-8">
        <span className="w-8 h-8 rounded-full bg-black text-white text-sm font-bold flex items-center justify-center shrink-0">
          {number}
        </span>
        <span className="text-xs font-mono uppercase tracking-[0.2em] text-neutral-500">
          Section {number} — {title}
        </span>
        <div className="grow h-px bg-neutral-200" />
      </div>
    </Reveal>
  );
}

/* ──── Placeholder Box ──── */
function Placeholder({ label, className = '', dark = false }: { label: string; className?: string; dark?: boolean }) {
  return (
    <div className={`border-2 border-dashed ${dark ? 'border-neutral-600 bg-neutral-800' : 'border-neutral-300 bg-neutral-50'} rounded-xl flex items-center justify-center p-4 ${className}`}>
      <span className={`text-xs font-mono uppercase tracking-wider ${dark ? 'text-neutral-400' : 'text-neutral-400'}`}>{label}</span>
    </div>
  );
}

/* ═══════════════════════════════════════════ */
export default function DesignTemplate() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-white text-black min-h-screen font-sans selection:bg-black selection:text-white">

      {/* ══════════════════════════════════════════
           NAVBAR
         ══════════════════════════════════════════ */}
      <div className="border-b border-neutral-200 bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <SectionLabel number={0} title="Navbar (Fixed)" />
          <div className="flex justify-between items-center">
            {/* Logo position */}
            <span className="text-2xl font-bold tracking-tight">Logo</span>

            {/* Nav links */}
            <nav className="hidden md:flex items-center gap-8">
              {['Home', 'About', 'Services', 'FAQ', 'Contact'].map((link, i) => (
                <span key={link} className={`text-sm font-medium ${i === 0 ? 'text-black' : 'text-neutral-400'} hover:text-black transition-colors cursor-pointer`}>
                  {link}
                </span>
              ))}
            </nav>

            {/* CTA */}
            <button className="bg-black text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-neutral-800 transition-colors">
              CTA Button
            </button>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════
           SECTION 1: HERO
         ══════════════════════════════════════════ */}
      <section className="py-24 bg-white border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-6">
          <SectionLabel number={1} title="Hero" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left — Text Content */}
            <div>
              <Reveal>
                <Placeholder label="Badge / Tagline" className="w-fit mb-6 !p-2 !px-4" />
              </Reveal>
              <Reveal delay={0.1}>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
                  Main Headline<br />
                  <span className="text-neutral-300">Accent Text</span>
                </h1>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="text-lg text-neutral-500 mb-8 leading-relaxed max-w-lg">
                  Supporting paragraph describing the business value proposition. Keep it concise, 2-3 sentences maximum.
                </p>
              </Reveal>
              <Reveal delay={0.2} className="flex flex-wrap gap-4">
                <button className="bg-black text-white px-8 py-4 rounded-full text-base font-medium hover:bg-neutral-800 transition-all hover:shadow-lg hover:-translate-y-0.5 active:scale-95 flex items-center">
                  Primary CTA <ArrowRight size={18} className="ml-2" />
                </button>
                <button className="bg-white text-black border-2 border-neutral-200 px-8 py-4 rounded-full text-base font-medium hover:border-black transition-all active:scale-95">
                  Secondary CTA
                </button>
              </Reveal>
            </div>

            {/* Right — Hero Image */}
            <Reveal delay={0.2}>
              <div className="relative">
                <Placeholder label="Hero Image / Visual" className="h-[500px] !rounded-3xl" />
                {/* Floating badge */}
                <div className="absolute -bottom-4 -left-4 bg-white border-2 border-neutral-200 p-4 rounded-2xl shadow-lg flex items-center gap-3">
                  <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center text-white">
                    <Star size={18} />
                  </div>
                  <div>
                    <p className="font-bold text-sm">Social Proof</p>
                    <p className="text-xs text-neutral-400">e.g. rating, reviews</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>


      {/* ══════════════════════════════════════════
           SECTION 2: STATISTICS / SOCIAL PROOF
         ══════════════════════════════════════════ */}
      <section className="py-20 bg-black text-white border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-6">
          <SectionLabel number={2} title="Statistics / Social Proof" />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { num: '00+', label: 'Stat Label One' },
              { num: '0k+', label: 'Stat Label Two' },
              { num: '00', label: 'Stat Label Three' },
              { num: '00+', label: 'Stat Label Four' },
            ].map((stat, i) => (
              <Reveal key={i} delay={0.1 * i}>
                <div className={`px-4 ${i > 0 ? 'border-l border-neutral-800' : ''}`}>
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.num}</div>
                  <div className="text-neutral-500 text-xs uppercase tracking-[0.15em]">{stat.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
           SECTION 3: ABOUT / STORY
         ══════════════════════════════════════════ */}
      <section className="py-24 bg-white border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-6">
          <SectionLabel number={3} title="About / Story" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <Reveal>
              <Placeholder label="About Image" className="h-[450px] !rounded-3xl" />
            </Reveal>

            <Reveal delay={0.15}>
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">About Heading</h2>
                <div className="space-y-4 text-neutral-500 leading-relaxed">
                  <p>First paragraph — introduce the brand story, background, or founding vision. Keep it authentic and engaging.</p>
                  <p>Second paragraph — expand on growth, achievements, or what makes the brand unique. Add emotional connection.</p>
                  <p>Third paragraph — close with current mission and forward-looking statement.</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
           SECTION 4: MISSION / VISION / VALUES
         ══════════════════════════════════════════ */}
      <section className="py-24 bg-neutral-50 border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-6">
          <SectionLabel number={4} title="Mission / Vision / Values" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {['Mission', 'Vision', 'Values'].map((item, i) => (
              <Reveal key={i} delay={i * 0.12}>
                <div className="bg-white p-10 rounded-3xl border-2 border-neutral-100 text-center hover:border-black transition-all">
                  <Placeholder label="Icon" className="w-16 h-16 !rounded-full mx-auto mb-6" />
                  <h3 className="text-2xl font-bold mb-4">{item}</h3>
                  <p className="text-neutral-500 leading-relaxed text-sm">Description text for your {item.toLowerCase()}. One or two concise sentences.</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
           SECTION 5: TEAM MEMBERS
         ══════════════════════════════════════════ */}
      <section className="py-24 bg-white border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-6">
          <SectionLabel number={5} title="Team Members" />

          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Meet the Team</h2>
              <p className="text-neutral-500">Short description about the team.</p>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <Reveal key={i} delay={0.1 * i}>
                <div className="group relative overflow-hidden rounded-3xl bg-neutral-100 aspect-[3/4] cursor-pointer border-2 border-transparent hover:border-black transition-all">
                  <Placeholder label={`Photo ${i}`} className="!h-full !rounded-3xl !border-0" />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-70 group-hover:opacity-90 transition-opacity" />
                  <div className="absolute bottom-0 left-0 w-full p-5 text-white translate-y-2 group-hover:translate-y-0 transition-transform">
                    <h3 className="text-lg font-bold">Name {i}</h3>
                    <p className="text-neutral-300 text-xs mb-2">Role / Position</p>
                    <div className="h-0 opacity-0 group-hover:h-auto group-hover:opacity-100 transition-all overflow-hidden">
                      <p className="text-neutral-400 text-xs border-t border-neutral-600/50 pt-2">Extra info on hover</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
           SECTION 6: SERVICES / PRICE LIST
         ══════════════════════════════════════════ */}
      <section className="py-24 bg-neutral-50 border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-6">
          <SectionLabel number={6} title="Services / Price List" />

          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Service Menu</h2>
              <p className="text-neutral-500">Brief description about your service offerings.</p>
            </div>
          </Reveal>

          {/* Category with alternating layout */}
          <div className="flex flex-col lg:flex-row gap-12 mb-20">
            <div className="w-full lg:w-5/12">
              <Reveal>
                <div className="sticky top-32">
                  <Placeholder label="Category Image" className="h-[400px] !rounded-3xl" />
                  <div className="mt-4 flex items-center gap-3">
                    <Placeholder label="Icon" className="w-10 h-10 !rounded-full" />
                    <span className="font-bold text-lg">Category Name</span>
                  </div>
                </div>
              </Reveal>
            </div>
            <div className="w-full lg:w-7/12 flex flex-col justify-center">
              <div className="space-y-0">
                {['Service Item 1', 'Service Item 2', 'Service Item 3', 'Service Item 4'].map((item, i) => (
                  <Reveal key={i} delay={0.08 * i}>
                    <div className="group border-b border-neutral-200 py-6 hover:border-black transition-colors">
                      <div className="flex justify-between items-baseline">
                        <h3 className="text-lg font-medium text-neutral-800 group-hover:text-black transition-colors">{item}</h3>
                        <div className="grow border-b border-dashed border-neutral-300 mx-4 relative top-[-6px]" />
                        <span className="text-lg font-bold text-black">RM XX</span>
                      </div>
                      {i === 1 && <p className="text-sm text-neutral-400 italic mt-1">Optional description note</p>}
                    </div>
                  </Reveal>
                ))}
              </div>
              <Reveal delay={0.4}>
                <p className="text-xs text-neutral-400 mt-8">* Disclaimer or additional pricing notes go here.</p>
              </Reveal>
            </div>
          </div>

          {/* Reversed layout hint */}
          <Reveal>
            <div className="bg-white border-2 border-dashed border-neutral-200 rounded-2xl p-6 text-center">
              <p className="text-xs font-mono text-neutral-400 uppercase tracking-wider">↕ Alternate layout: Next category flips image to the right side</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══════════════════════════════════════════
           SECTION 7: TESTIMONIAL
         ══════════════════════════════════════════ */}
      <section className="py-24 bg-white border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-6">
          <SectionLabel number={7} title="Testimonial" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <Reveal>
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">What Clients Say</h2>
                <p className="text-neutral-500 mb-8 max-w-md leading-relaxed">
                  Short intro about customer satisfaction and why people trust your brand.
                </p>
                <div className="flex gap-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className={`w-12 h-1 rounded-full ${i === 1 ? 'bg-black' : 'bg-neutral-200'}`} />
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="bg-white p-10 rounded-3xl border-2 border-neutral-100 shadow-lg">
                <div className="text-neutral-200 mb-6">
                  <svg width="40" height="32" viewBox="0 0 45 36" fill="currentColor">
                    <path d="M13.5 0C6.04416 0 0 6.04416 0 13.5V36H18V13.5H9C9 8.52946 13.0295 4.5 18 4.5V0H13.5ZM40.5 0C33.0442 0 27 6.04416 27 13.5V36H45V13.5H36C36 8.52946 40.0295 4.5 45 4.5V0H40.5Z" />
                  </svg>
                </div>
                <p className="text-xl text-neutral-700 italic mb-8 leading-relaxed">
                  "Customer testimonial quote goes here. Keep it authentic and specific to build trust."
                </p>
                <div className="flex items-center gap-4">
                  <Placeholder label="Avatar" className="w-12 h-12 !rounded-full shrink-0" />
                  <div>
                    <h4 className="font-bold">Customer Name</h4>
                    <p className="text-sm text-neutral-400">Role / Label</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
           SECTION 8: FAQ
         ══════════════════════════════════════════ */}
      <section className="py-24 bg-neutral-50 border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-6">
          <SectionLabel number={8} title="FAQ" />

          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
              <p className="text-neutral-500">Help visitors find answers quickly.</p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="max-w-2xl mx-auto bg-white p-8 md:p-12 rounded-3xl border-2 border-neutral-100 shadow-sm">
              {/* Category label */}
              <h3 className="text-sm font-mono uppercase tracking-[0.15em] text-neutral-400 mb-6 flex items-center">
                <span className="w-6 h-px bg-neutral-300 mr-3" />
                Category Name
              </h3>

              {[
                { q: 'Question goes here?', a: 'Answer to the question. Keep it clear, concise, and helpful.' },
                { q: 'Another common question?', a: 'Corresponding answer with relevant details the user needs.' },
                { q: 'Third question example?', a: 'Answer text. Can include line breaks for multi-part answers.' },
              ].map((item, i) => (
                <div key={i} className="border-b border-neutral-100 last:border-b-0">
                  <button
                    className="w-full text-left py-5 flex justify-between items-center focus:outline-none group"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    <span className="text-base font-medium text-neutral-800 group-hover:text-black transition-colors">{item.q}</span>
                    <motion.div
                      animate={{ rotate: openFaq === i ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="text-neutral-300 group-hover:text-black shrink-0 ml-4"
                    >
                      <ChevronDown size={18} />
                    </motion.div>
                  </button>
                  <AnimatePresence>
                    {openFaq === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 text-neutral-500 leading-relaxed text-sm">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.2} className="text-center mt-12">
            <p className="text-neutral-400 text-sm mb-4">Still have questions?</p>
            <button className="bg-black text-white px-8 py-3 rounded-full text-sm font-medium hover:bg-neutral-800 transition-all">
              Contact CTA
            </button>
          </Reveal>
        </div>
      </section>

      {/* ══════════════════════════════════════════
           SECTION 9: CONTACT
         ══════════════════════════════════════════ */}
      <section className="py-24 bg-white border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-6">
          <SectionLabel number={9} title="Contact" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Info side */}
            <Reveal>
              <div>
                <h2 className="text-3xl font-bold mb-8">Contact Info</h2>
                <div className="space-y-8">
                  {[
                    { icon: <MapPin size={22} />, label: 'Address', value: 'Full business address here' },
                    { icon: <Phone size={22} />, label: 'Phone / WhatsApp', value: '012-345 6789' },
                    { icon: <Mail size={22} />, label: 'Email', value: 'hello@yourbrand.com' },
                    { icon: <Clock size={22} />, label: 'Operating Hours', value: 'Mon-Fri: 10am-8pm' },
                  ].map((c, i) => (
                    <div key={i} className="flex items-start">
                      <div className="w-12 h-12 bg-neutral-100 rounded-full flex items-center justify-center shrink-0 mr-5">
                        {c.icon}
                      </div>
                      <div>
                        <h3 className="font-medium mb-1">{c.label}</h3>
                        <p className="text-neutral-500 text-sm">{c.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Form side */}
            <Reveal delay={0.15}>
              <div className="bg-neutral-50 p-10 rounded-3xl border-2 border-neutral-100">
                <h2 className="text-2xl font-bold mb-8">Send a Message</h2>
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-neutral-600 mb-2">Full Name</label>
                    <input type="text" className="w-full px-5 py-4 rounded-xl border-2 border-neutral-200 bg-white focus:border-black focus:ring-0 outline-none transition-all text-sm" placeholder="Your name" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-neutral-600 mb-2">Phone</label>
                      <input type="tel" className="w-full px-5 py-4 rounded-xl border-2 border-neutral-200 bg-white focus:border-black focus:ring-0 outline-none transition-all text-sm" placeholder="012-345 6789" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-600 mb-2">Service</label>
                      <select className="w-full px-5 py-4 rounded-xl border-2 border-neutral-200 bg-white focus:border-black focus:ring-0 outline-none transition-all text-sm appearance-none">
                        <option>General Inquiry</option>
                        <option>Service 1</option>
                        <option>Service 2</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-600 mb-2">Message</label>
                    <textarea rows={3} className="w-full px-5 py-4 rounded-xl border-2 border-neutral-200 bg-white focus:border-black focus:ring-0 outline-none transition-all resize-none text-sm" placeholder="Your message..." />
                  </div>
                  <button className="w-full bg-black text-white px-8 py-4 rounded-xl text-base font-medium hover:bg-neutral-800 transition-all hover:shadow-lg active:scale-[0.98]">
                    Submit
                  </button>
                </div>
              </div>
            </Reveal>
          </div>


        </div>
      </section>

      {/* ══════════════════════════════════════════
           SECTION 10: CTA BANNER
         ══════════════════════════════════════════ */}
      <section className="py-24 bg-neutral-100">
        <div className="max-w-7xl mx-auto px-6">
          <SectionLabel number={10} title="Call-to-Action Banner" />

          <Reveal>
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Closing CTA Headline</h2>
              <p className="text-lg text-neutral-500 mb-10 max-w-2xl mx-auto">
                Final persuasive message encouraging the visitor to take action. Keep it urgent and benefit-focused.
              </p>
              <button className="bg-black text-white px-10 py-5 rounded-full text-lg font-medium hover:bg-neutral-800 transition-all hover:shadow-xl hover:-translate-y-0.5 active:scale-95">
                Final CTA Button
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══════════════════════════════════════════
           FOOTER
         ══════════════════════════════════════════ */}
      <footer className="bg-black text-neutral-400 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <SectionLabel number={11} title="Footer" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-8">
            {/* Brand */}
            <div className="col-span-1 md:col-span-2">
              <span className="text-2xl font-bold text-white inline-block mb-4">Logo</span>
              <p className="max-w-sm mb-6 leading-relaxed text-sm">
                Brand description. One or two sentences about the business and what it does.
              </p>
              <div className="flex gap-3">
                {['Social 1', 'Social 2'].map((s) => (
                  <Placeholder key={s} label={s} className="w-10 h-10 !rounded-full !p-0 !border-neutral-700 !bg-neutral-800" dark />
                ))}
              </div>
            </div>

            {/* Column 2 */}
            <div>
              <h4 className="text-white font-medium mb-5">Column Title</h4>
              <ul className="space-y-3 text-sm">
                <li className="flex justify-between"><span>Label 1</span> <span className="text-neutral-300">Value 1</span></li>
                <li className="flex justify-between"><span>Label 2</span> <span className="text-neutral-300">Value 2</span></li>
                <li className="flex justify-between"><span>Label 3</span> <span className="text-neutral-300">Value 3</span></li>
              </ul>
            </div>

            {/* Column 3 */}
            <div>
              <h4 className="text-white font-medium mb-5">Column Title</h4>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start"><MapPin size={14} className="mt-0.5 mr-3 text-neutral-500 shrink-0" /><span>Address info</span></li>
                <li className="flex items-center"><Phone size={14} className="mr-3 text-neutral-500" /><span>Phone number</span></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-neutral-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-neutral-600">
            <p>&copy; {new Date().getFullYear()} Brand Name. All Rights Reserved.</p>
            <div className="mt-4 md:mt-0 space-x-4">
              <span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span>
              <span className="hover:text-white transition-colors cursor-pointer">Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
