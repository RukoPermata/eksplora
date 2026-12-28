'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { HeroSearchBar } from '@/features/home/hero-search-bar';

export interface HeroSlideItem {
  slug: string;
  title: string;
  districtName: string;
  imageUrl: string;
}

interface HeroShowcaseProps {
  regionName: string;
  appName: string;
  slides: HeroSlideItem[];
  fallbackImageUrl: string;
}

function getShortLabel(title: string): string {
  return title
    .replace(/^Kawasan\s+/i, '')
    .replace(/\s*\([^)]*\)\s*$/g, '')
    .trim();
}

const TRACK_TRANSITION = 'transform 560ms cubic-bezier(0.22, 1, 0.36, 1)';
const COPY_COUNT = 5;
const MIDDLE_COPY = 2;

export function HeroShowcase({
  regionName,
  appName,
  slides,
  fallbackImageUrl,
}: HeroShowcaseProps) {
  const safeSlides = React.useMemo<HeroSlideItem[]>(() => {
    if (slides.length > 0) return slides;
    return [
      {
        slug: '',
        title: regionName,
        districtName: 'Sumatera Barat',
        imageUrl: fallbackImageUrl,
      },
    ];
  }, [slides, regionName, fallbackImageUrl]);

  const total = safeSlides.length;
  const isInfinite = total > 1;
  const basePos = isInfinite ? total * MIDDLE_COPY : 0;

  const [pos, setPos] = React.useState(basePos);
  const [animateTrack, setAnimateTrack] = React.useState(true);

  const activeIndex = ((pos % total) + total) % total;

  // Track digandakan (5 salinan) agar klik kiri/kanan bisa meluncur mulus tanpa putus
  const trackItems = React.useMemo(() => {
    if (!isInfinite) return [{ slide: safeSlides[0], slideIndex: 0, trackIdx: 0 }];
    const items: Array<{ slide: HeroSlideItem; slideIndex: number; trackIdx: number }> = [];
    for (let copy = 0; copy < COPY_COUNT; copy += 1) {
      for (let i = 0; i < total; i += 1) {
        items.push({
          slide: safeSlides[i],
          slideIndex: i,
          trackIdx: copy * total + i,
        });
      }
    }
    return items;
  }, [safeSlides, total, isInfinite]);

  const normalizeSilently = React.useCallback(
    (targetPos: number) => {
      const normalized = total * MIDDLE_COPY + (((targetPos % total) + total) % total);
      setAnimateTrack(false);
      setPos(normalized);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setAnimateTrack(true);
        });
      });
    },
    [total],
  );

  const moveBy = React.useCallback(
    (delta: number) => {
      if (!isInfinite || delta === 0) return;
      setAnimateTrack(true);
      setPos((prev) => {
        const next = prev + delta;
        // Jika pengguna menekan tombol sangat cepat hingga mendekati ujung buffer, reset ke tengah
        if (next < total || next >= total * (COPY_COUNT - 1)) {
          return total * MIDDLE_COPY + (((next % total) + total) % total);
        }
        return next;
      });
    },
    [isInfinite, total],
  );

  const handleTrackTransitionEnd = (event: React.TransitionEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget || event.propertyName !== 'transform') return;
    if (!isInfinite) return;
    if (pos < total * MIDDLE_COPY || pos >= total * (MIDDLE_COPY + 1)) {
      normalizeSilently(pos);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (!isInfinite) return;
    if (
      event.target instanceof HTMLInputElement ||
      event.target instanceof HTMLTextAreaElement ||
      event.target instanceof HTMLSelectElement
    ) {
      return;
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      moveBy(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      moveBy(1);
    }
  };

  // Hitung translateX untuk 5 slot terlihat di desktop (slot tengah = index 2 dari 0..4)
  const desktopOffsetPercent = (2 - pos) * 20;
  // Hitung translateX untuk 1 slot terlihat di mobile
  const mobileOffsetPercent = -pos * 100;

  return (
    <section
      aria-label={`Sorotan wisata ${regionName}`}
      onKeyDown={handleKeyDown}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-dark-charcoal pt-28"
    >
      {/* Background crossfade layers dengan parallax GSAP */}
      <div
        data-gsap="parallax-bg"
        data-parallax-speed="10"
        className="pointer-events-none absolute -top-[10%] left-0 h-[120%] w-full will-change-transform"
      >
        <div data-gsap="hero-bg" className="relative h-full w-full">
          {safeSlides.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <img
                key={`${slide.slug || 'fallback'}-${idx}`}
                src={slide.imageUrl}
                alt={
                  isActive
                    ? `Panorama ${slide.title}, ${slide.districtName}`
                    : ''
                }
                aria-hidden={!isActive}
                loading={idx === 0 ? 'eager' : 'lazy'}
                className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none ${
                  isActive ? 'scale-100 opacity-100' : 'scale-[1.03] opacity-0'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Scrim agar headline & rail bawah tetap kontras di atas foto apa pun */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/50 via-slate-950/40 to-slate-950/80"
        aria-hidden="true"
      />

      {/* Spacer atas untuk menyeimbangkan posisi headline di tengah viewport */}
      <div className="hidden sm:block sm:h-4" aria-hidden="true" />

      {/* Konten utama tengah (Headline + Search + CTA) */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center gap-7 px-4 py-10 text-center sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-5">
          <h1
            data-gsap="hero-item"
            className="text-[clamp(2.1rem,5.5vw,5.25rem)] font-normal leading-[1.1] tracking-[-0.04em] text-white text-balance"
          >
            Temukan pesona
            <br />
            <strong className="font-bold">{regionName}</strong>
          </h1>

          <p
            data-gsap="hero-item"
            className="max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg"
          >
            Jelajahi Puncak Lawang, Danau Maninjau, Ngarai Sianok, kuliner khas
            Minang, dan susun perjalanan terbaik bersama {appName}.
          </p>
        </div>

        <div data-gsap="hero-item" className="w-full max-w-4xl">
          <HeroSearchBar />
        </div>

        <div
          data-gsap="hero-item"
          className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-semibold text-white"
        >
          <Link
            href="#destinations"
            className="inline-flex min-h-11 items-center gap-2 transition-opacity hover:opacity-85 hover:underline"
          >
            Jelajahi Sekarang <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link
            href="#ai-recommendation"
            className="inline-flex min-h-11 items-center gap-2 transition-opacity hover:opacity-85 hover:underline"
          >
            <Sparkles size={16} aria-hidden="true" /> Temukan dengan AI
          </Link>
        </div>
      </div>

      {/* Rail destinasi bawah ala Wonderful Indonesia (geser horizontal mulus) */}
      <div
        data-gsap="hero-item"
        className="relative z-10 w-full px-4 pb-8 pt-4 sm:px-6 sm:pb-10 lg:px-8"
      >
        <div className="mx-auto flex w-full max-w-6xl items-center gap-3 sm:gap-6">
          {/* Tombol Sebelumnya */}
          {isInfinite ? (
            <button
              type="button"
              onClick={() => moveBy(-1)}
              aria-label="Destinasi sebelumnya"
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/50 bg-slate-950/35 text-white backdrop-blur-sm transition hover:border-white hover:bg-white hover:text-dark-charcoal active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
          ) : (
            <div className="w-10 shrink-0" aria-hidden="true" />
          )}

          {/* Track garis + pointer segitiga + viewport geser */}
          <div className="relative flex min-w-0 flex-1 flex-col items-center">
            <div
              className="relative mb-3.5 h-px w-full bg-gradient-to-r from-transparent via-white/75 to-transparent"
              aria-hidden="true"
            >
              <span className="absolute left-1/2 top-0 -translate-x-1/2 border-x-[6px] border-t-[7px] border-x-transparent border-t-white" />
            </div>

            {/* Desktop: track geser halus 5 slot (mask pudar di tepi kiri/kanan) */}
            <div
              className="hidden w-full overflow-hidden md:block"
              style={{
                maskImage:
                  'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
                WebkitMaskImage:
                  'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
              }}
            >
              <div
                onTransitionEnd={handleTrackTransitionEnd}
                className="flex will-change-transform motion-reduce:transition-none"
                style={{
                  transform: `translate3d(${desktopOffsetPercent}%, 0, 0)`,
                  transition: animateTrack ? TRACK_TRANSITION : 'none',
                }}
              >
                {trackItems.map(({ slide, trackIdx }) => {
                  const delta = trackIdx - pos;
                  const distance = Math.abs(delta);
                  const isActive = delta === 0;
                  const shortTitle = getShortLabel(slide.title);

                  return (
                    <div
                      key={`d-${trackIdx}-${slide.slug}`}
                      className="flex w-1/5 shrink-0 flex-col items-center justify-start px-2 text-center"
                    >
                      {isActive && slide.slug ? (
                        <Link
                          href={`/destinations/${slide.slug}`}
                          title={`Lihat detail ${slide.title}`}
                          className="group flex flex-col items-center gap-0.5 transition-all duration-500 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                        >
                          <span className="scale-100 text-base font-semibold leading-snug tracking-tight text-white transition-all duration-500 group-hover:underline">
                            {shortTitle}
                          </span>
                          <span className="translate-y-0 text-[11px] font-medium text-white/75 opacity-100 transition-all duration-500">
                            {slide.districtName}
                          </span>
                        </Link>
                      ) : (
                        <button
                          type="button"
                          onClick={() => moveBy(delta)}
                          tabIndex={distance <= 2 ? 0 : -1}
                          aria-label={`Tampilkan ${slide.title}`}
                          className={`flex w-full cursor-pointer flex-col items-center gap-0.5 pt-0.5 transition-all duration-500 ease-out hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                            distance === 1
                              ? 'scale-[0.94] text-sm font-medium text-white/65'
                              : distance === 2
                                ? 'scale-[0.88] text-sm font-medium text-white/35'
                                : 'scale-[0.85] text-sm font-medium text-white/15'
                          }`}
                        >
                          <span className="max-w-full truncate">{shortTitle}</span>
                          <span
                            className="pointer-events-none -translate-y-1 text-[11px] font-medium text-white/70 opacity-0 transition-all duration-300"
                            aria-hidden="true"
                          >
                            {slide.districtName}
                          </span>
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Mobile: track geser halus 1 slot + titik indikator */}
            <div className="w-full overflow-hidden md:hidden">
              <div
                onTransitionEnd={handleTrackTransitionEnd}
                className="flex will-change-transform motion-reduce:transition-none"
                style={{
                  transform: `translate3d(${mobileOffsetPercent}%, 0, 0)`,
                  transition: animateTrack ? TRACK_TRANSITION : 'none',
                }}
              >
                {trackItems.map(({ slide, trackIdx }) => {
                  const isActive = trackIdx === pos;
                  return (
                    <div
                      key={`m-${trackIdx}-${slide.slug}`}
                      className="flex w-full shrink-0 flex-col items-center gap-0.5 px-2 text-center"
                    >
                      {isActive && slide.slug ? (
                        <Link
                          href={`/destinations/${slide.slug}`}
                          className="text-base font-semibold text-white hover:underline"
                        >
                          {getShortLabel(slide.title)}
                        </Link>
                      ) : (
                        <span className="text-base font-semibold text-white/90">
                          {getShortLabel(slide.title)}
                        </span>
                      )}
                      <span className="text-[11px] font-medium text-white/75">
                        {slide.districtName}
                      </span>
                    </div>
                  );
                })}
              </div>

              {isInfinite && (
                <div
                  className="mt-2 flex items-center justify-center gap-1.5"
                  aria-hidden="true"
                >
                  {safeSlides.map((slide, idx) => (
                    <span
                      key={`dot-${slide.slug}-${idx}`}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx === activeIndex ? 'w-4 bg-white' : 'w-1.5 bg-white/40'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Tombol Berikutnya */}
          {isInfinite ? (
            <button
              type="button"
              onClick={() => moveBy(1)}
              aria-label="Destinasi berikutnya"
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/50 bg-slate-950/35 text-white backdrop-blur-sm transition hover:border-white hover:bg-white hover:text-dark-charcoal active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          ) : (
            <div className="w-10 shrink-0" aria-hidden="true" />
          )}
        </div>
      </div>
    </section>
  );
}
