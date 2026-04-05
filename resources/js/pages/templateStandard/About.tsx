import { Reveal, Placeholder, SectionLabel, PageHeader } from '../../components/template/TemplateHelpers';

export default function About() {
  return (
    <div className="overflow-hidden">
      {/* ═══ PAGE HEADER ═══ */}
      <PageHeader title="About Page" subtitle="Page header with dark background and subtle glow animation." />

      {/* ═══ SECTION 1: STORY ═══ */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionLabel number={1} title="Brand Story" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <Reveal direction="left">
              <div className="relative">
                <div className="absolute -inset-4 bg-neutral-100 rounded-[3rem] transform -rotate-3 z-0" />
                <Placeholder label="Story Image" className="relative z-10 h-[500px] !rounded-3xl" />
              </div>
            </Reveal>

            <Reveal direction="up" delay={0.2}>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Story Heading</h2>
              <div className="space-y-5 text-neutral-500 text-lg leading-relaxed">
                <p>
                  <strong className="text-black">First paragraph</strong> — introduce the brand origin story. When was it founded? What was the original vision?
                </p>
                <p>
                  Second paragraph — describe the growth journey. How has the brand evolved? What milestones have been achieved?
                </p>
                <p>
                  Third paragraph — talk about the present and future. What drives the brand today? What is the forward-looking mission?
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══ SECTION 2: MISSION / VISION / VALUES ═══ */}
      <section className="py-24 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionLabel number={2} title="Mission / Vision / Values" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {['Mission', 'Vision', 'Values'].map((item, i) => (
              <Reveal key={i} delay={i * 0.12} direction="up">
                <div className="bg-white p-10 rounded-3xl border-2 border-neutral-100 text-center h-full hover:border-black transition-all">
                  <Placeholder label="Icon" className="w-16 h-16 !rounded-full mx-auto mb-6 !p-0" />
                  <h3 className="text-2xl font-bold mb-4">{item}</h3>
                  <p className="text-neutral-500 leading-relaxed text-sm">
                    Description for your {item.toLowerCase()}. Keep it concise — one or two sentences that capture the essence.
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ SECTION 3: TEAM ═══ */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionLabel number={3} title="Team Members" />
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Meet the Team</h2>
              <p className="text-neutral-500">Short description about the team's expertise and experience.</p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((i) => (
              <Reveal key={i} delay={0.1 * i} direction="up">
                <div className="group relative overflow-hidden rounded-3xl bg-neutral-100 aspect-[3/4] cursor-pointer border-2 border-transparent hover:border-black transition-all">
                  <Placeholder label={`Photo ${i}`} className="!h-full !rounded-3xl !border-0" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-70 group-hover:opacity-90 transition-opacity" />
                  <div className="absolute bottom-0 left-0 w-full p-6 translate-y-4 transition-transform duration-300 group-hover:translate-y-0 text-white">
                    <h3 className="text-2xl font-bold mb-1">Name {i}</h3>
                    <p className="text-neutral-300 text-sm mb-3">Role / Position</p>
                    <div className="h-0 opacity-0 group-hover:h-auto group-hover:opacity-100 transition-all duration-300 overflow-hidden">
                      <p className="text-neutral-400 text-sm border-t border-neutral-600/50 pt-3">
                        Extra info: e.g. "X years experience"
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
