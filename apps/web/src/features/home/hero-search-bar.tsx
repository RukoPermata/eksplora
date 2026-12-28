'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { LayoutGrid, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { TOURISM_DOMAINS } from '@/lib/tourism-api';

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
      className="hero-search-pill grid w-full max-w-4xl scroll-mt-24 grid-cols-1 items-center gap-2 rounded-[28px] border border-white/60 bg-surface p-2 text-foreground shadow-lg transition-shadow focus-within:ring-2 focus-within:ring-white/75 md:grid-cols-12 md:rounded-full"
    >
      <label className="flex items-center gap-2.5 px-4 py-2 md:col-span-6">
        <Search className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
        <Input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari destinasi, kuliner, atau penginapan…"
          aria-label="Cari destinasi wisata"
          className="h-auto w-full rounded-none border-0 bg-transparent p-0 text-base text-foreground shadow-none outline-none placeholder:text-muted-foreground focus:outline-none focus-visible:border-transparent focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-offset-0"
        />
      </label>

      <div className="flex items-center gap-2.5 border-border px-4 py-2 md:col-span-3 md:border-l">
        <LayoutGrid className="h-5 w-5 shrink-0 text-secondary" aria-hidden="true" />
        <Select value={selectedType} onValueChange={setSelectedType}>
          <SelectTrigger
            aria-label="Filter kategori"
            className="h-auto w-full rounded-none border-0 bg-transparent px-0 py-0 text-base text-foreground shadow-none outline-none focus:outline-none focus-visible:border-transparent focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-offset-0 [&_svg]:text-foreground"
          >
            <SelectValue placeholder="Semua Kategori" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">Semua Kategori</SelectItem>
            {TOURISM_DOMAINS.map((domain) => (
              <SelectItem key={domain.type} value={domain.type}>
                {domain.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex justify-end md:col-span-3">
        <Button
          type="submit"
          variant="highlight"
          className="h-12 w-full rounded-full px-6 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Cari
        </Button>
      </div>
    </form>
  );
}
