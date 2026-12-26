import { PROCESS_STEPS, WHY_CHOOSE_ITEMS } from '../config/studio';

export function ProcessAndValuesSection() {
  return (
    <>
      {/* Why Choose Us — Editorial Pillars */}
      <section className="relative bg-[#FFFFFF] py-24 md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <div
            data-reveal="up"
            className="mb-14 flex flex-col justify-between gap-6 border-b border-[#302522]/12 pb-10 md:flex-row md:items-end"
          >
            <div className="max-w-2xl">
              <p className="text-[12px] tracking-[0.2em] text-[#8C635E] uppercase">
                The Atelier Standard
              </p>
              <h2 className="mt-4 font-serif text-[clamp(2.2rem,4vw,3.5rem)] font-normal leading-[1.08] text-[#302522]">
                Beauty in Every <em className="italic">Little Detail.</em>
              </h2>
            </div>

            <p className="max-w-sm text-[13px] leading-[1.65] text-[#5C4B46]">
              Quiet craftsmanship, hospital-grade hygiene, and restorative studio
              hospitality behind every appointment.
            </p>
          </div>

          <div
            data-reveal-stagger
            className="grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2 lg:grid-cols-3"
          >
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div
                key={item.number}
                data-reveal-item
                className="border-t border-[#302522]/14 pt-6 transition-colors duration-300 hover:border-[#8C635E]"
              >
                <span className="font-sans text-[12px] tabular-nums tracking-[0.14em] text-[#8C635E]">
                  {item.number}.
                </span>
                <h3 className="mt-3 font-serif text-[26px] font-normal leading-tight text-[#302522]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[14px] leading-[1.72] font-light text-[#5C4B46]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work Process — Deep Chocolate Editorial Contrast Band */}
      <section className="relative overflow-hidden bg-[#302522] py-24 text-[#F8F5F0] md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <div data-reveal="up" className="mb-16 max-w-2xl">
            <p className="text-[12px] tracking-[0.2em] text-[#E8D9CE] uppercase">
              How It Works
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2.2rem,4vw,3.5rem)] font-normal leading-[1.08] text-[#FFFFFF]">
              Your Session, <em className="italic text-[#EBCFD0]">Unrushed.</em>
            </h2>
          </div>

          <div className="relative">
            {/* Animated Scroll-Triggered Connecting Hairline (Desktop) */}
            <svg
              className="pointer-events-none absolute top-[22px] left-0 hidden h-2 w-full lg:block"
              viewBox="0 0 1200 8"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <line
                x1="0"
                y1="4"
                x2="1200"
                y2="4"
                stroke="#E8D9CE"
                strokeOpacity="0.22"
                strokeWidth="1"
              />
              <line
                data-process-line
                x1="0"
                y1="4"
                x2="1200"
                y2="4"
                stroke="#EBCFD0"
                strokeWidth="1.2"
                strokeDasharray="1200"
                strokeDashoffset="1200"
              />
            </svg>

            <div
              data-reveal-stagger
              className="relative grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10"
            >
              {PROCESS_STEPS.map((item) => (
                <div key={item.step} data-reveal-item className="relative flex flex-col">
                  <div className="mb-7 flex items-center gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#EBCFD0]/45 bg-[#302522] font-sans text-[12px] tabular-nums tracking-[0.12em] text-[#EBCFD0]">
                      {item.step}
                    </span>
                    <span className="h-px flex-1 bg-[#E8D9CE]/20 lg:hidden" aria-hidden="true" />
                  </div>

                  <h3 className="font-serif text-[26px] font-normal leading-tight text-[#FFFFFF]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.72] font-light text-[#E8D9CE]/85">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
