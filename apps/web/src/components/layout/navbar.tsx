'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Compass, Menu, ShieldCheck, Sparkles, X } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';
import { cn } from '@/lib/utils';

interface NavbarProps {
  transparentOnTop?: boolean;
}

const NAV_LINKS = [
  { href: '/', label: 'Beranda' },
  { href: '/explore', label: 'Jelajahi' },
  { href: '/explore?type=CULINARY', label: 'Kuliner' },
  { href: '/explore?type=EVENT', label: 'Event' },
];

export function Navbar({ transparentOnTop = false }: NavbarProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isTransparent = transparentOnTop && !scrolled && !mobileOpen;

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        isTransparent
          ? 'border-b border-white/10 bg-gradient-to-b from-black/55 to-transparent text-white'
          : 'border-b border-border/90 bg-background/92 text-foreground shadow-[0_2px_12px_rgba(20,25,23,0.05)] backdrop-blur-md',
      )}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span
            className={cn(
              'flex h-10 w-10 items-center justify-center rounded-xl transition-colors',
              isTransparent
                ? 'bg-white/15 text-white backdrop-blur-sm group-hover:bg-white/25'
                : 'bg-primary text-primary-foreground',
            )}
          >
            <Compass className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="leading-tight">
            <span className="font-editorial block text-xl font-bold tracking-tight">
              {siteConfig.appName}
            </span>
            <span
              className={cn(
                'block text-[11px] font-medium tracking-[0.14em] uppercase',
                isTransparent ? 'text-white/80' : 'text-muted-foreground',
              )}
            >
              {siteConfig.regionName}
            </span>
          </div>
        </Link>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => {
            const isActive = item.href === pathname;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'rounded-full px-4 py-2 text-sm font-medium transition-colors',
                  isTransparent
                    ? isActive
                      ? 'bg-white/20 text-white'
                      : 'text-white/90 hover:bg-white/12 hover:text-white'
                    : isActive
                      ? 'bg-primary/10 text-primary'
                      : 'text-foreground/80 hover:bg-surface-muted hover:text-foreground',
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <Link
            href="/admin/login"
            className={cn(
              'inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-xs font-semibold transition-colors',
              isTransparent
                ? 'border border-white/30 text-white hover:bg-white/15'
                : 'border border-border text-muted-foreground hover:border-primary/40 hover:text-foreground',
            )}
          >
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Portal Pengelola
          </Link>
          <Link
            href="/recommendations"
            className={cn(
              'inline-flex h-10 items-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors',
              isTransparent
                ? 'bg-accent text-white hover:bg-accent-hover'
                : 'bg-primary text-primary-foreground hover:bg-primary-hover',
            )}
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Rekomendasi AI
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          className={cn(
            'inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl transition-colors md:hidden',
            isTransparent
              ? 'text-white hover:bg-white/15'
              : 'text-foreground hover:bg-surface-muted',
          )}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-border bg-background px-4 pb-6 pt-4 text-foreground md:hidden">
          <nav aria-label="Navigasi mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex h-11 items-center rounded-xl px-4 text-sm font-medium text-foreground hover:bg-surface-muted"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 grid gap-2 border-t border-border pt-4">
            <Link
              href="/recommendations"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Rekomendasi Wisata AI
            </Link>
            <Link
              href="/admin/login"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border bg-surface px-5 text-sm font-semibold text-foreground"
            >
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Portal Pengelola / CMS
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
