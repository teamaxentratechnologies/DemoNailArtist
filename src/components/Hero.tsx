import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { STUDIO_CONFIG } from '../config/studio';
import { MagneticButton } from './MagneticButton';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onBookClick: () => void;
}

export function Hero({ onBookClick }: HeroProps) {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#241B19]"
    >
      {/* Full-bleed campaign background with GSAP parallax hook */}
      <div
        data-hero-parallax
        className="absolute inset-0 scale-[1.06] will-change-transform"
      >
        <ResilientImage
          src={STUDIO_CONFIG.heroImage}
          alt="Graceful hands with glossy sheer blush-nude almond gel nails resting on warm pleated ivory silk and travertine stone"
          loading="eager"
          containerClassName="h-full w-full"
          className="h-full w-full object-cover object-center"
          fallbackTitle="Nail Atelier"
        />
      </div>

      {/* Measured dual scrim for crisp editorial legibility */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#211816]/85 via-[#211816]/35 to-[#211816]/30"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#211816]/65 via-[#211816]/25 to-transparent"
        aria-hidden="true"
      />

      {/* Editorial asymmetrical hero foreground */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col justify-end px-6 pt-36 pb-14 md:px-10 md:pb-20 lg:px-14 lg:pb-24">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p
              data-hero-reveal
              className="mb-5 text-[12px] tracking-[0.22em] text-[#E8D9CE] uppercase"
            >
              Private Luxury Nail Studio
            </p>

            <h1
              data-hero-reveal
              className="max-w-3xl font-serif text-[clamp(2.75rem,6vw,5.25rem)] font-normal leading-[1.04] tracking-[-0.015em] text-[#FFFFFF]"
            >
              Where Art Meets <em className="font-normal italic text-[#EBCFD0]">Your</em> Fingertips.
            </h1>

            <p
              data-hero-reveal
              className="mt-6 max-w-xl text-[15px] leading-[1.7] font-light text-[#F8F5F0]/88 md:text-[16px]"
            >
              Elevate your style with beautifully crafted nail art, luxurious treatments,
              and personalized beauty experiences.
            </p>

            <div
              data-hero-reveal
              className="mt-9 flex flex-wrap items-center gap-4 sm:gap-6"
            >
              <MagneticButton>
                <button
                  type="button"
                  onClick={onBookClick}
                  className="inline-flex cursor-pointer items-center gap-2.5 bg-[#F8F5F0] px-7 py-4 text-[12px] font-medium tracking-[0.14em] text-[#302522] uppercase whitespace-nowrap shrink-0 transition-colors duration-300 hover:bg-[#EBCFD0]"
                >
                  <span>Book Your Appointment</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </MagneticButton>

              <a
                href="#portfolio"
                className="editorial-underline py-2 text-[13px] font-normal tracking-[0.12em] text-[#FFFFFF] uppercase whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
              >
                Explore Our Work
              </a>
            </div>
          </div>

          {/* Right-column understated editorial note + scroll cue */}
          <div
            data-hero-reveal
            className="flex items-end justify-between border-t border-[#FFFFFF]/20 pt-6 lg:col-span-4 lg:flex-col lg:items-end lg:border-t-0 lg:pt-0 lg:text-right"
          >
            <div className="space-y-1 text-[12px] tracking-[0.08em] text-[#F8F5F0]/80">
              <p>Bespoke Manicures · Bridal Sets</p>
              <p>Chrome · Micro French · Gel Extensions</p>
            </div>

            <a
              href="#about"
              aria-label="Scroll to About the Artist"
              className="mt-0 inline-flex items-center gap-2 text-[11px] tracking-[0.18em] text-[#E8D9CE] uppercase transition-colors hover:text-[#FFFFFF] lg:mt-10"
            >
              <span>Scroll</span>
              <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
