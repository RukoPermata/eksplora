'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import type { AuthUser } from '@eksplora/types';
import {
  AlertTriangle,
  ArrowLeft,
  BarChart3,
  Bell,
  Compass,
  ExternalLink,
  FileText,
  LayoutDashboard,
  Loader2,
  LogOut,
  Menu,
  Search,
  Settings,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import { fetchCurrentAdmin, logoutAdmin } from '@/lib/admin-api';
import { siteConfig } from '@/lib/site-config';
import { cn } from '@/lib/utils';

const AdminAuthContext = React.createContext<AuthUser | null>(null);

export function useAdminUser(): AuthUser | null {
  return React.useContext(AdminAuthContext);
}

const INACTIVITY_LIMIT_MS = 15 * 60 * 1000;
const INACTIVITY_WARNING_MS = 14 * 60 * 1000;

interface AdminNavItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
}

interface AdminShellProps {
  title: string;
  showBack?: boolean;
  backHref?: string;
  contentCount?: number;
  children: React.ReactNode;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ''}${parts[1][0] ?? ''}`.toUpperCase();
}

export function AdminShell({
  title,
  showBack = false,
  backHref = '/admin/dashboard',
  contentCount,
  children,
}: AdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [headerQuery, setHeaderQuery] = React.useState('');
  const [user, setUser] = React.useState<AuthUser | null>(null);
  const [checkingAuth, setCheckingAuth] = React.useState(true);
  const [idleWarning, setIdleWarning] = React.useState(false);

  React.useEffect(() => {
    let active = true;
    fetchCurrentAdmin()
      .then((currentUser) => {
        if (active) setUser(currentUser);
      })
      .catch(() => {
        if (active) {
          router.replace(`/admin/login?next=${encodeURIComponent(pathname)}`);
        }
      })
      .finally(() => {
        if (active) setCheckingAuth(false);
      });
    return () => {
      active = false;
    };
  }, [pathname, router]);

  const handleLogout = React.useCallback(
    async (reason?: string) => {
      try {
        await logoutAdmin();
      } catch {
        // Abaikan error logout jika sesi sudah kedaluwarsa
      }
      const url = reason
        ? `/admin/login?reason=${encodeURIComponent(reason)}`
        : '/admin/login';
      router.replace(url);
    },
    [router],
  );

  // NFR-06: Inactivity Timeout 15 menit (peringatan di menit ke-14)
  React.useEffect(() => {
    if (!user) return;
    let warnTimer: number;
    let logoutTimer: number;

    const resetTimers = () => {
      setIdleWarning(false);
      window.clearTimeout(warnTimer);
      window.clearTimeout(logoutTimer);
      warnTimer = window.setTimeout(() => setIdleWarning(true), INACTIVITY_WARNING_MS);
      logoutTimer = window.setTimeout(() => void handleLogout('timeout'), INACTIVITY_LIMIT_MS);
    };

    const events = ['mousemove', 'mousedown', 'keydown', 'scroll', 'touchstart'];
    events.forEach((ev) => window.addEventListener(ev, resetTimers, { passive: true }));
    resetTimers();

    return () => {
      window.clearTimeout(warnTimer);
      window.clearTimeout(logoutTimer);
      events.forEach((ev) => window.removeEventListener(ev, resetTimers));
    };
  }, [user, handleLogout]);

  const navItems: AdminNavItem[] = [
    { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/cms', label: 'Konten', icon: FileText, badge: contentCount },
    { href: '/admin/users', label: 'Pengguna', icon: Users },
    { href: '/admin/dashboard#analytics', label: 'Analitik', icon: BarChart3 },
    { href: '/admin/login', label: 'Sesi', icon: Settings },
  ];

  const handleHeaderSearch = (event: React.FormEvent) => {
    event.preventDefault();
    const q = headerQuery.trim();
    router.push(q ? `/admin/cms?q=${encodeURIComponent(q)}` : '/admin/cms');
  };

  if (checkingAuth) {
    return (
      <div className="flex h-dvh flex-col items-center justify-center gap-3 bg-[#F4F6FA] text-[#475569]">
        <Loader2 className="h-6 w-6 animate-spin text-[#2563EB]" />
        <p className="text-xs font-medium">Memverifikasi sesi CMS...</p>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const renderSidebarContent = (onNavigate?: () => void) => (
    <div className="flex h-full flex-col">
      {/* Brand Header */}
      <div className="flex h-[68px] items-center gap-3 px-5">
        <Link
          href="/admin/dashboard"
          onClick={onNavigate}
          className="flex items-center gap-2.5 text-[#111827]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#6366F1] text-white shadow-sm">
            <Compass className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="leading-tight">
            <span className="block text-base font-bold tracking-tight">CMS</span>
            <span className="block text-[11px] font-medium text-[#6B7280]">
              {siteConfig.appName}
            </span>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav aria-label="Navigasi CMS" className="mt-2 min-h-0 flex-1 space-y-1 overflow-y-auto px-3">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isAnalytics = item.href.includes('#analytics');
          const active = !isAnalytics && pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                'flex h-11 items-center justify-between rounded-xl px-3.5 text-sm font-medium transition-all duration-150',
                active
                  ? 'bg-[#2563EB] text-white shadow-[0_6px_16px_rgba(37,99,235,0.28)]'
                  : 'text-[#4B5563] hover:bg-[#F3F5F9] hover:text-[#111827]',
              )}
            >
              <span className="flex items-center gap-3">
                <Icon
                  className={cn('h-[18px] w-[18px]', active ? 'text-white' : 'text-[#6B7280]')}
                  aria-hidden="true"
                />
                <span>{item.label}</span>
              </span>
              {typeof item.badge === 'number' && (
                <span
                  className={cn(
                    'rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums',
                    active ? 'bg-white/20 text-white' : 'bg-[#EEF2FF] text-[#2563EB]',
                  )}
                >
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Security Card + Public Link */}
      <div className="space-y-2.5 p-3">
        <div className="rounded-2xl border border-[#E6EAF2] bg-[#F8FAFF] p-3.5">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#6366F1] to-[#2563EB] text-white shadow-sm">
              <ShieldCheck className="h-[18px] w-[18px]" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-xs font-bold text-[#111827]">Sesi Aman (NFR-06)</p>
              <p className="truncate text-[11px] text-[#6B7280]">Auto-logout 15 menit</p>
            </div>
          </div>
        </div>

        <Link
          href="/"
          onClick={onNavigate}
          className="flex h-10 items-center justify-between rounded-xl px-3.5 text-xs font-semibold text-[#4B5563] transition-colors hover:bg-[#F3F5F9] hover:text-[#111827]"
        >
          <span>Lihat Website Publik</span>
          <ExternalLink className="h-3.5 w-3.5 text-[#6B7280]" aria-hidden="true" />
        </Link>

        <button
          type="button"
          onClick={() => {
            onNavigate?.();
            void handleLogout();
          }}
          className="flex h-10 w-full cursor-pointer items-center gap-2 rounded-xl px-3.5 text-xs font-semibold text-[#DC2626] transition-colors hover:bg-[#FEF2F2]"
        >
          <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Keluar</span>
        </button>
      </div>
    </div>
  );

  return (
    <AdminAuthContext.Provider value={user}>
      <div className="flex h-dvh overflow-hidden bg-[#F4F6FA] text-[#111827]">
        {/* Desktop Sidebar */}
        <aside className="hidden h-full w-[240px] shrink-0 border-r border-[#E6EAF2] bg-white lg:block">
          <div className="h-full">{renderSidebarContent()}</div>
        </aside>

        {/* Mobile Sidebar Drawer */}
        {mobileOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div
              aria-hidden="true"
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-[#111827]/40 backdrop-blur-[2px]"
            />
            <aside className="relative z-10 h-full w-[260px] bg-white shadow-2xl">
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Tutup menu"
                className="absolute right-3 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-[#4B5563] hover:bg-[#F3F5F9]"
              >
                <X className="h-5 w-5" />
              </button>
              {renderSidebarContent(() => setMobileOpen(false))}
            </aside>
          </div>
        )}

        {/* Main Column */}
        <div className="flex min-h-0 min-w-0 flex-1 flex-col">
          {/* Top Bar */}
          <header className="flex h-[68px] shrink-0 items-center justify-between gap-4 border-b border-[#E6EAF2] bg-white/95 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Buka menu navigasi CMS"
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#E6EAF2] text-[#374151] hover:bg-[#F3F5F9] lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>

              <form onSubmit={handleHeaderSearch} className="relative w-full max-w-md">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={headerQuery}
                  onChange={(e) => setHeaderQuery(e.target.value)}
                  placeholder="Cari konten, kecamatan, atau pengguna..."
                  aria-label="Cari di CMS"
                  className="h-10 w-full rounded-xl border border-transparent bg-[#F3F5F9] pl-10 pr-4 text-sm text-[#111827] placeholder:text-[#9CA3AF] transition-colors focus:border-[#2563EB]/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15"
                />
              </form>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              <button
                type="button"
                aria-label="Notifikasi"
                className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E6EAF2] bg-white text-[#4B5563] transition-colors hover:bg-[#F3F5F9]"
              >
                <Bell className="h-[18px] w-[18px]" aria-hidden="true" />
              </button>

              <div className="flex items-center gap-2.5 rounded-full border border-[#E6EAF2] bg-white py-1 pl-1 pr-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#123D32] to-[#287A59] text-xs font-bold text-white">
                  {getInitials(user.name)}
                </span>
                <div className="hidden leading-tight sm:block">
                  <p className="max-w-[140px] truncate text-xs font-bold text-[#111827]">
                    {user.name}
                  </p>
                  <p className="text-[10px] font-medium text-[#6B7280]">{user.role}</p>
                </div>
              </div>
            </div>
          </header>

          {/* Inactivity Warning Banner */}
          {idleWarning && (
            <div className="flex items-center justify-center gap-2 border-b border-amber-200 bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-800">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              <span>
                Sesi akan berakhir dalam 1 menit karena tidak ada aktivitas. Gerakkan kursor untuk
                melanjutkan.
              </span>
            </div>
          )}

          {/* Page Content */}
          <main className="min-h-0 min-w-0 flex-1 overflow-y-auto">
            <div className="mx-auto w-full max-w-[1440px] p-4 sm:p-6 lg:p-7">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  {showBack ? (
                    <Link
                      href={backHref}
                      aria-label="Kembali"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#475569] transition-colors hover:bg-[#F1F5F9]"
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </Link>
                  ) : (
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#475569]">
                      <Compass className="h-4 w-4" aria-hidden="true" />
                    </span>
                  )}
                  <div>
                    <h1 className="text-lg font-bold tracking-tight text-[#111827]">{title}</h1>
                    <p className="text-[11px] font-medium text-[#6B7280]">
                      {siteConfig.appName} • {siteConfig.regionName}
                    </p>
                  </div>
                </div>
              </div>

              {children}
            </div>
          </main>
        </div>
      </div>
    </AdminAuthContext.Provider>
  );
}
