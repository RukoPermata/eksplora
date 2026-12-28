'use client';

import * as React from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BackToTopButton } from '@/components/layout/back-to-top-button';

gsap.registerPlugin(ScrollTrigger);

interface HomeMotionOrchestratorProps {
  children: React.ReactNode;
}

/**
 * Mengatur koreografi animasi GSAP pada Homepage Eksplora:
 * - Menghormati `prefers-reduced-motion: reduce` (ui-ux-pro-max UX guideline).
 * - Menggunakan `gsap.context()` agar aman terhadap React 19 Strict Mode.
 * - Parallax hanya pada layer background gambar, tidak pernah pada teks/kontrol.
 */
export function HomeMotionOrchestrator({ children }: HomeMotionOrchestratorProps) {
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const progressRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // 1. Scroll progress bar di tepi atas layar
        if (progressRef.current) {
          gsap.fromTo(
            progressRef.current,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: root,
                start: 'top top',
                end: 'bottom bottom',
                scrub: 0.25,
              },
            },
          );
        }

        // 2. Hero entrance choreography (ringan & elegan)
        const heroBg = root.querySelector<HTMLElement>('[data-gsap="hero-bg"]');
        const heroItems = root.querySelectorAll<HTMLElement>('[data-gsap="hero-item"]');

        const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        if (heroBg) {
          heroTl.fromTo(
            heroBg,
            { scale: 1.09 },
            { scale: 1.02, duration: 1.4, ease: 'power2.out' },
            0,
          );
        }

        if (heroItems.length > 0) {
          heroTl.from(
            heroItems,
            {
              y: 22,
              opacity: 0,
              duration: 0.72,
              stagger: 0.09,
              clearProps: 'transform,opacity',
            },
            0.12,
          );
        }

        // 3. Animasi halus pada ikon scroll indicator di Hero
        const scrollArrow = root.querySelector<HTMLElement>('[data-gsap="scroll-float"]');
        if (scrollArrow) {
          gsap.to(scrollArrow, {
            y: 4,
            duration: 1.6,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          });
        }

        // 4. Parallax background layer saja (dibatasi overflow-hidden wrapper)
        const parallaxLayers = gsap.utils.toArray<HTMLElement>(
          '[data-gsap="parallax-bg"]',
          root,
        );
        parallaxLayers.forEach((layer) => {
          const speed = Number(layer.dataset.parallaxSpeed ?? '10');
          gsap.fromTo(
            layer,
            { yPercent: speed * -0.4 },
            {
              yPercent: speed,
              ease: 'none',
              scrollTrigger: {
                trigger: layer.parentElement,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.6,
              },
            },
          );
        });

        // 5. Scroll reveal untuk header section & blok editorial
        const reveals = gsap.utils.toArray<HTMLElement>('[data-gsap="reveal"]', root);
        reveals.forEach((el) => {
          gsap.from(el, {
            y: 16,
            opacity: 0,
            duration: 0.6,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          });
        });

        // 6. Stagger reveal untuk grid kategori, destinasi unggulan, dan pengalaman
        const groups = gsap.utils.toArray<HTMLElement>('[data-gsap="stagger-group"]', root);
        groups.forEach((group) => {
          const items = group.querySelectorAll<HTMLElement>('[data-gsap="stagger-item"]');
          if (items.length === 0) return;

          gsap.from(items, {
            y: 22,
            opacity: 0,
            duration: 0.62,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: group,
              start: 'top 85%',
              once: true,
            },
          });
        });
      }, root);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={rootRef} className="relative">
      <div
        ref={progressRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2.5px] origin-left scale-x-0 bg-gradient-to-r from-[#173b36] to-[#2e7c6a]"
      />
      {children}
      <BackToTopButton />
    </div>
  );
}
