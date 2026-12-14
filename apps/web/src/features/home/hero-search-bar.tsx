'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { Compass, Search, Wallet } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { TOURISM_DOMAINS } from '@/data/mock-tourism';

const QUICK_TAGS = ['Air Terjun', 'Pantai', 'Kuliner', 'Kopi', 'Festival', 'Budaya'];

export function HeroSearchBar() {
  const router = useRouter();
  const [query, setQuery] = React.useState('');
  const [selectedType, setSelectedType] = React.useState('ALL');
  const [budget, setBudget] = React.useState('ALL');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (selectedType !== 'ALL') params.set('type', selectedType);
    if (budget !== 'ALL') params.set('maxPrice', budget);
    const qs = params.toString();
    router.push(qs ? `/explore?${qs}` : '/explore');
  };

  return (
    <div className="w-full max-w-4xl">
      <form
        onSubmit={handleSubmit}
        className="grid gap-2.5 rounded-3xl border border-white/25 bg-white/95 p-3 text-foreground shadow-[0_24px_60px_rgba(0,0,0,0.32)] backdrop-blur-md md:grid-cols-12 md:items-center md:p-3.5"
      >
        <label className="relative flex items-center md:col-span-5">
          <span className="sr-only">Cari destinasi, kuliner, atau event</span>
          <Search
            className="pointer-events-none absolute left-3.5 h-4 w-4 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Mau menjelajah ke mana hari ini?"
            className="h-12 w-full rounded-2xl bg-surface-muted/70 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/25"
          />
        </label>

        <label className="relative flex items-center md:col-span-3">
          <span className="sr-only">Pilih kategori domain</span>
          <Compass
            className="pointer-events-none absolute left-3.5 h-4 w-4 text-muted-foreground"
            aria-hidden="true"
          />
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="h-12 w-full cursor-pointer appearance-none rounded-2xl bg-surface-muted/70 pl-10 pr-8 text-sm font-medium text-foreground focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/25"
          >
            <option value="ALL">Semua 6 Domain</option>
            {TOURISM_DOMAINS.map((domain) => (
              <option key={domain.type} value={domain.type}>
                {domain.label}
              </option>
            ))}
          </select>
        </label>

        <label className="relative flex items-center md:col-span-2">
          <span className="sr-only">Batas anggaran</span>
          <Wallet
            className="pointer-events-none absolute left-3.5 h-4 w-4 text-muted-foreground"
            aria-hidden="true"
          />
          <select
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="h-12 w-full cursor-pointer appearance-none rounded-2xl bg-surface-muted/70 pl-10 pr-6 text-sm font-medium text-foreground focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/25"
          >
            <option value="ALL">Semua Harga</option>
            <option value="50000">≤ Rp50 rb</option>
            <option value="150000">≤ Rp150 rb</option>
            <option value="500000">≤ Rp500 rb</option>
          </select>
        </label>

        <div className="md:col-span-2">
          <Button type="submit" variant="primary" className="h-12 w-full rounded-2xl">
            Jelajahi
          </Button>
        </div>
      </form>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-white/90">
        <span className="font-medium text-white/75">Populer:</span>
        {QUICK_TAGS.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => router.push(`/explore?q=${encodeURIComponent(tag)}`)}
            className="cursor-pointer rounded-full border border-white/25 bg-black/25 px-3 py-1.5 font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/20"
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
}
