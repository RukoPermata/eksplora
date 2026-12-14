import { Eye, FolderKanban, Search, Sparkles, TrendingUp } from 'lucide-react';
import { AdminShell } from '@/components/layout/admin-shell';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MOCK_TOURISM_ITEMS, TOURISM_DOMAINS } from '@/data/mock-tourism';

const KPI_CARDS = [
  { label: 'Total Kunjungan (30 Hari)', value: '38.420', delta: '+18,4%', icon: Eye },
  { label: 'Aktivitas Pencarian', value: '12.910', delta: '+24,1%', icon: Search },
  { label: 'Sesi Rekomendasi AI', value: '4.185', delta: '+31,6%', icon: Sparkles },
  {
    label: 'Konten Terpublikasi',
    value: String(MOCK_TOURISM_ITEMS.length),
    delta: '6 Domain Aktif',
    icon: FolderKanban,
  },
];

const TOP_KEYWORDS = [
  { keyword: 'pantai senja', count: 1420, share: 88 },
  { keyword: 'air terjun lembah hijau', count: 1180, share: 74 },
  { keyword: 'ikan bakar pesisir', count: 960, share: 62 },
  { keyword: 'festival lentera', count: 840, share: 54 },
  { keyword: 'homestay kota lama', count: 620, share: 41 },
];

export default function AdminDashboardPage() {
  const domainTraffic = TOURISM_DOMAINS.map((domain) => {
    const views = MOCK_TOURISM_ITEMS.filter((i) => i.itemType === domain.type).reduce(
      (sum, item) => sum + item.viewCount,
      0,
    );
    return { label: domain.label, views };
  });
  const maxViews = Math.max(...domainTraffic.map((d) => d.views), 1);

  return (
    <AdminShell
      title="Dashboard Analytics Pariwisata"
      subtitle="Statistik pengunjung, aktivitas pencarian, dan tren minat wisatawan (FR-05)"
    >
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {KPI_CARDS.map((kpi) => {
            const Icon = kpi.icon;
            return (
              <Card key={kpi.label}>
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-muted-foreground">{kpi.label}</span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                  <p className="font-editorial mt-3 text-3xl font-semibold text-foreground">
                    {kpi.value}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                    <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                    {kpi.delta}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <Card className="lg:col-span-7">
            <CardHeader>
              <CardTitle>Distribusi Kunjungan per Domain Pariwisata</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {domainTraffic.map((entry) => {
                const widthPercent = Math.round((entry.views / maxViews) * 100);
                return (
                  <div key={entry.label} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-medium">
                      <span className="text-foreground">{entry.label}</span>
                      <span className="text-muted-foreground">
                        {entry.views.toLocaleString('id-ID')} kunjungan
                      </span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-surface-muted">
                      <div
                        className="h-full rounded-full bg-primary transition-all"
                        style={{ width: `${widthPercent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          <Card className="lg:col-span-5">
            <CardHeader>
              <CardTitle>Kata Kunci Pencarian Terpopuler</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {TOP_KEYWORDS.map((row, idx) => (
                <div key={row.keyword} className="flex items-center justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-foreground">
                      {idx + 1}. {row.keyword}
                    </p>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-surface-muted">
                      <div
                        className="h-full rounded-full bg-accent"
                        style={{ width: `${row.share}%` }}
                      />
                    </div>
                  </div>
                  <Badge variant="outline">{row.count.toLocaleString('id-ID')}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminShell>
  );
}
