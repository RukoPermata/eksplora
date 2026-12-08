import { TOURISM_ITEM_TYPES, type TourismItemType } from '@eksplora/types';
import { siteConfig } from '@/lib/site-config';

const DOMAIN_LABELS: Record<TourismItemType, { title: string; subtitle: string }> = {
  DESTINATION: {
    title: 'Objek Wisata',
    subtitle: 'Destinasi alam, budaya, dan ruang rekreasi unggulan.',
  },
  CULINARY: {
    title: 'Kuliner Khas',
    subtitle: 'Sajian lokal, kedai legendaris, dan pusat oleh-oleh.',
  },
  ACCOMMODATION: {
    title: 'Akomodasi',
    subtitle: 'Hotel, homestay, dan penginapan nyaman sesuai anggaran.',
  },
  TRANSPORTATION: {
    title: 'Transportasi',
    subtitle: 'Aksesibilitas, angkutan lokal, dan layanan sewa kendaraan.',
  },
  TOUR_GUIDE: {
    title: 'Pemandu Wisata',
    subtitle: 'Jasa pemandu tersertifikasi untuk perjalanan yang bermakna.',
  },
  EVENT: {
    title: 'Event & Festival',
    subtitle: 'Kalender budaya, pameran, dan agenda pariwisata daerah.',
  },
};

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <header className="max-w-3xl space-y-5">
        <p className="text-xs font-semibold tracking-[0.22em] text-accent uppercase">
          Portal Pariwisata Terpadu • {siteConfig.regionName}
        </p>
        <h1 className="text-4xl font-semibold tracking-tight text-foreground md:text-6xl">
          {siteConfig.appName}
        </h1>
        <p className="text-lg leading-relaxed text-muted-foreground md:text-xl">
          {siteConfig.tagline} Struktur monorepo frontend Next.js telah siap dikembangkan untuk
          eksplorasi 6 domain pariwisata, pencarian multi-filter, rekomendasi berbasis AI, dan
          dashboard CMS.
        </p>
      </header>

      <section className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {TOURISM_ITEM_TYPES.map((type) => (
          <article
            key={type}
            className="rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-primary/40"
          >
            <p className="text-xs font-medium tracking-wider text-primary uppercase">{type}</p>
            <h2 className="mt-2 text-xl font-semibold text-foreground">
              {DOMAIN_LABELS[type].title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {DOMAIN_LABELS[type].subtitle}
            </p>
          </article>
        ))}
      </section>
    </main>
  );
}
