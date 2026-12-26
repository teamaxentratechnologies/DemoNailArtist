import { STUDIO_CONFIG } from '../config/studio';
import { ResilientImage } from './ResilientImage';

const HIGHLIGHTS = [
  { value: '7+ Years', label: 'Refining manicure architecture & bespoke nail art' },
  { value: '1,800+', label: 'Individual sets crafted with cuticle-level care' },
  { value: '100%', label: 'Autoclave-sanitized steel instruments every session' },
  { value: '1-on-1', label: 'Calm, unrushed studio appointments by reservation' },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#F8F5F0] py-24 md:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left editorial portrait with reveal clip */}
          <div data-reveal="left" className="lg:col-span-5">
            <div className="relative h-full min-h-[440px] overflow-hidden bg-[#E8D9CE]">
              <ResilientImage
                src={STUDIO_CONFIG.artistImage}
                alt={`Portrait of ${STUDIO_CONFIG.artistName}, ${STUDIO_CONFIG.artistRole} at Nail Atelier`}
                containerClassName="h-full w-full"
                className="h-full w-full object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.03]"
                fallbackTitle={STUDIO_CONFIG.artistName}
              />
            </div>
          </div>

          {/* Right editorial narrative */}
          <div
            data-reveal="right"
            className="flex flex-col justify-center lg:col-span-7 lg:pl-6"
          >
            <p className="text-[12px] tracking-[0.2em] text-[#8C635E] uppercase">
              About the Studio
            </p>

            <h2 className="mt-4 max-w-xl font-serif text-[clamp(2.2rem,4vw,3.5rem)] font-normal leading-[1.08] text-[#302522]">
              The Artist Behind <em className="italic">Every Detail.</em>
            </h2>

            <div className="mt-8 space-y-5 text-[15px] leading-[1.8] font-light text-[#5C4B46] max-w-[62ch]">
              <p>
                Founded by {STUDIO_CONFIG.artistName}, Nail Atelier began with a quiet belief:
                a manicure should never feel rushed, loud, or disposable. Every hand carries its
                own proportions, skin undertones, and rhythm—and deserves art composed specifically
                for it.
              </p>
              <p>
                Trained in precision dry cuticle work, soft-gel structure, and editorial micro
                painting, Elena brings calm technical rigor to an intimate studio bathed in warm
                morning light. From sheer bridal silk tips to sculpted cocoa tortoiseshell sets,
                each detail is balanced so your nails look refined both up close and three weeks later.
              </p>
              <p>
                Using HEMA-conscious formulas, curated neutral pigments, and strictly sanitized
                tools, every appointment is a restorative pause tailored completely around your comfort.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-[#302522]/12 pt-8">
              <div>
                <p className="font-serif text-2xl italic text-[#302522]">
                  {STUDIO_CONFIG.artistName}
                </p>
                <p className="mt-0.5 text-[12px] tracking-[0.12em] text-[#8C635E] uppercase">
                  {STUDIO_CONFIG.artistRole}
                </p>
              </div>
              <span className="hidden h-8 w-px bg-[#302522]/15 sm:block" aria-hidden="true" />
              <p className="text-[13px] text-[#5C4B46]">
                Editorial Bridal Specialist · Certified Russian Manicure &amp; Gel Sculpting
              </p>
            </div>
          </div>
        </div>

        {/* Full-width balanced proof strip below the split */}
        <div
          data-reveal-stagger
          className="mt-20 grid grid-cols-1 gap-8 border-t border-b border-[#302522]/12 py-10 sm:grid-cols-2 lg:grid-cols-4"
        >
          {HIGHLIGHTS.map((item) => (
            <div key={item.value} data-reveal-item className="space-y-1.5">
              <p className="font-serif text-3xl font-normal tabular-nums text-[#302522] md:text-4xl">
                {item.value}
              </p>
              <p className="max-w-[24ch] text-[13px] leading-[1.55] text-[#5C4B46]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
