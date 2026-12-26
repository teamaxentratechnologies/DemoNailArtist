import { Instagram } from 'lucide-react';
import { SERVICES, STUDIO_CONFIG } from '../config/studio';

const FOOTER_NAV = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

interface FooterProps {
  onBookService: (serviceId: string) => void;
}

export function Footer({ onBookService }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#302522] text-[#F8F5F0]">
      <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              className="font-serif text-2xl font-medium tracking-[0.22em] text-[#FFFFFF]"
            >
              {STUDIO_CONFIG.wordmark}
            </a>
            <p className="mt-5 max-w-xs text-[14px] leading-[1.7] font-light text-[#E8D9CE]/80">
              A quiet, editorial nail studio dedicated to sculpted silhouettes,
              healthy natural nails, and understated bespoke beauty.
            </p>
            <a
              href={STUDIO_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Follow ${STUDIO_CONFIG.brandName} on Instagram`}
              className="mt-6 inline-flex items-center gap-2 text-[12px] tracking-[0.14em] text-[#EBCFD0] uppercase transition-colors hover:text-[#FFFFFF]"
            >
              <Instagram className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              <span>{STUDIO_CONFIG.instagramHandle}</span>
            </a>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <p className="text-[11px] tracking-[0.18em] text-[#E8D9CE]/65 uppercase">
              Navigate
            </p>
            <ul className="mt-5 space-y-3 text-[14px] font-light text-[#F8F5F0]/85">
              {FOOTER_NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="editorial-underline transition-colors hover:text-[#FFFFFF]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <p className="text-[11px] tracking-[0.18em] text-[#E8D9CE]/65 uppercase">
              Services
            </p>
            <ul className="mt-5 space-y-3 text-[14px] font-light text-[#F8F5F0]/85">
              {SERVICES.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onBookService(service.id)}
                    className="editorial-underline cursor-pointer text-left transition-colors hover:text-[#FFFFFF]"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <p className="text-[11px] tracking-[0.18em] text-[#E8D9CE]/65 uppercase">
              Studio Contact
            </p>
            <div className="mt-5 space-y-3 text-[14px] font-light text-[#F8F5F0]/85">
              <p>
                {STUDIO_CONFIG.addressLine1}
                <br />
                {STUDIO_CONFIG.addressLine2}
              </p>
              <p>
                <a
                  href={`tel:${STUDIO_CONFIG.phoneHref}`}
                  className="editorial-underline"
                >
                  {STUDIO_CONFIG.phoneDisplay}
                </a>
              </p>
              <p className="text-[#E8D9CE]/75">{STUDIO_CONFIG.email}</p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Hairline */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[#E8D9CE]/15 pt-8 text-[12px] text-[#E8D9CE]/70 sm:flex-row sm:items-center">
          <p>
            © {year} {STUDIO_CONFIG.brandName}. Demo website crafted by{' '}
            {STUDIO_CONFIG.developerCredit}.
          </p>
          <p>Demo pricing, contacts &amp; sample reviews shown for showcase.</p>
        </div>
      </div>
    </footer>
  );
}
