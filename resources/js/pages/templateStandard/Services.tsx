import { Reveal, Placeholder, SectionLabel, PageHeader } from '../../components/template/TemplateHelpers';

export default function Services() {
  const categories = [
    { id: 'cat1', title: 'Category 1', items: ['Service Item A', 'Service Item B', 'Service Item C', 'Service Item D'] },
    { id: 'cat2', title: 'Category 2', items: ['Service Item E', 'Service Item F', 'Service Item G'] },
    { id: 'cat3', title: 'Category 3', items: ['Service Item H', 'Service Item I', 'Service Item J', 'Service Item K'] },
  ];

  return (
    <div className="bg-neutral-50 min-h-screen">
      {/* ═══ PAGE HEADER ═══ */}
      <section className="bg-white py-20 border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionLabel number={0} title="Services Header (Light variant)" />
          <Reveal>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Services Page Title</h1>
            <p className="text-lg text-neutral-500 max-w-2xl mx-auto">
              Brief overview of all services offered. Mention any notable brands, certifications, or quality standards.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ═══ SERVICE CATEGORIES ═══ */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {categories.map((category, idx) => (
              <div key={category.id} id={category.id}>
                <SectionLabel number={idx + 1} title={`Service Category (${idx % 2 === 0 ? 'Image Left' : 'Image Right'})`} />
                <div className={`flex flex-col lg:flex-row gap-12 ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
                  {/* Image Side */}
                  <div className="w-full lg:w-5/12">
                    <Reveal direction={idx % 2 === 0 ? 'left' : 'right'} className="h-full">
                      <div className="sticky top-32">
                        <Placeholder label={`Category ${idx + 1} Image`} className="h-[400px] lg:h-[500px] !rounded-3xl" />
                        <div className="mt-4 bg-white border-2 border-neutral-100 p-4 rounded-2xl flex items-center gap-4 w-fit">
                          <Placeholder label="Icon" className="w-10 h-10 !rounded-full !p-0" />
                          <h2 className="text-xl font-bold">{category.title}</h2>
                        </div>
                      </div>
                    </Reveal>
                  </div>

                  {/* List Side */}
                  <div className="w-full lg:w-7/12 flex flex-col justify-center">
                    <div className="space-y-0">
                      {category.items.map((item, itemIdx) => (
                        <Reveal key={itemIdx} delay={0.08 * itemIdx} direction="up">
                          <div className="group border-b border-neutral-200 py-6 hover:border-black transition-colors">
                            <div className="flex justify-between items-baseline">
                              <h3 className="text-lg md:text-xl font-medium text-neutral-800 group-hover:text-black transition-colors">
                                {item}
                              </h3>
                              <div className="grow border-b border-dashed border-neutral-300 mx-4 relative top-[-6px]" />
                              <span className="text-lg font-bold text-black ml-4">RM XX</span>
                            </div>
                            {itemIdx === 1 && (
                              <p className="text-sm text-neutral-400 italic mt-1">Optional description / promotion note</p>
                            )}
                          </div>
                        </Reveal>
                      ))}
                    </div>
                    <Reveal delay={0.4} className="mt-8">
                      <p className="text-xs text-neutral-400">* Disclaimer or additional pricing notes.</p>
                    </Reveal>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
