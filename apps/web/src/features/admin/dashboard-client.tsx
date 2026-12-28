'use client';

import * as React from 'react';
import Link from 'next/link';
import type { AdminAnalyticsSummary, PublicTourismItem, TourismItemType } from '@eksplora/types';
import {
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Eye,
  FileText,
  FolderOpen,
  MapPin,
  Plus,
  Sparkles,
  Star,
  Upload,
  UserPlus,
} from 'lucide-react';
import { AdminShell, useAdminUser } from '@/components/layout/admin-shell';
import {
  DomainPerformanceBarChart,
  TrafficTrendAreaChart,
  type DomainChartDatum,
} from '@/features/admin/dashboard-charts';
import { fetchAdminAnalyticsSummary, fetchAdminTourismList } from '@/lib/admin-api';
import { DOMAIN_META_MAP, TOURISM_DOMAINS } from '@/lib/tourism-api';

const DOMAIN_BAR_COLORS: Record<TourismItemType, string> = {
  DESTINATION: '#10B981',
  CULINARY: '#2563EB',
  ACCOMMODATION: '#EF4444',
  TRANSPORTATION: '#F59E0B',
  TOUR_GUIDE: '#8B5CF6',
  EVENT: '#06B6D4',
};

function formatRelativeTime(iso: string): string {
  const diffMin = Math.floor((Date.now() - new Date(iso).getTime()) / 60000);
  if (diffMin < 1) return 'Baru saja';
  if (diffMin < 60) return `${diffMin} menit lalu`;
  const diffHours = Math.floor(diffMin / 60);
  if (diffHours < 24) return `${diffHours} jam lalu`;
  return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short' }).format(new Date(iso));
}

function initialsFrom(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ''}${parts[1][0] ?? ''}`.toUpperCase();
}

function DashboardContent({ onCountChange }: { onCountChange: (count: number) => void }) {
  const user = useAdminUser();
  const [summary, setSummary] = React.useState<AdminAnalyticsSummary | null>(null);
  const [items, setItems] = React.useState<PublicTourismItem[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    if (!user) return;
    let active = true;
    Promise.allSettled([fetchAdminAnalyticsSummary(), fetchAdminTourismList()])
      .then(([summaryRes, listRes]) => {
        if (!active) return;
        if (summaryRes.status === 'fulfilled') {
          setSummary(summaryRes.value);
          onCountChange(summaryRes.value.totalContent);
        }
        if (listRes.status === 'fulfilled') {
          setItems(listRes.value);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [user, onCountChange]);

  const totalContent = summary?.totalContent ?? items.length;
  const totalViews = summary?.totalViews ?? items.reduce((sum, item) => sum + item.viewCount, 0);
  const districtCount = summary?.activeDistricts ?? 0;
  const draftAndArchived = (summary?.draftCount ?? 0) + (summary?.archivedCount ?? 0);
  const activeDomainCount = summary?.activeDomains ?? 0;

  const chartData: DomainChartDatum[] = TOURISM_DOMAINS.map((domain) => {
    const domainItems = items.filter((item) => item.itemType === domain.type);
    return {
      name: domain.shortLabel,
      views: domainItems.reduce((sum, item) => sum + item.viewCount, 0),
      count: domainItems.length,
      color: DOMAIN_BAR_COLORS[domain.type],
    };
  });

  const recentItems = items.slice(0, 3);
  const activities = summary?.recentActivities ?? [];

  const kpiCards = [
    {
      label: 'Total Konten',
      value: loading ? '...' : totalContent.toLocaleString('id-ID'),
      trend: `${summary?.publishedCount ?? 0} terpublikasi`,
      positive: true,
      icon: FileText,
      iconWrap: 'bg-[#EFF6FF] text-[#2563EB]',
    },
    {
      label: 'Total Kunjungan',
      value: loading
        ? '...'
        : totalViews >= 1000
          ? `${(totalViews / 1000).toFixed(1)}K`
          : totalViews.toLocaleString('id-ID'),
      trend: `${summary?.totalSearches ?? 0} log pencarian`,
      positive: true,
      icon: Eye,
      iconWrap: 'bg-[#F5F3FF] text-[#7C3AED]',
    },
    {
      label: 'Kecamatan Aktif',
      value: loading ? '...' : String(districtCount),
      trend: `${activeDomainCount}/6 domain terisi`,
      positive: true,
      icon: MapPin,
      iconWrap: 'bg-[#ECFDF5] text-[#059669]',
    },
    {
      label: 'Draft / Arsip',
      value: loading ? '...' : String(draftAndArchived),
      trend: draftAndArchived === 0 ? 'Semua siap tayang' : 'Perlu ditinjau',
      positive: draftAndArchived === 0,
      icon: FolderOpen,
      iconWrap: 'bg-[#FFF1F2] text-[#E11D48]',
    },
    {
      label: 'Sesi Rekomendasi AI',
      value: loading ? '...' : (summary?.totalAiSessions ?? 0).toLocaleString('id-ID'),
      trend: 'Live dari ai_recommendation_logs',
      positive: true,
      icon: Sparkles,
      iconWrap: 'bg-[#FFF7ED] text-[#EA580C]',
    },
  ];

  return (
    <div className="space-y-5">
      {/* Row 1: 5 Live KPI Cards */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {kpiCards.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="rounded-2xl border border-[#E6EAF2] bg-white p-5 shadow-[0_1px_3px_rgba(16,24,40,0.03)] transition-shadow hover:shadow-[0_6px_18px_rgba(15,23,42,0.06)]"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-medium text-[#6B7280]">{kpi.label}</p>
                  <p className="mt-2 text-2xl font-bold tracking-tight text-[#111827] tabular-nums">
                    {kpi.value}
                  </p>
                </div>
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${kpi.iconWrap}`}
                >
                  <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
              </div>
              <p
                className={`mt-3 inline-flex items-center gap-1 text-[11px] font-semibold ${
                  kpi.positive ? 'text-[#059669]' : 'text-[#DC2626]'
                }`}
              >
                {kpi.positive ? (
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {kpi.trend}
              </p>
            </div>
          );
        })}
      </section>

      {/* Row 2: 2 Interactive Recharts Cards */}
      <section id="analytics" className="grid scroll-mt-24 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <DomainPerformanceBarChart data={chartData} />
        </div>
        <div className="lg:col-span-6">
          <TrafficTrendAreaChart />
        </div>
      </section>

      {/* Row 3: Konten Terbaru (6) + Aktivitas Tim (3) + Aksi Cepat (3) */}
      <section className="grid gap-5 lg:grid-cols-12">
        {/* Konten Terbaru */}
        <div className="rounded-2xl border border-[#E6EAF2] bg-white p-5 shadow-[0_1px_3px_rgba(16,24,40,0.03)] lg:col-span-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-bold text-[#111827]">Konten Terbaru</h2>
            <Link href="/admin/cms" className="text-xs font-semibold text-[#2563EB] hover:underline">
              Lihat Semua
            </Link>
          </div>

          {recentItems.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-8 text-center text-xs text-[#64748B]">
              {loading ? 'Memuat konten...' : 'Belum ada konten di database.'}
            </div>
          ) : (
            <div className="space-y-3">
              {recentItems.map((item) => {
                const domain = DOMAIN_META_MAP[item.itemType];
                return (
                  <Link
                    key={item.id}
                    href="/admin/cms"
                    className="group flex items-start gap-3.5 rounded-xl border border-[#EEF2F6] bg-[#FCFDFF] p-3 transition-colors hover:border-[#2563EB]/30 hover:bg-[#F8FAFF]"
                  >
                    <div className="h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-[#E5E7EB]">
                      <img
                        src={item.imageUrl ?? domain.imageUrl}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="truncate text-sm font-bold text-[#111827] group-hover:text-[#2563EB]">
                          {item.title}
                        </h3>
                        <span className="shrink-0 rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[10px] font-bold text-[#15803D]">
                          {item.status}
                        </span>
                      </div>
                      <p className="mt-0.5 line-clamp-1 text-xs text-[#6B7280]">{item.summary}</p>
                      <div className="mt-2 flex flex-wrap items-center gap-3 text-[11px] font-medium text-[#64748B]">
                        <span className="inline-flex items-center gap-1">
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          {item.viewCount.toLocaleString('id-ID')} views
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Star
                            className="h-3.5 w-3.5 fill-amber-400 text-amber-500"
                            aria-hidden="true"
                          />
                          {item.rating.toFixed(1)}
                        </span>
                        <span>{item.districtName}</span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        {/* Aktivitas Tim (Live dari audit_logs) */}
        <div className="rounded-2xl border border-[#E6EAF2] bg-white p-5 shadow-[0_1px_3px_rgba(16,24,40,0.03)] lg:col-span-3">
          <h2 className="mb-4 text-sm font-bold text-[#111827]">Aktivitas Tim</h2>
          {activities.length === 0 ? (
            <p className="text-xs text-[#6B7280]">
              {loading ? 'Memuat log audit...' : 'Belum ada aktivitas tercatat.'}
            </p>
          ) : (
            <div className="space-y-4">
              {activities.map((entry) => (
                <div key={entry.id} className="flex items-start gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#DBEAFE] text-[11px] font-bold text-[#1D4ED8]">
                    {initialsFrom(entry.userName)}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs leading-snug text-[#374151]">
                      <strong className="font-semibold text-[#111827]">{entry.userName}</strong>{' '}
                      {entry.changesSummary}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#9CA3AF]">
                      {formatRelativeTime(entry.createdAt)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Aksi Cepat */}
        <div className="rounded-2xl border border-[#E6EAF2] bg-white p-5 shadow-[0_1px_3px_rgba(16,24,40,0.03)] lg:col-span-3">
          <h2 className="mb-4 text-sm font-bold text-[#111827]">Aksi Cepat</h2>
          <div className="space-y-2.5">
            <Link
              href="/admin/cms?action=create"
              className="flex h-12 w-full items-center gap-3 rounded-xl border border-[#E6EAF2] bg-white px-3.5 text-xs font-semibold text-[#111827] transition-colors hover:border-[#2563EB]/40 hover:bg-[#F8FAFF]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#2563EB]">
                <Plus className="h-4 w-4" aria-hidden="true" />
              </span>
              Tambah Konten Baru
            </Link>

            <Link
              href="/admin/cms"
              className="flex h-12 w-full items-center gap-3 rounded-xl border border-[#E6EAF2] bg-white px-3.5 text-xs font-semibold text-[#111827] transition-colors hover:border-[#10B981]/40 hover:bg-[#F0FDF4]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#ECFDF5] text-[#059669]">
                <Upload className="h-4 w-4" aria-hidden="true" />
              </span>
              Kelola 6 Domain
            </Link>

            <Link
              href="/admin/users"
              className="flex h-12 w-full items-center gap-3 rounded-xl border border-[#E6EAF2] bg-white px-3.5 text-xs font-semibold text-[#111827] transition-colors hover:border-[#7C3AED]/40 hover:bg-[#F5F3FF]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F5F3FF] text-[#7C3AED]">
                <UserPlus className="h-4 w-4" aria-hidden="true" />
              </span>
              Kelola Pengguna
            </Link>

            <Link
              href="/"
              className="flex h-12 w-full items-center gap-3 rounded-xl border border-[#E6EAF2] bg-white px-3.5 text-xs font-semibold text-[#111827] transition-colors hover:border-[#EA580C]/40 hover:bg-[#FFF7ED]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF7ED] text-[#EA580C]">
                <BarChart3 className="h-4 w-4" aria-hidden="true" />
              </span>
              Lihat Website Publik
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export function DashboardClient() {
  const [contentCount, setContentCount] = React.useState<number | undefined>(undefined);
  return (
    <AdminShell title="Dashboard" contentCount={contentCount}>
      <DashboardContent onCountChange={setContentCount} />
    </AdminShell>
  );
}
