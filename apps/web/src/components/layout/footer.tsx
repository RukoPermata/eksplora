import Link from 'next/link';
import { EksploraLogoMark } from '@/components/layout/logo-mark';
import { TOURISM_DOMAINS } from '@/data/mock-tourism';
import { siteConfig } from '@/lib/site-config';

export function Footer() {
  return (
    <footer className="bg-primary py-16 text-white lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/15 pb-10 md:grid-cols-12">
          <div className="flex flex-col gap-4 md:col-span-4">
            <div className="flex items-center gap-2.5">
              <EksploraLogoMark />
              <span className="font-editorial text-[22px] font-semibold leading-tight">
                {siteConfig.appName}
              </span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-white/80">
              {siteConfig.tagline} Platform pariwisata digital untuk menjelajahi lanskap alam,
              budaya lokal, kuliner, serta rekomendasi perjalanan cerdas di {siteConfig.regionName}.
            </p>
          </div>

          <div className="flex flex-col gap-3 md:col-span-2">
            <h3 className="text-sm font-semibold text-white">Jelajahi</h3>
            <ul className="flex flex-col gap-2 text-sm text-white/80">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/explore" className="transition-colors hover:text-white">
                  Destinasi
                </Link>
              </li>
              <li>
                <Link href="/#more-to-explore" className="transition-colors hover:text-white">
                  Pengalaman
                </Link>
              </li>
              <li>
                <Link href="/recommendations" className="transition-colors hover:text-white">
                  Rekomendasi AI
                </Link>
              </li>
              <li>
                <Link href="/admin/login" className="transition-colors hover:text-white">
                  Portal Pengelola
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-3 md:col-span-3">
            <h3 className="text-sm font-semibold text-white">Kategori</h3>
            <ul className="flex flex-col gap-2 text-sm text-white/80">
              {TOURISM_DOMAINS.map((domain) => (
                <li key={domain.type}>
                  <Link
                    href={`/explore?type=${domain.type}`}
                    className="transition-colors hover:text-white"
                  >
                    {domain.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3 md:col-span-3">
            <h3 className="text-sm font-semibold text-white">Kontak</h3>
            <ul className="flex flex-col gap-2 text-sm text-white/80">
              <li>hello@eksplora.id</li>
              <li>Pusat Informasi Wisata Daerah</li>
              <li>Diskominfo {siteConfig.regionName}</li>
            </ul>
            <div className="flex items-center gap-4 pt-2 text-xs font-semibold text-white/80">
              <a href="#top" aria-label="Instagram" className="hover:text-white">
                Instagram
              </a>
              <a href="#top" aria-label="YouTube" className="hover:text-white">
                YouTube
              </a>
              <a href="#top" aria-label="TikTok" className="hover:text-white">
                TikTok
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 text-sm text-white/70 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.appName} — {siteConfig.regionName}. Hak cipta
            dilindungi.
          </p>
          <p>Dirancang untuk eksplorasi pariwisata daerah Indonesia.</p>
        </div>
      </div>
    </footer>
  );
}
