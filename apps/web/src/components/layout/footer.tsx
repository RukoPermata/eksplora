import Link from 'next/link';
import { Compass, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import { TOURISM_DOMAINS } from '@/data/mock-tourism';
import { siteConfig } from '@/lib/site-config';

export function Footer() {
  return (
    <footer className="border-t border-emerald-950/20 bg-[#0b2b21] text-white/90">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4 lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/12 text-white">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-editorial text-xl font-bold text-white">{siteConfig.appName}</p>
                <p className="text-[11px] tracking-[0.14em] text-emerald-200/80 uppercase">
                  {siteConfig.regionName}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-emerald-100/75">
              {siteConfig.tagline} Platform informasi pariwisata terpadu dan mesin rekomendasi
              perjalanan berbasis AI untuk masyarakat dan wisatawan {siteConfig.regionName}.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-[0.16em] text-emerald-200/75 uppercase">
              Direktori 6 Domain
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {TOURISM_DOMAINS.map((domain) => (
                <li key={domain.type}>
                  <Link
                    href={`/explore?type=${domain.type}`}
                    className="text-emerald-50/80 transition-colors hover:text-white"
                  >
                    {domain.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-[0.16em] text-emerald-200/75 uppercase">
              Layanan Utama
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/explore" className="text-emerald-50/80 transition-colors hover:text-white">
                  Pencarian & Multi-Filter Wisata
                </Link>
              </li>
              <li>
                <Link
                  href="/recommendations"
                  className="inline-flex items-center gap-1.5 text-emerald-50/80 transition-colors hover:text-white"
                >
                  <Sparkles className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                  Rekomendasi Perjalanan AI
                </Link>
              </li>
              <li>
                <Link
                  href="/admin/dashboard"
                  className="inline-flex items-center gap-1.5 text-emerald-50/80 transition-colors hover:text-white"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                  Dashboard & CMS Pengelola
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-[0.16em] text-emerald-200/75 uppercase">
              Penyelenggara
            </h2>
            <div className="mt-4 space-y-3 text-sm text-emerald-100/75">
              <p className="font-medium text-white">
                Dinas Komunikasi dan Informatika {siteConfig.regionName}
              </p>
              <p className="inline-flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                <span>Mendukung Sistem Pemerintahan Berbasis Elektronik (SPBE) & Satu Data.</span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/12 pt-6 text-xs text-emerald-200/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.appName} — {siteConfig.regionName}. Hak cipta
            dilindungi.
          </p>
          <p>Standar Interoperabilitas JSON RESTful API • Responsive Web Design</p>
        </div>
      </div>
    </footer>
  );
}
