'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BarChart3,
  Clock,
  Compass,
  ExternalLink,
  FolderKanban,
  LogOut,
  Users,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { siteConfig } from '@/lib/site-config';
import { cn } from '@/lib/utils';

const ADMIN_NAV = [
  { href: '/admin/dashboard', label: 'Dashboard Analytics', icon: BarChart3 },
  { href: '/admin/cms', label: 'CMS 6 Domain', icon: FolderKanban },
  { href: '/admin/users', label: 'Pengguna & RBAC', icon: Users },
];

export function AdminShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="flex h-dvh overflow-hidden bg-background text-foreground">
      {/* Sidebar Desktop */}
      <aside className="hidden h-full w-64 shrink-0 flex-col border-r border-border bg-surface lg:flex">
        <div className="flex h-18 items-center gap-2.5 border-b border-border px-6">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Compass className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="leading-tight">
            <p className="font-editorial text-lg font-bold text-foreground">{siteConfig.appName}</p>
            <p className="text-[10px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
              CMS • {siteConfig.regionName}
            </p>
          </div>
        </div>

        <nav aria-label="Navigasi Admin" className="min-h-0 flex-1 space-y-1 overflow-y-auto p-4">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex h-11 items-center gap-3 rounded-xl px-3.5 text-sm font-semibold transition-colors',
                  active
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-surface-muted hover:text-foreground',
                )}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="space-y-2 border-t border-border p-4">
          <div className="rounded-xl bg-surface-muted/80 p-3 text-xs text-muted-foreground">
            <p className="inline-flex items-center gap-1.5 font-semibold text-foreground">
              <Clock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              Sesi Aman (NFR-06)
            </p>
            <p className="mt-1">Auto-logout setelah 15 menit tidak aktif.</p>
          </div>
          <Link
            href="/"
            className="flex h-10 items-center justify-between rounded-xl px-3 text-xs font-semibold text-muted-foreground hover:bg-surface-muted hover:text-foreground"
          >
            Lihat Website Publik
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <Link
            href="/admin/login"
            className="flex h-10 items-center gap-2 rounded-xl px-3 text-xs font-semibold text-destructive hover:bg-red-50"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            Keluar
          </Link>
        </div>
      </aside>

      {/* Main Panel */}
      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <header className="flex shrink-0 flex-wrap items-center justify-between gap-4 border-b border-border bg-surface px-4 py-4 sm:px-8">
          <div>
            <h1 className="font-editorial text-2xl font-semibold text-foreground">{title}</h1>
            <p className="text-xs text-muted-foreground sm:text-sm">{subtitle}</p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="primary">Role: SUPER_ADMIN (Preview)</Badge>
          </div>
        </header>

        {/* Mobile Admin Nav */}
        <nav
          aria-label="Navigasi Admin Mobile"
          className="flex shrink-0 gap-2 overflow-x-auto border-b border-border bg-surface px-4 py-2.5 lg:hidden"
        >
          {ADMIN_NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold',
                  active
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-surface-muted text-muted-foreground',
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <main className="min-h-0 min-w-0 flex-1 overflow-y-auto p-4 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
