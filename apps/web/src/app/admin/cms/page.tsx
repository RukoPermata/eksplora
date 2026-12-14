'use client';

import * as React from 'react';
import { type TourismItemType } from '@eksplora/types';
import { Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { AdminShell } from '@/components/layout/admin-shell';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  DOMAIN_META_MAP,
  MOCK_TOURISM_ITEMS,
  TOURISM_DOMAINS,
  formatPriceRange,
} from '@/data/mock-tourism';

export default function AdminCmsPage() {
  const [query, setQuery] = React.useState('');
  const [selectedType, setSelectedType] = React.useState<TourismItemType | 'ALL'>('ALL');

  const items = MOCK_TOURISM_ITEMS.filter((item) => {
    if (selectedType !== 'ALL' && item.itemType !== selectedType) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      return (
        item.title.toLowerCase().includes(q) ||
        item.districtName.toLowerCase().includes(q) ||
        item.categoryName.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <AdminShell
      title="Content Management System (CMS)"
      subtitle="Kelola data objek wisata, kuliner, akomodasi, transportasi, pemandu, dan event (FR-04)"
    >
      <div className="space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-1 flex-col gap-2.5 sm:flex-row">
            <label className="relative flex-1 max-w-md">
              <span className="sr-only">Cari konten CMS</span>
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari judul konten atau kecamatan..."
                className="h-11 w-full rounded-xl border border-border bg-surface pl-10 pr-4 text-sm focus:border-primary focus:outline-none"
              />
            </label>

            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value as TourismItemType | 'ALL')}
              aria-label="Filter domain CMS"
              className="h-11 cursor-pointer rounded-xl border border-border bg-surface px-3.5 text-sm font-medium focus:border-primary focus:outline-none"
            >
              <option value="ALL">Semua 6 Domain</option>
              {TOURISM_DOMAINS.map((d) => (
                <option key={d.type} value={d.type}>
                  {d.label}
                </option>
              ))}
            </select>
          </div>

          <Button type="button" variant="primary">
            <Plus className="h-4 w-4" aria-hidden="true" />
            Tambah Konten Baru
          </Button>
        </div>

        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-surface-muted/60 text-xs font-semibold text-muted-foreground uppercase">
                <tr>
                  <th className="px-5 py-3.5">Konten</th>
                  <th className="px-5 py-3.5">Domain</th>
                  <th className="px-5 py-3.5">Lokasi</th>
                  <th className="px-5 py-3.5">Kisaran Biaya</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {items.map((item) => (
                  <tr key={item.id} className="hover:bg-surface-muted/35">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-foreground">{item.title}</p>
                      <p className="text-xs text-muted-foreground">{item.categoryName}</p>
                    </td>
                    <td className="px-5 py-4">
                      <Badge variant="primary">{DOMAIN_META_MAP[item.itemType].shortLabel}</Badge>
                    </td>
                    <td className="px-5 py-4 text-muted-foreground">{item.districtName}</td>
                    <td className="px-5 py-4 font-medium text-foreground">
                      {formatPriceRange(item)}
                    </td>
                    <td className="px-5 py-4">
                      <Badge variant="success">{item.status}</Badge>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          aria-label={`Ubah ${item.title}`}
                          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-muted-foreground hover:bg-surface-muted hover:text-primary"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          aria-label={`Hapus ${item.title}`}
                          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-muted-foreground hover:bg-red-50 hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </AdminShell>
  );
}
