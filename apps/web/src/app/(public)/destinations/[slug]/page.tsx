import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  Calendar,
  Car,
  CheckCircle2,
  Clock,
  Globe,
  Hotel,
  MapPin,
  Phone,
  Sparkles,
  Star,
  Wallet,
} from 'lucide-react';
import { TourismCard } from '@/components/tourism/tourism-card';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import {
  DOMAIN_META_MAP,
  MOCK_TOURISM_ITEMS,
  formatPriceRange,
} from '@/data/mock-tourism';
import { siteConfig } from '@/lib/site-config';

interface DestinationDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return MOCK_TOURISM_ITEMS.map((item) => ({ slug: item.slug }));
}

export default async function DestinationDetailPage({ params }: DestinationDetailPageProps) {
  const { slug } = await params;
  const item = MOCK_TOURISM_ITEMS.find((entry) => entry.slug === slug);

  if (!item) {
    notFound();
  }

  const domain = DOMAIN_META_MAP[item.itemType];
  const relatedItems = MOCK_TOURISM_ITEMS.filter(
    (entry) =>
      entry.id !== item.id &&
      (entry.districtSlug === item.districtSlug || entry.itemType === item.itemType),
  ).slice(0, 3);

  return (
    <article className="pb-20">
      {/* Editorial Cover Banner */}
      <div className={`relative h-[46vh] min-h-[340px] w-full overflow-hidden bg-gradient-to-br ${item.fallbackGradient}`}>
        <div
          data-gsap="parallax-bg"
          data-parallax-speed="10"
          className="pointer-events-none absolute -top-[8%] left-0 h-[116%] w-full will-change-transform"
        >
          <img
            src={item.imageUrl}
            alt={item.title}
            data-gsap="hero-bg"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20" />

        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
          <Link
            href={`/explore?type=${item.itemType}`}
            data-gsap="hero-item"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/35 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Kembali ke {domain.label}
          </Link>

          <div data-gsap="hero-item" className="mt-4 flex flex-wrap items-center gap-2">
            <Badge variant="glass">{domain.label}</Badge>
            <Badge variant="glass">{item.categoryName}</Badge>
            <span className="inline-flex items-center gap-1 rounded-full bg-black/50 px-3 py-1 text-xs font-semibold text-amber-300 backdrop-blur-md">
              <Star className="h-3.5 w-3.5 fill-amber-300" aria-hidden="true" />
              {item.rating.toFixed(1)} • {item.viewCount.toLocaleString('id-ID')} kunjungan
            </span>
          </div>

          <h1
            data-gsap="hero-item"
            className="font-editorial mt-3 max-w-4xl text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl"
          >
            {item.title}
          </h1>
          <p
            data-gsap="hero-item"
            className="mt-2 inline-flex items-center gap-1.5 text-sm text-white/85"
          >
            <MapPin className="h-4 w-4 text-amber-300" aria-hidden="true" />
            {item.districtName}, {siteConfig.regionName}
          </p>
        </div>
      </div>

      {/* Body Grid */}
      <div className="mx-auto mt-10 grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="space-y-10 lg:col-span-8">
          <section data-gsap="reveal" className="space-y-4">
            <p className="text-lg font-medium leading-relaxed text-foreground">{item.summary}</p>
            <p className="text-base leading-relaxed text-muted-foreground">{item.description}</p>
          </section>

          {/* Spesifikasi Khusus Domain (FR-01) */}
          {(item.eventDate || item.guideLanguages || item.vehicleCapacity || item.checkInOut) && (
            <section className="rounded-3xl border border-border bg-surface p-6">
              <h2 className="font-editorial text-xl font-semibold text-foreground">
                Informasi Khusus {domain.label}
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {item.eventDate && (
                  <div className="flex items-start gap-3">
                    <Calendar className="mt-0.5 h-5 w-5 text-accent" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold text-muted-foreground uppercase">
                        Jadwal Pelaksanaan
                      </p>
                      <p className="text-sm font-semibold text-foreground">
                        {item.eventDate} – {item.eventEndDate}
                      </p>
                    </div>
                  </div>
                )}
                {item.guideLanguages && (
                  <div className="flex items-start gap-3">
                    <Globe className="mt-0.5 h-5 w-5 text-primary" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold text-muted-foreground uppercase">
                        Bahasa & Pengalaman
                      </p>
                      <p className="text-sm font-semibold text-foreground">
                        {item.guideLanguages.join(', ')} ({item.guideExperienceYears} tahun)
                      </p>
                    </div>
                  </div>
                )}
                {item.vehicleCapacity && (
                  <div className="flex items-start gap-3">
                    <Car className="mt-0.5 h-5 w-5 text-secondary" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold text-muted-foreground uppercase">
                        Kapasitas Armada
                      </p>
                      <p className="text-sm font-semibold text-foreground">
                        {item.vehicleCapacity}
                      </p>
                    </div>
                  </div>
                )}
                {item.checkInOut && (
                  <div className="flex items-start gap-3">
                    <Hotel className="mt-0.5 h-5 w-5 text-primary" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold text-muted-foreground uppercase">
                        Ketentuan Menginap
                      </p>
                      <p className="text-sm font-semibold text-foreground">{item.checkInOut}</p>
                    </div>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* Fasilitas */}
          <section data-gsap="reveal" className="space-y-4">
            <h2 className="font-editorial text-2xl font-semibold text-foreground">
              Fasilitas & Layanan Tersedia
            </h2>
            <div data-gsap="stagger-group" className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
              {item.facilities.map((facility) => (
                <div
                  key={facility}
                  data-gsap="stagger-item"
                  className="flex items-center gap-2.5 rounded-2xl border border-border bg-surface px-4 py-3 text-sm font-medium text-foreground"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  {facility}
                </div>
              ))}
            </div>
          </section>

          {/* Galeri Tambahan */}
          {item.gallery.length > 1 && (
            <section className="space-y-4">
              <h2 className="font-editorial text-2xl font-semibold text-foreground">Galeri Foto</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {item.gallery.slice(1).map((imgUrl, index) => (
                  <div
                    key={imgUrl}
                    className={`aspect-[16/10] overflow-hidden rounded-2xl bg-gradient-to-br ${item.fallbackGradient}`}
                  >
                    <img
                      src={imgUrl}
                      alt={`${item.title} foto ${index + 2}`}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Sticky Practical Info Sidebar */}
        <aside className="lg:col-span-4">
          <Card className="sticky top-24 rounded-3xl">
            <CardContent className="space-y-5 p-6">
              <div>
                <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                  Estimasi Biaya
                </p>
                <p className="font-editorial mt-1 text-2xl font-semibold text-primary">
                  {formatPriceRange(item)}
                </p>
              </div>

              <div className="space-y-4 border-y border-border py-5 text-sm">
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground">Jam Operasional</p>
                    <p className="font-medium text-foreground">{item.operatingHours}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground">Alamat</p>
                    <p className="font-medium text-foreground">{item.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground">Kontak Pengelola</p>
                    <p className="font-medium text-foreground">{item.contactPhone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Wallet className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground">Diperbarui</p>
                    <p className="font-medium text-foreground">
                      Terverifikasi CMS • {item.updatedAt}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5">
                <Link
                  href={`/recommendations?interests=${encodeURIComponent(item.tags.slice(0, 2).join(','))}`}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  Cari Kombinasi Rute dengan AI
                </Link>
                <Link
                  href="/explore"
                  className="inline-flex h-11 w-full items-center justify-center rounded-full border border-border bg-surface px-5 text-sm font-semibold text-foreground transition-colors hover:border-primary/40"
                >
                  Lihat Destinasi Lainnya
                </Link>
              </div>
            </CardContent>
          </Card>
        </aside>
      </div>

      {/* Related Section */}
      {relatedItems.length > 0 && (
        <section className="mx-auto mt-16 max-w-7xl border-t border-border px-4 pt-14 sm:px-6 lg:px-8">
          <div data-gsap="reveal" className="mb-8 flex items-end justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-accent uppercase">
                Rekomendasi Terdekat
              </p>
              <h2 className="font-editorial mt-1 text-3xl font-semibold text-foreground">
                Lengkapi Perjalanan di Sekitar Area Ini
              </h2>
            </div>
          </div>
          <div data-gsap="stagger-group" className="grid gap-6 md:grid-cols-3">
            {relatedItems.map((related) => (
              <div key={related.id} data-gsap="stagger-item" className="flex">
                <TourismCard item={related} className="w-full" />
              </div>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
