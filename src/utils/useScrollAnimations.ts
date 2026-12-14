import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export function useScrollAnimations(
  containerRef: React.RefObject<HTMLElement | null>,
  routeKey: string
) {
  // Smooth scroll with Lenis synchronized to GSAP ticker
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  // Re-bind section reveals, staggers, and image parallax cleanly on route change
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);

    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray<HTMLElement>('[data-reveal-section]', container);
      sections.forEach((section) => {
        gsap.fromTo(
          section,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.48,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: section,
              start: 'top 95%',
              once: true,
              fastScrollEnd: true,
            },
          }
        );
      });

      const staggerGroups = gsap.utils.toArray<HTMLElement>('[data-reveal-stagger]', container);
      staggerGroups.forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>('[data-stagger-item]');
        if (items.length === 0) return;
        gsap.fromTo(
          items,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.42,
            stagger: 0.055,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: group,
              start: 'top 94%',
              once: true,
              fastScrollEnd: true,
            },
          }
        );
      });

      const parallaxTargets = gsap.utils.toArray<HTMLElement>('[data-parallax-img]', container);
      parallaxTargets.forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.45,
            },
          }
        );
      });
    }, container);

    return () => {
      window.clearTimeout(timer);
      ctx.revert();
    };
  }, [containerRef, routeKey]);
}
