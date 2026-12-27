'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Menu, Search, Sparkles, X } from 'lucide-react';
import { EksploraLogoMark } from '@/components/layout/logo-mark';
import { siteConfig } from '@/lib/site-config';
import { cn } from '@/lib/utils';

interface NavbarProps {
  transparentOnTop?: boolean;
}

interface NavItem {
  href: string;
  label: string;
  hasSparkle?: boolean;
  match: (pathname: string, typeParam: string | null) => boolean;
}

const NAV_LINKS: NavItem[] = [
  {
    href: '/',
    label: 'Beranda',
    match: (pathname) => pathname === '/',
  },
  {
    href: '/explore',
    label: 'Destinasi',
    match: (pathname, typeParam) =>
      pathname.startsWith('/destinations/') ||
      (pathname === '/explore' && typeParam !== 'EVENT'),
  },
  {
    href: '/#more-to-explore',
    label: 'Pengalaman',
    match: () => false,
  },
  {
    href: '/explore?type=EVENT',
    label: 'Event',
    match: (pathname, typeParam) => pathname === '/explore' && typeParam === 'EVENT',
  },
  {
    href: '/recommendations',
    label: 'Rekomendasi AI',
    hasSparkle: true,
    match: (pathname) => pathname === '/recommendations',
  },
];

function NavbarInner({ transparentOnTop = false }: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentType = searchParams.get('type');

  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  React.useEffect(() => {
    setMobileOpen(false);
  }, [pathname, currentType]);

  const isTransparent = transparentOnTop && !scrolled && !mobileOpen;

  const handleSearchClick = () => {
    if (pathname === '/') {
      const form = document.getElementById('hero-search');
      if (form) {
        form.scrollIntoView({ behavior: 'smooth', block: 'center' });
        const input = form.querySelector<HTMLInputElement>('input[type="search"]');
        window.setTimeout(() => input?.focus({ preventScroll: true }), 420);
        return;
      }
    }
    if (pathname === '/explore') {
      const input = document.getElementById('explore-search-input') as HTMLInputElement | null;
      if (input) {
        input.scrollIntoView({ behavior: 'smooth', block: 'center' });
        input.focus({ preventScroll: true });
        return;
      }
    }
    router.push('/explore');
  };

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-250 ease-out',
        isTransparent
          ? 'bg-gradient-to-b from-dark-charcoal/80 to-transparent text-white'
          : 'bg-primary text-primary-foreground shadow-md',
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-sm text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <EksploraLogoMark />
          <span className="font-editorial text-xl font-semibold leading-none tracking-tight">
            {siteConfig.appName}
          </span>
        </Link>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => {
            const isActive = item.match(pathname, currentType);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'inline-flex items-center gap-1.5 text-sm font-semibold tracking-[0.01em] transition-colors duration-150',
                  isActive ? 'text-inverse-primary underline underline-offset-8' : 'text-white/90 hover:text-white',
                )}
              >
                {item.hasSparkle && <Sparkles className="h-4 w-4" aria-hidden="true" />}
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleSearchClick}
            aria-label="Cari destinasi"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-white/15 text-white transition-colors duration-150 hover:bg-white/25"
          >
            <Search className="h-[18px] w-[18px]" aria-hidden="true" />
          </button>

          <Link
            href="/explore"
            className="hidden h-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-primary px-5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-primary-hover sm:inline-flex"
          >
            Jelajahi Destinasi
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/15 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/15 bg-primary px-4 pb-6 pt-4 text-white lg:hidden">
          <nav aria-label="Navigasi mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const isActive = item.match(pathname, currentType);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'flex h-11 items-center gap-2 rounded-xl px-4 text-sm font-semibold',
                    isActive
                      ? 'bg-white/15 text-inverse-primary'
                      : 'text-white/90 hover:bg-white/10 hover:text-white',
                  )}
                >
                  {item.hasSparkle && <Sparkles className="h-4 w-4" aria-hidden="true" />}
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 grid gap-2 border-t border-white/15 pt-4">
            <Link
              href="/explore"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-11 items-center justify-center rounded-full bg-accent px-5 text-sm font-semibold text-white"
            >
              Jelajahi Destinasi
            </Link>
            <Link
              href="/admin/login"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-11 items-center justify-center rounded-full border border-white/30 px-5 text-sm font-semibold text-white hover:bg-white/10"
            >
              Portal Pengelola / CMS
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export function Navbar({ transparentOnTop = false }: NavbarProps) {
  return (
    <React.Suspense
      fallback={
        <header
          className={cn(
            'fixed inset-x-0 top-0 z-50 h-[72px]',
            transparentOnTop
              ? 'bg-gradient-to-b from-dark-charcoal/80 to-transparent'
              : 'bg-primary shadow-md',
          )}
        />
      }
    >
      <NavbarInner transparentOnTop={transparentOnTop} />
    </React.Suspense>
  );
}
