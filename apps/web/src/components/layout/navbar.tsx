'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Menu, Search, Sparkles, X } from 'lucide-react';
import { EksploraLogoMark } from '@/components/layout/logo-mark';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { siteConfig } from '@/lib/site-config';
import { cn } from '@/lib/utils';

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

function NavbarInner() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentType = searchParams.get('type');

  const [mobileOpen, setMobileOpen] = React.useState(false);

  React.useEffect(() => {
    setMobileOpen(false);
  }, [pathname, currentType]);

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
    <header className="fixed inset-x-4 top-3 z-50 mx-auto max-w-7xl rounded-[32px] bg-[#f3f5f4] text-foreground shadow-sm sm:inset-x-6 lg:inset-x-8">
      <div className="flex h-16 items-center justify-between gap-3 px-4 lg:px-6">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-sm text-foreground"
        >
          <EksploraLogoMark />
          <span className="text-xl font-bold leading-none tracking-tight">
            {siteConfig.appName}
          </span>
        </Link>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-4 lg:flex xl:gap-7">
          {NAV_LINKS.map((item) => {
            const isActive = item.match(pathname, currentType);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'inline-flex items-center gap-1.5 text-sm font-semibold tracking-[0.01em] transition-colors duration-150',
                  isActive ? 'text-primary underline underline-offset-8' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {item.hasSparkle && <Sparkles className="h-4 w-4" aria-hidden="true" />}
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={handleSearchClick}
                aria-label="Cari destinasi"
                className="h-11 w-11 rounded-full bg-white text-foreground hover:bg-surface-muted"
              >
                <Search className="h-[18px] w-[18px]" aria-hidden="true" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="bottom">Cari destinasi</TooltipContent>
          </Tooltip>

          <Button
            asChild
            variant="highlight"
            className="hidden h-10 shrink-0 px-5 text-sm font-bold sm:inline-flex"
          >
            <Link href="/explore">Jelajahi Destinasi</Link>
          </Button>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
                className="h-11 w-11 rounded-full bg-white text-foreground hover:bg-surface-muted lg:hidden"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[86%] max-w-sm">
              <SheetHeader className="border-b border-border px-5 pb-4 pt-5 text-left">
                <SheetTitle className="flex items-center gap-2 text-foreground">
                  <EksploraLogoMark />
                  <span className="text-xl font-bold leading-none tracking-tight">
                    {siteConfig.appName}
                  </span>
                </SheetTitle>
                <SheetDescription className="sr-only">
                  Navigasi utama situs {siteConfig.appName}
                </SheetDescription>
              </SheetHeader>

              <div className="px-4">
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
                            ? 'bg-surface-muted text-primary'
                            : 'text-muted-foreground hover:bg-surface-muted hover:text-foreground',
                        )}
                      >
                        {item.hasSparkle && <Sparkles className="h-4 w-4" aria-hidden="true" />}
                        {item.label}
                      </Link>
                    );
                  })}
                </nav>
                <div className="mt-4 grid gap-2 border-t border-border pt-4">
                  <Button asChild variant="highlight" className="h-11 px-5 text-sm font-bold">
                    <Link href="/explore" onClick={() => setMobileOpen(false)}>
                      Jelajahi Destinasi
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="h-11 px-5 text-sm font-semibold">
                    <Link href="/admin/login" onClick={() => setMobileOpen(false)}>
                      Portal Pengelola / CMS
                    </Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

export function Navbar() {
  return (
    <React.Suspense fallback={null}>
      <NavbarInner />
    </React.Suspense>
  );
}
