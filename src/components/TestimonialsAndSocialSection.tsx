import { ArrowUpRight, Instagram, Star } from 'lucide-react';
import {
  INSTAGRAM_TILES,
  SAMPLE_TESTIMONIALS,
  STUDIO_CONFIG,
} from '../config/studio';
import { NailSwatchPlate } from './NailSwatchPlate';

export function TestimonialsAndSocialSection() {
  return (
    <>
      {/* Client Testimonials (Demo Showcase Content) */}
      <section
        id="reviews"
        className="relative bg-[#F8F5F0] py-24 md:py-32"
      >
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <div
            data-reveal="up"
            className="mb-14 flex flex-col justify-between gap-6 border-b border-[#302522]/12 pb-10 md:flex-row md:items-end"
          >
            <div className="max-w-2xl">
              <p className="text-[12px] tracking-[0.2em] text-[#8C635E] uppercase">
                Client Notes · Demo Showcase
              </p>
              <h2 className="mt-4 font-serif text-[clamp(2.2rem,4vw,3.5rem)] font-normal leading-[1.08] text-[#302522]">
                Love From <em className="italic">Our Clients.</em>
              </h2>
            </div>

            <p className="max-w-sm text-[12px] leading-[1.6] text-[#5C4B46]">
              The entries below are illustrative sample testimonials created for
              demo presentation and are ready to be replaced with verified guest reviews.
            </p>
          </div>

          <div
            data-reveal-stagger
            className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12"
          >
            {SAMPLE_TESTIMONIALS.map((item) => (
              <figure
                key={item.id}
                data-reveal-item
                className="flex flex-col justify-between border border-[#302522]/10 bg-[#FFFFFF] p-8 md:p-9"
              >
                <div>
                  <div
                    className="mb-6 flex items-center gap-1 text-[#B88D88]"
                    aria-label={`${item.rating} out of 5 stars (sample rating)`}
                  >
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-3.5 w-3.5 fill-current"
                        strokeWidth={1}
                        aria-hidden="true"
                      />
                    ))}
                  </div>

                  <blockquote className="font-serif text-[22px] leading-[1.48] font-normal italic text-[#302522]">
                    “{item.quote}”
                  </blockquote>
                </div>

                <figcaption className="mt-8 border-t border-[#302522]/10 pt-5">
                  <p className="text-[14px] font-medium text-[#302522]">
                    {item.name}
                  </p>
                  <p className="mt-0.5 text-[12px] text-[#8C635E]">
                    {item.occasion} · Sample Entry
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Lookbook Gallery */}
      <section className="relative bg-[#E8D9CE]/45 py-24 md:py-28">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <div
            data-reveal="up"
            className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end"
          >
            <div>
              <p className="text-[12px] tracking-[0.2em] text-[#8C635E] uppercase">
                On Instagram · {STUDIO_CONFIG.instagramHandle}
              </p>
              <h2 className="mt-4 font-serif text-[clamp(2rem,3.6vw,3.15rem)] font-normal leading-[1.1] text-[#302522]">
                A Little More <em className="italic">Nail Inspiration.</em>
              </h2>
            </div>

            <a
              href={STUDIO_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 border border-[#302522] px-6 py-3 text-[12px] font-medium tracking-[0.14em] text-[#302522] uppercase whitespace-nowrap shrink-0 transition-colors duration-300 hover:bg-[#302522] hover:text-[#F8F5F0]"
            >
              <Instagram className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              <span>Follow Us</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>

          <div
            data-reveal-stagger
            className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6"
          >
            {INSTAGRAM_TILES.map((tile) => (
              <a
                key={tile.id}
                href={STUDIO_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-reveal-item
                className="group relative aspect-[4/5] overflow-hidden border border-[#302522]/10 bg-[#F8F5F0]"
                aria-label={`${tile.caption} — View on Instagram`}
              >
                <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.06]">
                  <NailSwatchPlate
                    finish={tile.swatch}
                    palette={tile.palette}
                    title={tile.shapeLabel}
                    subtitle={tile.meta}
                    compact
                  />
                </div>

                <div className="absolute inset-0 flex flex-col justify-end bg-[#211816]/0 p-4 text-[#FFFFFF] opacity-0 transition-all duration-300 group-hover:bg-[#211816]/68 group-hover:opacity-100">
                  <p className="font-serif text-base leading-snug">{tile.caption}</p>
                  <p className="mt-2 inline-flex items-center gap-1 text-[11px] tracking-[0.12em] text-[#EBCFD0] uppercase">
                    <span>View Post</span>
                    <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
