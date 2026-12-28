'use client';

import * as React from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

export interface DomainChartDatum {
  name: string;
  views: number;
  count: number;
  color: string;
}

const MONTHLY_TREND = [
  { label: 'Jan', visitors: 5200, aiSessions: 3100 },
  { label: 'Feb', visitors: 6900, aiSessions: 4200 },
  { label: 'Mar', visitors: 6100, aiSessions: 3800 },
  { label: 'Apr', visitors: 8400, aiSessions: 4900 },
  { label: 'Mei', visitors: 7100, aiSessions: 4600 },
  { label: 'Jun', visitors: 6400, aiSessions: 3900 },
  { label: 'Jul', visitors: 9300, aiSessions: 5600 },
  { label: 'Agu', visitors: 8100, aiSessions: 6400 },
  { label: 'Sep', visitors: 7800, aiSessions: 6100 },
  { label: 'Okt', visitors: 9600, aiSessions: 7300 },
  { label: 'Nov', visitors: 11200, aiSessions: 8800 },
  { label: 'Des', visitors: 11800, aiSessions: 9400 },
];

const WEEKLY_TREND = [
  { label: 'Sen', visitors: 1420, aiSessions: 820 },
  { label: 'Sel', visitors: 1680, aiSessions: 960 },
  { label: 'Rab', visitors: 1590, aiSessions: 910 },
  { label: 'Kam', visitors: 1940, aiSessions: 1180 },
  { label: 'Jum', visitors: 2210, aiSessions: 1390 },
  { label: 'Sab', visitors: 2890, aiSessions: 1840 },
  { label: 'Min', visitors: 3120, aiSessions: 2050 },
];

export function DomainPerformanceBarChart({ data }: { data: DomainChartDatum[] }) {
  const [metric, setMetric] = React.useState<'views' | 'count'>('views');

  return (
    <div className="rounded-2xl border border-[#E6EAF2] bg-white p-5 shadow-[0_1px_3px_rgba(16,24,40,0.03)]">
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 className="text-sm font-bold text-[#111827]">Performa per Domain</h2>
        <select
          value={metric}
          onChange={(e) => setMetric(e.target.value as 'views' | 'count')}
          aria-label="Pilih metrik performa domain"
          className="h-8 cursor-pointer rounded-lg border border-[#E5E7EB] bg-white px-2.5 text-xs font-medium text-[#4B5563] focus:border-[#2563EB] focus:outline-none"
        >
          <option value="views">Kunjungan</option>
          <option value="count">Jumlah Item</option>
        </select>
      </div>

      <div className="h-[250px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barSize={28} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="#F1F5F9" />
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748B', fontSize: 11, fontWeight: 500 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#94A3B8', fontSize: 11 }}
              tickFormatter={(val: number) =>
                metric === 'views' && val >= 1000 ? `${(val / 1000).toFixed(0)}k` : String(val)
              }
            />
            <Tooltip
              cursor={{ fill: 'rgba(241, 245, 249, 0.7)', radius: 8 }}
              contentStyle={{
                borderRadius: '12px',
                border: '1px solid #E2E8F0',
                boxShadow: '0 10px 25px rgba(15, 23, 42, 0.08)',
                fontSize: '12px',
              }}
              formatter={(value) => [
                metric === 'views'
                  ? `${Number(value ?? 0).toLocaleString('id-ID')} kunjungan`
                  : `${Number(value ?? 0)} konten`,
                metric === 'views' ? 'Kunjungan' : 'Total Item',
              ]}
            />
            <Bar
              dataKey={metric}
              radius={[8, 8, 8, 8]}
              background={{ fill: '#F1F3FA', radius: 8 }}
            >
              {data.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function TrafficTrendAreaChart() {
  const [range, setRange] = React.useState<'monthly' | 'weekly'>('monthly');
  const chartData = range === 'monthly' ? MONTHLY_TREND : WEEKLY_TREND;

  return (
    <div className="rounded-2xl border border-[#E6EAF2] bg-white p-5 shadow-[0_1px_3px_rgba(16,24,40,0.03)]">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-sm font-bold text-[#111827]">Tren Kunjungan & Rekomendasi AI</h2>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-3 text-[11px] font-medium text-[#64748B] sm:flex">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#16A36E]" />
              Pengunjung
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#2563EB]" />
              Rekomendasi AI
            </span>
          </div>
          <select
            value={range}
            onChange={(e) => setRange(e.target.value as 'monthly' | 'weekly')}
            aria-label="Pilih rentang waktu tren"
            className="h-8 cursor-pointer rounded-lg border border-[#E5E7EB] bg-white px-2.5 text-xs font-medium text-[#4B5563] focus:border-[#2563EB] focus:outline-none"
          >
            <option value="monthly">Bulanan</option>
            <option value="weekly">Mingguan</option>
          </select>
        </div>
      </div>

      <div className="h-[250px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
            <defs>
              <linearGradient id="cmsVisitorsFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#16A36E" stopOpacity={0.22} />
                <stop offset="95%" stopColor="#16A36E" stopOpacity={0.01} />
              </linearGradient>
              <linearGradient id="cmsAiFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2563EB" stopOpacity={0.18} />
                <stop offset="95%" stopColor="#2563EB" stopOpacity={0.01} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke="#F1F5F9" strokeDasharray="3 3" />
            <XAxis
              dataKey="label"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748B', fontSize: 11, fontWeight: 500 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#94A3B8', fontSize: 11 }}
              tickFormatter={(val: number) => (val >= 1000 ? `${(val / 1000).toFixed(0)}k` : String(val))}
            />
            <Tooltip
              contentStyle={{
                borderRadius: '12px',
                border: '1px solid #E2E8F0',
                boxShadow: '0 10px 25px rgba(15, 23, 42, 0.08)',
                fontSize: '12px',
              }}
              formatter={(value, name) => [
                Number(value ?? 0).toLocaleString('id-ID'),
                name === 'visitors' ? 'Total Pengunjung' : 'Sesi Rekomendasi AI',
              ]}
            />
            <Area
              type="monotone"
              dataKey="visitors"
              stroke="#16A36E"
              strokeWidth={2.25}
              fill="url(#cmsVisitorsFill)"
            />
            <Area
              type="monotone"
              dataKey="aiSessions"
              stroke="#2563EB"
              strokeWidth={2.25}
              fill="url(#cmsAiFill)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
