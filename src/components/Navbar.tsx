import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { STUDIO_CONFIG } from '../config/studio';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  onBookClick: () => void;
}

export function Navbar({ onBookClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const handleMobileBook = () => {
    setMobileOpen(false);
    onBookClick();
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out ${
          scrolled || mobileOpen
            ? 'border-b border-[#302522]/10 bg-[#F8F5F0]/95 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-8 px-6 md:px-10 lg:px-14">
          {/* Zone 1: Single text wordmark */}
          <a
            href="#home"
            onClick={handleLinkClick}
            className={`font-serif text-[20px] font-medium tracking-[0.22em] whitespace-nowrap shrink-0 transition-colors duration-300 md:text-[22px] ${
              scrolled || mobileOpen ? 'text-[#302522]' : 'text-[#FFFFFF]'
            }`}
          >
            {STUDIO_CONFIG.wordmark}
          </a>

          {/* Zone 2: Clean single-line typography navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`editorial-underline text-[13px] font-normal tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors duration-300 ${
                  scrolled
                    ? 'text-[#302522]/85 hover:text-[#302522]'
                    : 'text-[#FFFFFF]/90 hover:text-[#FFFFFF]'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action button */}
          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={onBookClick}
              className={`hidden cursor-pointer border px-5 py-2.5 text-[12px] font-medium tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-all duration-300 sm:inline-flex ${
                scrolled
                  ? 'border-[#302522] bg-[#302522] text-[#F8F5F0] hover:bg-transparent hover:text-[#302522]'
                  : 'border-[#FFFFFF]/80 bg-[#FFFFFF]/12 text-[#FFFFFF] backdrop-blur-xs hover:bg-[#FFFFFF] hover:text-[#302522]'
              }`}
            >
              Book Appointment
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className={`inline-flex h-11 w-11 cursor-pointer items-center justify-center transition-colors lg:hidden ${
                scrolled || mobileOpen ? 'text-[#302522]' : 'text-[#FFFFFF]'
              }`}
            >
              {mobileOpen ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Height Animated Menu Drawer */}
      <div
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-[#F8F5F0] px-8 pt-28 pb-10 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden ${
          mobileOpen
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-4 opacity-0'
        }`}
        aria-hidden={!mobileOpen}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#302522]/10">
          {NAV_LINKS.map((link, idx) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              style={{ transitionDelay: mobileOpen ? `${idx * 45}ms` : '0ms' }}
              className={`flex items-baseline justify-between py-5 font-serif text-3xl text-[#302522] transition-all duration-500 hover:text-[#8C635E] ${
                mobileOpen ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
              }`}
            >
              <span>{link.label}</span>
              <span className="font-sans text-xs tabular-nums tracking-[0.12em] text-[#8C635E]">
                0{idx + 1}
              </span>
            </a>
          ))}
        </nav>

        <div className="space-y-5">
          <button
            type="button"
            onClick={handleMobileBook}
            className="w-full cursor-pointer bg-[#302522] px-6 py-4 text-xs font-medium tracking-[0.14em] text-[#F8F5F0] uppercase transition-colors hover:bg-[#4B3A35]"
          >
            Book Appointment
          </button>
          <p className="text-center text-xs text-[#5C4B46]">
            {STUDIO_CONFIG.addressLine1} · {STUDIO_CONFIG.instagramHandle}
          </p>
        </div>
      </div>
    </>
  );
}
