import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SERVICES } from './config/studio';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ProcessAndValuesSection } from './components/ProcessAndValuesSection';
import { TestimonialsAndSocialSection } from './components/TestimonialsAndSocialSection';
import { BookingAndContactSection } from './components/BookingAndContactSection';
import { Footer } from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    SERVICES[0].id,
  );

  const scrollToBooking = useCallback((serviceId?: string) => {
    if (serviceId) {
      setSelectedServiceId(serviceId);
    }
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (prefersReducedMotion || !rootRef.current) return;

    const ctx = gsap.context(() => {
      // Hero staggered editorial entrance
      gsap.from('[data-hero-reveal]', {
        y: 28,
        opacity: 0,
        duration: 1.0,
        stagger: 0.11,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Subtle hero parallax depth (compositor-only transform)
      const heroParallax = document.querySelector('[data-hero-parallax]');
      if (heroParallax) {
        gsap.to(heroParallax, {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: '#home',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // Directional scroll reveals
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        const direction = el.dataset.reveal;
        const fromVars: gsap.TweenVars = {
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
        };

        if (direction === 'left') {
          fromVars.x = -34;
        } else if (direction === 'right') {
          fromVars.x = 34;
        } else {
          fromVars.y = 28;
        }

        gsap.from(el, fromVars);
      });

      // Staggered grids & proof strips
      gsap.utils.toArray<HTMLElement>('[data-reveal-stagger]').forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>('[data-reveal-item]');
        if (!items.length) return;
        gsap.from(items, {
          y: 24,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group,
            start: 'top 84%',
            once: true,
          },
        });
      });

      // Animated SVG line drawing across the 4-step work process
      const processLine = document.querySelector<SVGLineElement>('[data-process-line]');
      if (processLine) {
        gsap.to(processLine, {
          strokeDashoffset: 0,
          duration: 1.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: processLine,
            start: 'top 82%',
            once: true,
          },
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="min-h-screen bg-[#F8F5F0] text-[#302522]">
      <Navbar onBookClick={() => scrollToBooking()} />

      <main>
        <Hero onBookClick={() => scrollToBooking()} />
        <AboutSection />
        <ServicesSection onBookService={(id) => scrollToBooking(id)} />
        <PortfolioSection onBookService={(id) => scrollToBooking(id)} />
        <ProcessAndValuesSection />
        <TestimonialsAndSocialSection />
        <BookingAndContactSection
          selectedServiceId={selectedServiceId}
          onServiceChange={setSelectedServiceId}
        />
      </main>

      <Footer onBookService={(id) => scrollToBooking(id)} />
    </div>
  );
}
