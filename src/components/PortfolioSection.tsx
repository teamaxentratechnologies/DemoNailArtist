import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  type PortfolioCategory,
  type PortfolioItem,
} from '../config/studio';
import { NailSwatchPlate } from './NailSwatchPlate';
import { ResilientImage } from './ResilientImage';

interface PortfolioSectionProps {
  onBookService: (serviceId: string) => void;
}

export function PortfolioSection({ onBookService }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] =
    useState<PortfolioCategory>('All Designs');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All Designs') return PORTFOLIO_ITEMS;
    return PORTFOLIO_ITEMS.filter(
      (item) =>
        item.category === activeCategory ||
        item.secondaryCategories?.includes(activeCategory),
    );
  }, [activeCategory]);

  const activeItem: PortfolioItem | null =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length,
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length,
        );
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, filteredItems.length]);

  const handleCategoryChange = (cat: PortfolioCategory) => {
    setActiveCategory(cat);
    setLightboxIndex(null);
  };

  const handlePrev = () => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredItems.length) % filteredItems.length,
    );
  };

  const handleNext = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length,
    );
  };

  return (
    <section
      id="portfolio"
      className="relative bg-[#F8F5F0] py-24 md:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        {/* Heading + Filter Row */}
        <div data-reveal="up" className="mb-12 flex flex-col gap-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-[12px] tracking-[0.2em] text-[#8C635E] uppercase">
                Curated Lookbook
              </p>
              <h2 className="mt-4 font-serif text-[clamp(2.2rem,4vw,3.5rem)] font-normal leading-[1.08] text-[#302522]">
                Nail Art <em className="italic">Portfolio.</em>
              </h2>
            </div>

            <p className="max-w-sm text-[13px] leading-[1.65] text-[#5C4B46]">
              Explore editorial nail photography paired with bespoke studio color
              and silhouette studies. Select any plate to view full details.
            </p>
          </div>

          {/* Functional Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter nail designs by category"
            className="flex items-center gap-6 overflow-x-auto border-b border-[#302522]/12 pb-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(category)}
                  className={`editorial-underline cursor-pointer pb-1 text-[13px] whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'font-medium text-[#302522]'
                      : 'font-normal text-[#5C4B46] hover:text-[#302522]'
                  }`}
                  data-active={isActive ? 'true' : 'false'}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Pinterest-inspired CSS Columns Masonry Grid */}
        <div
          key={activeCategory}
          className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3 xl:gap-7 xl:space-y-7"
        >
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              style={{ animationDelay: `${idx * 55}ms` }}
              className="portfolio-item-enter group relative block w-full cursor-pointer break-inside-avoid overflow-hidden bg-[#FFFFFF] text-left opacity-0 focus-visible:outline-2"
              aria-label={`Open ${item.title} in lightbox`}
            >
              <div className={`relative w-full overflow-hidden ${item.aspectClass}`}>
                {item.type === 'photo' && item.image ? (
                  <ResilientImage
                    src={item.image}
                    alt={item.alt}
                    containerClassName="h-full w-full"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    fallbackTitle={item.title}
                  />
                ) : (
                  <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.05]">
                    <NailSwatchPlate
                      finish={item.swatch ?? 'sheer-nude'}
                      palette={item.palette ?? ['#F4EDE6', '#E8D9CE', '#B88D88']}
                      title={item.plateNumber}
                      subtitle={item.category}
                    />
                  </div>
                )}

                {/* Hover editorial scrim + expand cue */}
                <div className="pointer-events-none absolute inset-0 flex flex-col justify-between bg-[#211816]/0 p-5 transition-colors duration-400 group-hover:bg-[#211816]/32">
                  <div className="flex justify-end">
                    <span className="inline-flex h-9 w-9 translate-y-1 items-center justify-center rounded-full bg-[#F8F5F0]/90 text-[#302522] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <Expand className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </div>

              {/* Clean unboxed metadata footer */}
              <div className="flex items-baseline justify-between gap-4 border-t border-[#302522]/8 px-5 py-4">
                <div className="min-w-0">
                  <h3 className="truncate font-serif text-[21px] font-normal leading-tight text-[#302522] transition-colors group-hover:text-[#8C635E]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[12px] text-[#5C4B46]">
                    {item.category} <span aria-hidden="true">·</span> {item.duration}
                  </p>
                </div>
                <span className="shrink-0 text-[11px] tracking-[0.12em] text-[#8C635E] uppercase">
                  {item.plateNumber}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Editorial Lightbox */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1715]/92 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative grid max-h-[92svh] w-full max-w-5xl grid-cols-1 overflow-y-auto bg-[#F8F5F0] md:grid-cols-12 md:overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#F8F5F0]/90 text-[#302522] transition-colors hover:bg-[#302522] hover:text-[#F8F5F0]"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>

            {/* Media Column */}
            <div className="relative flex min-h-[320px] items-center justify-center bg-[#ECE3DA] md:col-span-7 md:min-h-[540px]">
              {activeItem.type === 'photo' && activeItem.image ? (
                <ResilientImage
                  src={activeItem.image}
                  alt={activeItem.alt}
                  loading="eager"
                  containerClassName="h-full w-full"
                  className="h-full max-h-[70svh] w-full object-cover md:max-h-[85svh]"
                  fallbackTitle={activeItem.title}
                />
              ) : (
                <div className="h-full min-h-[360px] w-full md:min-h-[540px]">
                  <NailSwatchPlate
                    finish={activeItem.swatch ?? 'sheer-nude'}
                    palette={activeItem.palette ?? ['#F4EDE6', '#E8D9CE', '#B88D88']}
                    title={activeItem.title}
                    subtitle={activeItem.plateNumber}
                  />
                </div>
              )}

              {/* Prev / Next Controls */}
              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous design"
                    className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#F8F5F0]/90 text-[#302522] transition-colors hover:bg-[#302522] hover:text-[#F8F5F0]"
                  >
                    <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next design"
                    className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#F8F5F0]/90 text-[#302522] transition-colors hover:bg-[#302522] hover:text-[#F8F5F0]"
                  >
                    <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                </>
              )}
            </div>

            {/* Detail Column */}
            <div className="flex flex-col justify-between p-8 md:col-span-5 md:p-10">
              <div>
                <p className="text-[11px] tabular-nums tracking-[0.18em] text-[#8C635E] uppercase">
                  {activeItem.plateNumber} · {lightboxIndex + 1} / {filteredItems.length}
                </p>

                <h3 className="mt-4 font-serif text-3xl font-normal leading-[1.12] text-[#302522] md:text-[34px]">
                  {activeItem.title}
                </h3>

                <p className="mt-2 text-[13px] text-[#8C635E]">
                  {activeItem.category} <span aria-hidden="true">·</span> {activeItem.duration}
                </p>

                <p className="mt-6 text-[14px] leading-[1.75] font-light text-[#5C4B46]">
                  {activeItem.notes}
                </p>

                <div className="mt-8 border-t border-[#302522]/12 pt-5">
                  <p className="text-[11px] tracking-[0.14em] text-[#8C635E] uppercase">
                    Palette Notes
                  </p>
                  <p className="mt-2 text-[13px] text-[#302522]">
                    {activeItem.shades.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="mt-10 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const id = activeItem.serviceId;
                    setLightboxIndex(null);
                    onBookService(id);
                  }}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-[#302522] px-6 py-3.5 text-[12px] font-medium tracking-[0.14em] text-[#F8F5F0] uppercase transition-colors hover:bg-[#4B3A35]"
                >
                  <span>Book This Look</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
                <div className="flex items-center justify-between pt-2 text-[12px] text-[#5C4B46]">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="editorial-underline cursor-pointer"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="editorial-underline cursor-pointer"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
