import Link from 'next/link';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Compass,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { Footer } from '@/components/layout/footer';
import { Navbar } from '@/components/layout/navbar';
import { HomeMotionOrchestrator } from '@/components/motion/home-motion-orchestrator';
import { AiSpotlightSection } from '@/features/home/ai-spotlight';
import { HeroSearchBar } from '@/features/home/hero-search-bar';
import { siteConfig } from '@/lib/site-config';
import {
  DOMAIN_META_MAP,
  TOURISM_DOMAINS,
  fetchMasterData,
  fetchTourismList,
  requestRecommendations,
} from '@/lib/tourism-api';
import type {
  PublicDistrict,
  PublicRecommendationEntry,
  PublicTourismItem,
  TourismItemType,
} from '@eksplora/types';

export const dynamic = 'force-dynamic';

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1602154663343-89fe0bf541ab?auto=format&fit=crop&w=1800&q=85';

const CTA_IMAGE =
  'https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?auto=format&fit=crop&w=1800&q=85';

const MORE_TO_EXPLORE_CARDS = [
  {
    eyebrow: 'Kuliner Khas',
    title: 'Pengalaman Kuliner Lokal',
    description:
      'Cicipi Itiak Lado Mudo Koto Gadang, palai rinuak Maninjau, kopi lereng Matur, dan katupek gulai paku.',
    cta: 'Jelajahi cita rasa',
    href: '/explore?type=CULINARY',
    imageUrl:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80',
    gradient: 'from-amber-950 via-orange-900 to-amber-800',
  },
  {
    eyebrow: 'Akomodasi',
    title: 'Penginapan & Eco-Lodge Pilihan',
    description:
      'Bangun pagi dengan panorama Danau Maninjau atau udara sejuk berkabut di Puncak Lawang.',
    cta: 'Lihat penginapan',
    href: '/explore?type=ACCOMMODATION',
    imageUrl:
      'https://images.unsplash.com/photo-1539367628448-4bc5c9d171c8?auto=format&fit=crop&w=1200&q=80',
    gradient: 'from-emerald-950 via-teal-900 to-emerald-800',
  },
  {
    eyebrow: 'Event & Aktivitas',
    title: 'Kalender Budaya Musiman',
    description:
      'Ikuti Festival Pesona Danau Maninjau, kejuaraan paralayang Puncak Lawang, dan agenda seni nagari.',
    cta: 'Lihat agenda',
    href: '/explore?type=EVENT',
    imageUrl:
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80',
    gradient: 'from-orange-950 via-rose-900 to-amber-800',
  },
  {
    eyebrow: 'Pemandu & Panduan',
    title: 'Catatan Perjalanan & Rute Lokal',
    description:
      'Panduan jalur Kelok 44, transportasi resmi, dan pemandu wisata bersertifikasi untuk perjalanan nyaman.',
    cta: 'Temukan pemandu',
    href: '/explore?type=TOUR_GUIDE',
    imageUrl:
      'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=80',
    gradient: 'from-slate-950 via-teal-950 to-slate-800',
  },
];

export default async function HomePage() {
  let districts: PublicDistrict[] = [];
  let domainCounts: Record<TourismItemType, number> = {
    DESTINATION: 0,
    CULINARY: 0,
    ACCOMMODATION: 0,
    TRANSPORTATION: 0,
    TOUR_GUIDE: 0,
    EVENT: 0,
  };
  let destinations: PublicTourismItem[] = [];
  let initialMatch: PublicRecommendationEntry | null = null;
  let apiOffline = false;

  try {
    const [master, destRes, aiRes] = await Promise.all([
      fetchMasterData(),
      fetchTourismList({ type: 'DESTINATION', limit: 6, sort: 'popular' }),
      requestRecommendations({
        interests: ['alam', 'danau'],
        preferredTypes: ['DESTINATION'],
        budgetMax: 150000,
        travelGroup: 'FAMILY',
      }),
    ]);
    districts = master.districts;
    domainCounts = master.domainCounts;
    destinations = destRes.items;
    initialMatch = aiRes.items[0] ?? null;
  } catch {
    apiOffline = true;
  }

  const leadDestination = destinations[0];
  const stackedDestinations = destinations.slice(1, 3);
  const wideDestination = destinations[3];

  return (
    <HomeMotionOrchestrator>
      <div id="top" className="flex min-h-screen flex-col bg-background text-foreground">
        {/* A. Navigation Bar */}
        <Navbar transparentOnTop />

        <main className="flex-1">
          {/* B. Hero Section */}
          <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-dark-charcoal pb-16 pt-24">
            <div
              data-gsap="parallax-bg"
              data-parallax-speed="10"
              className="pointer-events-none absolute -top-[8%] left-0 h-[116%] w-full will-change-transform"
            >
              <img
                src={HERO_IMAGE}
                alt={`Panorama pegunungan dan lembah berkabut di ${siteConfig.regionName}`}
                data-gsap="hero-bg"
                className="h-full w-full object-cover"
              />
            </div>
            <div
              className="absolute inset-0 bg-gradient-to-r from-dark-charcoal/90 via-dark-charcoal/65 to-dark-charcoal/30"
              aria-hidden="true"
            />

            <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8">
              <div className="flex max-w-3xl flex-col gap-6">
                <div
                  data-gsap="hero-item"
                  className="inline-flex items-center gap-2 self-start rounded-full border border-white/25 bg-dark-charcoal/75 px-4 py-1.5 backdrop-blur-sm"
                >
                  <Compass className="h-4 w-4 text-inverse-primary" aria-hidden="true" />
                  <span className="text-xs font-semibold tracking-[0.025em] text-white">
                    {siteConfig.tagline} • {siteConfig.regionName}
                  </span>
                </div>

                <h1
                  data-gsap="hero-item"
                  className="font-editorial text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-white text-balance sm:text-5xl lg:text-[64px] lg:leading-[72px]"
                >
                  Temukan Pesona Tersembunyi di {siteConfig.regionName}.
                </h1>

                <p
                  data-gsap="hero-item"
                  className="max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg"
                >
                  Jelajahi Puncak Lawang, Danau Maninjau, Ngarai Sianok, kuliner khas Minang, dan
                  susun perjalanan terbaik bersama {siteConfig.appName}.
                </p>

                <div data-gsap="hero-item" className="flex flex-wrap items-center gap-4">
                  <Link
                    href="#destinations"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-8 text-sm font-semibold text-accent-foreground transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span>Jelajahi Sekarang</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>

                  <Link
                    href="#ai-recommendation"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/40 bg-white/15 px-8 text-sm font-semibold text-white backdrop-blur-sm transition-colors duration-150 hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    <span>Temukan dengan AI</span>
                  </Link>
                </div>
              </div>

              <div data-gsap="hero-item">
                <HeroSearchBar />
              </div>

              <a
                href="#categories"
                data-gsap="hero-item"
                className="inline-flex items-center gap-2 self-start pt-2 text-white/85 transition-colors duration-150 hover:text-white"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/40">
                  <ArrowDown data-gsap="scroll-float" className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="text-xs font-semibold tracking-wide">
                  Gulir untuk menjelajahi kategori
                </span>
              </a>
            </div>
          </section>

          {apiOffline && (
            <div className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="rounded-xl border border-accent/35 bg-surface-muted px-5 py-4 text-sm text-foreground">
                <strong>Backend API belum terjangkau.</strong> Jalankan{' '}
                <code className="rounded bg-surface px-1.5 py-0.5 text-xs">pnpm dev:api</code> agar
                data live dari PostgreSQL Supabase tampil di halaman ini.
              </div>
            </div>
          )}

          {/* C. Explore by Category (6 Domain Wajib FR-01 — Live DB Counts) */}
          <section id="categories" className="scroll-mt-18 bg-background py-16 lg:py-20">
            <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:px-8">
              <div
                data-gsap="reveal"
                className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
              >
                <div className="flex max-w-2xl flex-col gap-2">
                  <span className="text-xs font-semibold tracking-wider text-accent uppercase">
                    Tema Terkurasi
                  </span>
                  <h2 className="font-editorial text-[28px] font-semibold leading-[1.2] tracking-[-0.02em] text-foreground lg:text-4xl">
                    Jelajahi Berdasarkan Kategori
                  </h2>
                </div>
                <p className="max-w-md text-base leading-relaxed text-muted-foreground">
                  Enam domain pariwisata terpadu {siteConfig.regionName} langsung dari database
                  resmi Eksplora.
                </p>
              </div>

              <div
                data-gsap="stagger-group"
                className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3"
              >
                {TOURISM_DOMAINS.map((domain) => {
                  const count = domainCounts[domain.type] ?? 0;
                  return (
                    <Link
                      key={domain.type}
                      href={`/explore?type=${domain.type}`}
                      data-gsap="stagger-item"
                      className={`group relative flex min-h-64 flex-col justify-end overflow-hidden rounded-lg bg-gradient-to-br p-6 ${domain.gradient} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary`}
                    >
                      <img
                        src={domain.imageUrl}
                        alt={domain.label}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-105"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-dark-charcoal/95 via-dark-charcoal/55 to-transparent"
                        aria-hidden="true"
                      />
                      <div className="relative z-10 flex items-end justify-between gap-2">
                        <div className="flex flex-col gap-1">
                          <span className="text-xs font-semibold tracking-[0.025em] text-white/90">
                            {count} Pilihan Terverifikasi
                          </span>
                          <h3 className="font-editorial text-[22px] font-semibold leading-snug text-white">
                            {domain.label}
                          </h3>
                        </div>
                        <ArrowUpRight className="h-5 w-5 shrink-0 text-white" aria-hidden="true" />
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>

          {/* D. Featured Destinations (Asymmetric Editorial Showcase — Live DB) */}
          <section
            id="destinations"
            className="scroll-mt-18 border-t border-border bg-background py-16 lg:py-20"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:px-8">
              <div
                data-gsap="reveal"
                className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
              >
                <div className="flex max-w-2xl flex-col gap-2">
                  <span className="text-xs font-semibold tracking-wider text-accent uppercase">
                    Pilihan Editorial
                  </span>
                  <h2 className="font-editorial text-[28px] font-semibold leading-[1.2] tracking-[-0.02em] text-foreground lg:text-4xl">
                    Destinasi Unggulan
                  </h2>
                </div>
                <Link
                  href="/explore?type=DESTINATION"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-secondary"
                >
                  <span>Lihat semua destinasi</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div
                data-gsap="stagger-group"
                className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12"
              >
                {leadDestination && (
                  <article
                    data-gsap="stagger-item"
                    className="group flex flex-col overflow-hidden rounded-lg border border-border bg-surface lg:col-span-7"
                  >
                    <div
                      className={`aspect-[16/10] w-full overflow-hidden bg-gradient-to-br ${DOMAIN_META_MAP[leadDestination.itemType].gradient}`}
                    >
                      <img
                        src={leadDestination.imageUrl ?? DOMAIN_META_MAP[leadDestination.itemType].imageUrl}
                        alt={leadDestination.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-8">
                      <div className="flex flex-col gap-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <span className="text-xs font-semibold tracking-wider text-accent uppercase">
                            {leadDestination.categoryName}
                          </span>
                          <span className="inline-flex items-center gap-1 text-sm text-muted-foreground">
                            <MapPin className="h-4 w-4 text-secondary" aria-hidden="true" />
                            {leadDestination.districtName}
                          </span>
                        </div>
                        <h3 className="font-editorial text-[28px] font-semibold leading-snug text-foreground">
                          {leadDestination.title}
                        </h3>
                        <p className="max-w-prose text-base leading-relaxed text-muted-foreground">
                          {leadDestination.summary}
                        </p>
                      </div>
                      <footer className="flex items-center justify-between border-t border-border pt-4">
                        <Link
                          href={`/destinations/${leadDestination.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-secondary"
                        >
                          <span>Jelajahi detail</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </footer>
                    </div>
                  </article>
                )}

                <div className="flex flex-col gap-6 lg:col-span-5">
                  {stackedDestinations.map((item) => (
                    <article
                      key={item.id}
                      data-gsap="stagger-item"
                      className="group flex flex-1 flex-col overflow-hidden rounded-lg border border-border bg-surface sm:flex-row"
                    >
                      <div
                        className={`aspect-[4/3] overflow-hidden bg-gradient-to-br sm:aspect-auto sm:w-2/5 ${DOMAIN_META_MAP[item.itemType].gradient}`}
                      >
                        <img
                          src={item.imageUrl ?? DOMAIN_META_MAP[item.itemType].imageUrl}
                          alt={item.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-105"
                        />
                      </div>
                      <div className="flex flex-col justify-between gap-4 p-6 sm:w-3/5">
                        <div className="flex flex-col gap-1.5">
                          <span className="text-xs font-semibold tracking-wider text-accent uppercase">
                            {item.categoryName}
                          </span>
                          <h3 className="font-editorial text-[22px] font-semibold leading-snug text-foreground">
                            {item.title}
                          </h3>
                          <p className="text-xs font-medium text-muted-foreground">
                            {item.districtName}
                          </p>
                          <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                            {item.summary}
                          </p>
                        </div>
                        <Link
                          href={`/destinations/${item.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-secondary"
                        >
                          <span>Jelajahi detail</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              {wideDestination && (
                <article
                  data-gsap="reveal"
                  className="group grid grid-cols-1 overflow-hidden rounded-lg border border-border bg-surface lg:grid-cols-12"
                >
                  <div
                    className={`aspect-[16/10] overflow-hidden bg-gradient-to-br lg:col-span-5 lg:aspect-auto ${DOMAIN_META_MAP[wideDestination.itemType].gradient}`}
                  >
                    <img
                      src={wideDestination.imageUrl ?? DOMAIN_META_MAP[wideDestination.itemType].imageUrl}
                      alt={wideDestination.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col justify-center gap-4 p-6 sm:p-8 lg:col-span-7">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold tracking-wider text-accent uppercase">
                        {DOMAIN_META_MAP[wideDestination.itemType].label} • {wideDestination.categoryName}
                      </span>
                      <span className="inline-flex items-center gap-1 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4 text-secondary" aria-hidden="true" />
                        {wideDestination.districtName}
                      </span>
                    </div>
                    <h3 className="font-editorial text-[28px] font-semibold leading-snug text-foreground">
                      {wideDestination.title}
                    </h3>
                    <p className="max-w-prose text-base leading-relaxed text-muted-foreground">
                      {wideDestination.summary}
                    </p>
                    <div className="pt-2">
                      <Link
                        href={`/destinations/${wideDestination.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-secondary"
                      >
                        <span>Jelajahi detail</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              )}
            </div>
          </section>

          {/* E. AI Travel Recommendation (Warm Sand Editorial Section — Live API) */}
          <AiSpotlightSection districts={districts} initialMatch={initialMatch} />

          {/* F. More to Explore */}
          <section id="more-to-explore" className="scroll-mt-18 bg-background py-16 lg:py-20">
            <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:px-8">
              <div
                data-gsap="reveal"
                className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
              >
                <div className="flex max-w-2xl flex-col gap-2">
                  <span className="text-xs font-semibold tracking-wider text-accent uppercase">
                    Lebih dari Sekadar Peta
                  </span>
                  <h2 className="font-editorial text-[28px] font-semibold leading-[1.2] tracking-[-0.02em] text-foreground lg:text-4xl">
                    Lebih Banyak untuk Dijelajahi
                  </h2>
                </div>
                <p className="max-w-md text-base leading-relaxed text-muted-foreground">
                  Kuliner khas Minang, penginapan tepi danau, festival budaya, hingga panduan
                  perjalanan dari pemandu lokal {siteConfig.regionName}.
                </p>
              </div>

              <div
                data-gsap="stagger-group"
                className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-4"
              >
                {MORE_TO_EXPLORE_CARDS.map((card) => (
                  <article
                    key={card.title}
                    data-gsap="stagger-item"
                    className="group flex flex-col justify-between overflow-hidden rounded-lg border border-border bg-surface"
                  >
                    <div className="flex flex-col gap-4">
                      <div
                        className={`aspect-[4/3] w-full overflow-hidden bg-gradient-to-br ${card.gradient}`}
                      >
                        <img
                          src={card.imageUrl}
                          alt={card.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-105"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5 px-6">
                        <span className="text-xs font-semibold tracking-wider text-accent uppercase">
                          {card.eyebrow}
                        </span>
                        <h3 className="font-editorial text-[22px] font-semibold leading-snug text-foreground">
                          {card.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-muted-foreground">
                          {card.description}
                        </p>
                      </div>
                    </div>
                    <footer className="p-6 pt-4">
                      <Link
                        href={card.href}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-secondary"
                      >
                        <span>{card.cta}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </footer>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* G. Call to Action */}
          <section className="relative overflow-hidden bg-dark-charcoal py-16 lg:py-24">
            <img
              src={CTA_IMAGE}
              alt={`Panorama pesisir dan pegunungan di ${siteConfig.regionName}`}
              loading="lazy"
              data-gsap="parallax-bg"
              data-parallax-speed="12"
              className="pointer-events-none absolute -top-[10%] left-0 h-[120%] w-full object-cover will-change-transform"
            />
            <div className="absolute inset-0 bg-dark-charcoal/70" aria-hidden="true" />

            <div
              data-gsap="reveal"
              className="relative z-10 mx-auto flex max-w-4xl flex-col items-center gap-6 px-4 py-8 text-center sm:px-6 lg:px-8"
            >
              <span className="text-xs font-semibold tracking-wider text-inverse-primary uppercase">
                Siap Menjelajah?
              </span>
              <h2 className="font-editorial text-3xl font-semibold leading-tight tracking-[-0.02em] text-white text-balance lg:text-5xl">
                Perjalanan Anda Dimulai di Sini.
              </h2>
              <p className="max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
                Rencanakan perjalanan autentik di {siteConfig.regionName} yang disesuaikan dengan
                ritme, rasa ingin tahu, dan tempat favorit warga lokal.
              </p>
              <Link
                href="/explore"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-8 text-sm font-semibold text-accent-foreground transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Mulai Menjelajahi</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </HomeMotionOrchestrator>
  );
}
