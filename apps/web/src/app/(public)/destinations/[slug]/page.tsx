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
import { ApiClientError } from '@/lib/api-client';
import { siteConfig } from '@/lib/site-config';
import {
  DOMAIN_META_MAP,
  fetchTourismDetail,
  formatEventDate,
  formatIdr,
  formatPriceRange,
} from '@/lib/tourism-api';

export const dynamic = 'force-dynamic';

interface DestinationDetailPageProps {
  params: Promise<{ slug: string }>;
}

export default async function DestinationDetailPage({ params }: DestinationDetailPageProps) {
  const { slug } = await params;

  let payload;
  try {
    payload = await fetchTourismDetail(slug);
  } catch (err) {
    if (err instanceof ApiClientError && err.status === 404) {
      notFound();
    }
    throw err;
  }

  const { item, related: relatedItems } = payload;
  const domain = DOMAIN_META_MAP[item.itemType];
  const coverUrl = item.imageUrl ?? domain.imageUrl;

  return (
    <article className="pb-20">
      <div
        className={`relative h-[46vh] min-h-[340px] w-full overflow-hidden bg-gradient-to-br ${domain.gradient}`}
      >
        <div
          data-gsap="parallax-bg"
          data-parallax-speed="10"
          className="pointer-events-none absolute -top-[8%] left-0 h-[116%] w-full will-change-transform"
        >
          <img
            src={coverUrl}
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

      <div className="mx-auto mt-10 grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="space-y-10 lg:col-span-8">
          <section data-gsap="reveal" className="space-y-4">
            <p className="text-lg font-medium leading-relaxed text-foreground">{item.summary}</p>
            <p className="text-base leading-relaxed text-muted-foreground">{item.description}</p>
          </section>

          {(item.eventDetail ||
            item.tourGuideDetail ||
            item.transportationDetail ||
            item.accommodationDetail) && (
            <section data-gsap="reveal" className="rounded-3xl border border-border bg-surface p-6">
              <h2 className="font-editorial text-xl font-semibold text-foreground">
                Informasi Khusus {domain.label}
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {item.eventDetail && (
                  <>
                    <div className="flex items-start gap-3">
                      <Calendar className="mt-0.5 h-5 w-5 text-accent" aria-hidden="true" />
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground uppercase">
                          Jadwal Pelaksanaan
                        </p>
                        <p className="text-sm font-semibold text-foreground">
                          {formatEventDate(item.eventDetail.startDate)}
                          {item.eventDetail.endDate
                            ? ` – ${formatEventDate(item.eventDetail.endDate)}`
                            : ''}
                        </p>
                      </div>
                    </div>
                    {item.eventDetail.organizer && (
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground uppercase">
                          Penyelenggara
                        </p>
                        <p className="text-sm font-semibold text-foreground">
                          {item.eventDetail.organizer}
                        </p>
                      </div>
                    )}
                  </>
                )}

                {item.tourGuideDetail && (
                  <div className="flex items-start gap-3 sm:col-span-2">
                    <Globe className="mt-0.5 h-5 w-5 text-primary" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold text-muted-foreground uppercase">
                        Bahasa & Sertifikasi
                      </p>
                      <p className="text-sm font-semibold text-foreground">
                        {item.tourGuideDetail.languages.join(', ')} • Pengalaman{' '}
                        {item.tourGuideDetail.experienceYears} tahun
                      </p>
                      {item.tourGuideDetail.serviceArea && (
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          Area layanan: {item.tourGuideDetail.serviceArea}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {item.transportationDetail && (
                  <div className="flex items-start gap-3 sm:col-span-2">
                    <Car className="mt-0.5 h-5 w-5 text-secondary" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold text-muted-foreground uppercase">
                        Armada & Rute
                      </p>
                      <p className="text-sm font-semibold text-foreground">
                        {item.transportationDetail.vehicleType} ({item.transportationDetail.capacity})
                      </p>
                      {item.transportationDetail.routeInfo && (
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          {item.transportationDetail.routeInfo}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {item.accommodationDetail && (
                  <div className="flex items-start gap-3 sm:col-span-2">
                    <Hotel className="mt-0.5 h-5 w-5 text-primary" aria-hidden="true" />
                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold text-muted-foreground uppercase">
                        Ketentuan Menginap
                      </p>
                      <p className="text-sm font-semibold text-foreground">
                        Check-in {item.accommodationDetail.checkInTime} • Check-out{' '}
                        {item.accommodationDetail.checkOutTime}
                      </p>
                      {item.accommodationDetail.roomTypes && (
                        <div className="flex flex-wrap gap-2 pt-1">
                          {item.accommodationDetail.roomTypes.map((room) => (
                            <span
                              key={room.name}
                              className="rounded-lg bg-surface-muted px-3 py-1 text-xs font-medium text-foreground"
                            >
                              {room.name} ({room.capacity} org) — {formatIdr(room.price)}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </section>
          )}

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

          {item.gallery.length > 1 && (
            <section className="space-y-4">
              <h2 className="font-editorial text-2xl font-semibold text-foreground">Galeri Foto</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {item.gallery.slice(1).map((imgUrl, index) => (
                  <div
                    key={imgUrl}
                    className={`aspect-[16/10] overflow-hidden rounded-2xl bg-gradient-to-br ${domain.gradient}`}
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
                {item.operatingHours && (
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold text-muted-foreground">Jam Operasional</p>
                      <p className="font-medium text-foreground">{item.operatingHours}</p>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground">Alamat</p>
                    <p className="font-medium text-foreground">{item.address}</p>
                  </div>
                </div>

                {item.contactPhone && (
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold text-muted-foreground">Kontak Pengelola</p>
                      <p className="font-medium text-foreground">{item.contactPhone}</p>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3">
                  <Wallet className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground">Sumber Data</p>
                    <p className="font-medium text-foreground">
                      Terverifikasi DB • {item.updatedAt}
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
