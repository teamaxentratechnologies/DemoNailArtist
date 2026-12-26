import { useState } from 'react';
import { ArrowUpRight, Clock } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../config/studio';
import { NailSwatchPlate } from './NailSwatchPlate';

interface ServicesSectionProps {
  onBookService: (serviceId: string) => void;
}

export function ServicesSection({ onBookService }: ServicesSectionProps) {
  const [activeId, setActiveId] = useState<string>(SERVICES[0].id);
  const activeService: ServiceItem =
    SERVICES.find((s) => s.id === activeId) ?? SERVICES[0];

  return (
    <section
      id="services"
      className="relative bg-[#FFFFFF] py-24 md:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        {/* Section Header */}
        <div
          data-reveal="up"
          className="mb-14 flex flex-col justify-between gap-6 border-b border-[#302522]/12 pb-10 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-[12px] tracking-[0.2em] text-[#8C635E] uppercase">
              Services &amp; Treatments
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2.2rem,4vw,3.5rem)] font-normal leading-[1.08] text-[#302522]">
              Crafted Rituals for <em className="italic">Modern</em> Hands.
            </h2>
          </div>

          <p className="max-w-sm text-[13px] leading-[1.65] text-[#5C4B46]">
            Starting prices shown below are illustrative demo pricing and may be
            customized by length, intricacy, and studio location.
          </p>
        </div>

        {/* Interactive Split: Treatment Menu List + Sticky Studio Swatch Preview */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Interactive 8-Service Editorial Index */}
          <div className="divide-y divide-[#302522]/10 border-t border-b border-[#302522]/10 lg:col-span-7">
            {SERVICES.map((service) => {
              const isSelected = service.id === activeId;
              return (
                <article
                  key={service.id}
                  onMouseEnter={() => setActiveId(service.id)}
                  onFocus={() => setActiveId(service.id)}
                  onClick={() => setActiveId(service.id)}
                  className={`group cursor-pointer py-7 transition-colors duration-300 ${
                    isSelected ? 'bg-[#F8F5F0]/80' : 'hover:bg-[#F8F5F0]/45'
                  }`}
                >
                  <div className="flex flex-col gap-5 px-2 sm:px-4 md:flex-row md:items-start md:justify-between">
                    <div className="flex flex-1 gap-5">
                      <span
                        className={`pt-1 font-sans text-[12px] tabular-nums tracking-[0.14em] transition-colors ${
                          isSelected ? 'text-[#8C635E]' : 'text-[#5C4B46]/60'
                        }`}
                      >
                        {service.index}.
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-serif text-[26px] font-normal leading-tight text-[#302522] transition-colors group-hover:text-[#8C635E] md:text-[28px]">
                          {service.title}
                        </h3>
                        <p className="mt-2 max-w-[54ch] text-[14px] leading-[1.68] font-light text-[#5C4B46]">
                          {service.description}
                        </p>

                        {/* Clean unboxed metadata row (zero pills) */}
                        <div className="mt-3.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-[#5C4B46]">
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5 text-[#8C635E]" strokeWidth={1.5} aria-hidden="true" />
                            <span className="tabular-nums">{service.duration}</span>
                          </span>
                          <span aria-hidden="true" className="text-[#302522]/25">·</span>
                          <span>{service.shapeLabel}</span>
                          <span aria-hidden="true" className="text-[#302522]/25">·</span>
                          <span>{service.finish}</span>
                        </div>

                        {/* Mobile compact swatch plate inside active card */}
                        {isSelected && (
                          <div className="mt-5 h-48 w-full overflow-hidden border border-[#302522]/8 lg:hidden">
                            <NailSwatchPlate
                              finish={service.swatch}
                              palette={service.palette}
                              title={service.finish}
                              subtitle={`${service.shapeLabel} · ${service.duration}`}
                              compact
                            />
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Right Price + Book Action */}
                    <div className="flex shrink-0 items-center justify-between gap-5 pl-9 md:flex-col md:items-end md:pl-0 md:text-right">
                      <div>
                        <p className="text-[11px] tracking-[0.12em] text-[#8C635E] uppercase">
                          Demo · From
                        </p>
                        <p className="font-serif text-[26px] leading-tight tabular-nums text-[#302522]">
                          {service.price}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onBookService(service.id);
                        }}
                        className={`inline-flex cursor-pointer items-center gap-1.5 border px-4 py-2 text-[11px] font-medium tracking-[0.14em] uppercase whitespace-nowrap shrink-0 transition-all duration-300 ${
                          isSelected
                            ? 'border-[#302522] bg-[#302522] text-[#F8F5F0] hover:bg-[#4B3A35]'
                            : 'border-[#302522]/25 bg-transparent text-[#302522] hover:border-[#302522] hover:bg-[#302522] hover:text-[#F8F5F0]'
                        }`}
                      >
                        <span>Book Now</span>
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Right: Desktop Sticky Interactive Nail Finish Study */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28 space-y-6">
              <div className="aspect-[4/5] w-full overflow-hidden border border-[#302522]/10 bg-[#F8F5F0]">
                <NailSwatchPlate
                  key={activeService.id}
                  finish={activeService.swatch}
                  palette={activeService.palette}
                  title={activeService.title}
                  subtitle={`${activeService.finish} · ${activeService.shapeLabel}`}
                />
              </div>

              <div className="flex items-end justify-between border-t border-[#302522]/12 pt-5">
                <div>
                  <p className="text-[11px] tracking-[0.16em] text-[#8C635E] uppercase">
                    Selected Treatment · {activeService.index}
                  </p>
                  <p className="mt-1 font-serif text-2xl text-[#302522]">
                    {activeService.price}{' '}
                    <span className="font-sans text-[12px] text-[#5C4B46]">
                      / approx. {activeService.duration}
                    </span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onBookService(activeService.id)}
                  className="editorial-underline cursor-pointer pb-0.5 text-[12px] font-medium tracking-[0.14em] text-[#302522] uppercase whitespace-nowrap shrink-0"
                >
                  Reserve Session
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
