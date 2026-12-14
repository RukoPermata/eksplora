import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Calendar, MapPin, Sparkles } from 'lucide-react';
import { Footer } from '@/components/layout/footer';
import { Navbar } from '@/components/layout/navbar';
import { TourismCard } from '@/components/tourism/tourism-card';
import { Badge } from '@/components/ui/badge';
import {
  MOCK_TOURISM_ITEMS,
  TOURISM_DOMAINS,
  formatPriceRange,
} from '@/data/mock-tourism';
import { AiSpotlightSection } from '@/features/home/ai-spotlight';
import { HeroSearchBar } from '@/features/home/hero-search-bar';
import { siteConfig } from '@/lib/site-config';

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=2000&q=80';

export default function HomePage() {
  const featuredItems = MOCK_TOURISM_ITEMS.filter((item) => item.isFeatured);
  const heroFeatured = featuredItems[0];
  const secondaryFeatured = featuredItems.slice(1, 5);
  const upcomingEvents = MOCK_TOURISM_ITEMS.filter((item) => item.itemType === 'EVENT');
  const travelSupports = MOCK_TOURISM_ITEMS.filter((item) =>
    ['ACCOMMODATION', 'TRANSPORTATION', 'TOUR_GUIDE'].includes(item.itemType),
  ).slice(0, 3);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar transparentOnTop />

      <main className="flex-1">
        {/* 1. CINEMATIC HERO — terinspirasi indonesia.travel */}
        <section className="relative flex min-h-[86vh] items-end overflow-hidden bg-[#0b2b21] pb-16 pt-32 text-white md:pb-24">
          <img
            src={HERO_IMAGE}
            alt={`Panorama alam pariwisata ${siteConfig.regionName}`}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#091c16]/95 via-[#0b2b21]/55 to-black/35" />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/30 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-amber-200 uppercase backdrop-blur-md">
                <span>Wonderful {siteConfig.regionName}</span>
                <span aria-hidden="true">•</span>
                <span>{siteConfig.appName}</span>
              </div>

              <h1 className="font-editorial text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
                Jelajahi Pesona Alam, Budaya, dan Rasa di {siteConfig.regionName}
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
                {siteConfig.tagline} Temukan objek wisata, kuliner khas, akomodasi, transportasi,
                pemandu lokal, hingga kalender event dalam satu portal terpadu berteknologi AI.
              </p>
            </div>

            <div className="mt-9">
              <HeroSearchBar />
            </div>
          </div>
        </section>

        {/* 2. 6 DOMAIN PARIWISATA TERPADU (FR-01) */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold tracking-[0.18em] text-accent uppercase">
                Direktori Pariwisata Terpadu
              </p>
              <h2 className="font-editorial text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Semua Kebutuhan Wisata dalam Enam Kategori
              </h2>
            </div>
            <Link
              href="/explore"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-hover"
            >
              Lihat seluruh direktori
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TOURISM_DOMAINS.map((domain) => {
              const count = MOCK_TOURISM_ITEMS.filter(
                (item) => item.itemType === domain.type,
              ).length;
              return (
                <Link
                  key={domain.type}
                  href={`/explore?type=${domain.type}`}
                  className={`group relative flex h-56 flex-col justify-end overflow-hidden rounded-3xl bg-gradient-to-br p-6 text-white ${domain.gradient} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2`}
                >
                  <img
                    src={domain.imageUrl}
                    alt={domain.label}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/15 transition-opacity group-hover:from-black/90" />

                  <div className="relative z-10 flex items-center justify-between">
                    <span className="rounded-full border border-white/25 bg-black/35 px-3 py-1 text-[11px] font-semibold backdrop-blur-sm">
                      {count} Pilihan Terkurasi
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-white group-hover:text-primary">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="relative z-10 mt-auto">
                    <h3 className="font-editorial text-2xl font-semibold">{domain.label}</h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/80">
                      {domain.tagline}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* 3. SOROTAN EDITORIAL — ASYMMETRIC MAGAZINE GRID */}
        <section className="border-y border-border/80 bg-surface-muted/45 py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl space-y-2">
                <p className="text-xs font-semibold tracking-[0.18em] text-accent uppercase">
                  Sorotan Pilihan Editor
                </p>
                <h2 className="font-editorial text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                  Destinasi & Pengalaman Ikonik {siteConfig.regionName}
                </h2>
              </div>
              <Link
                href="/explore?type=DESTINATION"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-hover"
              >
                Eksplorasi semua destinasi
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-10 grid gap-5 lg:grid-cols-12">
              {heroFeatured && (
                <TourismCard
                  item={heroFeatured}
                  variant="editorial"
                  className="lg:col-span-7 lg:min-h-[520px]"
                />
              )}
              <div className="grid gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
                {secondaryFeatured.slice(0, 2).map((item) => (
                  <TourismCard
                    key={item.id}
                    item={item}
                    variant="editorial"
                    className="min-h-[250px]"
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. SPOTLIGHT AI RECOMMENDATION (FR-03) */}
        <AiSpotlightSection />

        {/* 5. KALENDER EVENT & FESTIVAL */}
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold tracking-[0.18em] text-accent uppercase">
                Kalender Pariwisata
              </p>
              <h2 className="font-editorial text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Event & Festival Mendatang
              </h2>
            </div>
            <Link
              href="/explore?type=EVENT"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-hover"
            >
              Semua agenda event
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {upcomingEvents.map((eventItem) => (
              <Link
                key={eventItem.id}
                href={`/destinations/${eventItem.slug}`}
                className="group grid overflow-hidden rounded-3xl border border-border bg-surface transition-all hover:border-primary/35 hover:shadow-[0_14px_34px_rgba(15,76,58,0.08)] sm:grid-cols-5"
              >
                <div
                  className={`relative min-h-[210px] bg-gradient-to-br sm:col-span-2 ${eventItem.fallbackGradient}`}
                >
                  <img
                    src={eventItem.imageUrl}
                    alt={eventItem.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute left-3 top-3 rounded-2xl bg-white/95 px-3 py-2 text-center shadow-sm backdrop-blur-sm">
                    <p className="text-[10px] font-bold tracking-wider text-accent uppercase">
                      Agenda
                    </p>
                    <p className="text-xs font-bold text-foreground">{eventItem.eventDate}</p>
                  </div>
                </div>
                <div className="flex flex-col justify-between p-6 sm:col-span-3">
                  <div className="space-y-2">
                    <Badge variant="accent">{eventItem.categoryName}</Badge>
                    <h3 className="font-editorial text-2xl font-semibold leading-snug text-foreground group-hover:text-primary">
                      {eventItem.title}
                    </h3>
                    <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                      {eventItem.summary}
                    </p>
                  </div>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-border/80 pt-4 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                      <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      {eventItem.districtName}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-primary">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {eventItem.eventDate} – {eventItem.eventEndDate}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 6. PENDUKUNG PERJALANAN — AKOMODASI, TRANSPORTASI, PEMANDU */}
        <section className="mx-auto max-w-7xl px-4 pb-20 pt-10 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold tracking-[0.18em] text-accent uppercase">
                Panduan Praktis Wisatawan
              </p>
              <h2 className="font-editorial text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Penginapan, Transportasi, dan Pemandu Terpercaya
              </h2>
            </div>
            <Link
              href="/recommendations"
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-hover"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Minta AI susunkan rencana lengkap
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {travelSupports.map((item) => (
              <TourismCard key={item.id} item={item} />
            ))}
          </div>

          <div className="mt-10 rounded-3xl border border-border bg-surface p-6 sm:flex sm:items-center sm:justify-between sm:p-8">
            <div className="space-y-1">
              <p className="text-xs font-semibold tracking-wider text-primary uppercase">
                Kisaran Biaya Transparan
              </p>
              <p className="font-editorial text-2xl font-semibold text-foreground">
                Mulai dari {formatPriceRange(MOCK_TOURISM_ITEMS[1])} hingga paket lengkap keluarga.
              </p>
            </div>
            <Link
              href="/explore"
              className="mt-4 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover sm:mt-0"
            >
              Buka Pencarian Multi-Filter
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
