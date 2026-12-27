'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { LayoutGrid, Search } from 'lucide-react';
import { TOURISM_DOMAINS } from '@/data/mock-tourism';

export function HeroSearchBar() {
  const router = useRouter();
  const [query, setQuery] = React.useState('');
  const [selectedType, setSelectedType] = React.useState('ALL');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (selectedType !== 'ALL') params.set('type', selectedType);
    const qs = params.toString();
    router.push(qs ? `/explore?${qs}` : '/explore');
  };

  return (
    <form
      id="hero-search"
      onSubmit={handleSubmit}
      className="grid w-full max-w-4xl scroll-mt-24 grid-cols-1 items-center gap-2 rounded-lg border border-border bg-surface p-2 text-foreground shadow-lg md:grid-cols-12"
    >
      <label className="flex items-center gap-2.5 px-4 py-2 md:col-span-6">
        <Search className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari kawah, air terjun, desa budaya, kuliner..."
          aria-label="Cari destinasi wisata"
          className="w-full border-0 bg-transparent p-0 text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-0"
        />
      </label>

      <label className="flex items-center gap-2.5 border-border px-4 py-2 md:col-span-3 md:border-l">
        <LayoutGrid className="h-5 w-5 shrink-0 text-secondary" aria-hidden="true" />
        <select
          value={selectedType}
          onChange={(e) => setSelectedType(e.target.value)}
          aria-label="Filter kategori"
          className="w-full cursor-pointer border-0 bg-transparent p-0 text-base text-foreground focus:outline-none focus:ring-0"
        >
          <option value="ALL">Semua Kategori</option>
          {TOURISM_DOMAINS.map((domain) => (
            <option key={domain.type} value={domain.type}>
              {domain.label}
            </option>
          ))}
        </select>
      </label>

      <div className="flex justify-end md:col-span-3">
        <button
          type="submit"
          className="inline-flex h-12 w-full cursor-pointer items-center justify-center rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors duration-150 hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Cari
        </button>
      </div>
    </form>
  );
}
