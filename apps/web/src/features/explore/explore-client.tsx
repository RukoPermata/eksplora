'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import type {
  MasterDataPayload,
  PublicTourismItem,
  TourismItemType,
} from '@eksplora/types';
import gsap from 'gsap';
import { Filter, RotateCcw, Search, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import { TourismCard } from '@/components/tourism/tourism-card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DOMAIN_META_MAP,
  TOURISM_DOMAINS,
  fetchMasterData,
  fetchTourismList,
} from '@/lib/tourism-api';
import { siteConfig } from '@/lib/site-config';
import { cn } from '@/lib/utils';

type SortOption = 'popular' | 'rating' | 'price_asc';

export function ExploreClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const gridRef = React.useRef<HTMLDivElement | null>(null);

  const initialQuery = searchParams.get('q') ?? '';
  const initialType = (searchParams.get('type') as TourismItemType | null) ?? 'ALL';
  const initialMaxPrice = searchParams.get('maxPrice') ?? 'ALL';

  const [query, setQuery] = React.useState(initialQuery);
  const [debouncedQuery, setDebouncedQuery] = React.useState(initialQuery);
  const [selectedType, setSelectedType] = React.useState<TourismItemType | 'ALL'>(
    initialType && initialType in DOMAIN_META_MAP ? initialType : 'ALL',
  );
  const [districtSlug, setDistrictSlug] = React.useState<string>('ALL');
  const [maxPrice, setMaxPrice] = React.useState<string>(initialMaxPrice);
  const [selectedFacilities, setSelectedFacilities] = React.useState<string[]>([]);
  const [sortBy, setSortBy] = React.useState<SortOption>('popular');
  const [mobileFilterOpen, setMobileFilterOpen] = React.useState(false);

  const [master, setMaster] = React.useState<MasterDataPayload | null>(null);
  const [items, setItems] = React.useState<PublicTourismItem[]>([]);
  const [totalCount, setTotalCount] = React.useState<number>(0);
  const [loading, setLoading] = React.useState<boolean>(true);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);

  React.useEffect(() => {
    const paramType = searchParams.get('type') as TourismItemType | null;
    const paramQuery = searchParams.get('q') ?? '';
    const paramPrice = searchParams.get('maxPrice') ?? 'ALL';

    if (paramType && paramType in DOMAIN_META_MAP) {
      setSelectedType(paramType);
    } else if (!paramType) {
      setSelectedType('ALL');
    }
    setQuery(paramQuery);
    setDebouncedQuery(paramQuery);
    setMaxPrice(paramPrice);
  }, [searchParams]);

  React.useEffect(() => {
    const handle = window.setTimeout(() => setDebouncedQuery(query), 280);
    return () => window.clearTimeout(handle);
  }, [query]);

  // Ambil master data sekali dari backend REST API
  React.useEffect(() => {
    let active = true;
    fetchMasterData()
      .then((data) => {
        if (active) setMaster(data);
      })
      .catch(() => {
        if (active) {
          setErrorMsg('Gagal memuat data master. Pastikan backend apps/api berjalan di port 4000.');
        }
      });
    return () => {
      active = false;
    };
  }, []);

  // Ambil daftar pariwisata setiap kali filter berubah
  React.useEffect(() => {
    let active = true;
    setLoading(true);
    setErrorMsg(null);

    fetchTourismList({
      q: debouncedQuery,
      type: selectedType,
      districtSlug,
      maxPrice,
      facilities: selectedFacilities,
      sort: sortBy,
      limit: 50,
    })
      .then((res) => {
        if (!active) return;
        setItems(res.items);
        setTotalCount(res.total);
      })
      .catch(() => {
        if (!active) return;
        setErrorMsg('Gagal mengambil data pariwisata dari API. Pastikan pnpm dev:api aktif.');
        setItems([]);
        setTotalCount(0);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [debouncedQuery, selectedType, districtSlug, maxPrice, selectedFacilities, sortBy]);

  React.useEffect(() => {
    if (loading || !gridRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cards = gridRef.current.children;
    if (cards.length === 0) return;

    gsap.fromTo(
      cards,
      { opacity: 0.25, y: 16 },
      { opacity: 1, y: 0, duration: 0.42, stagger: 0.04, ease: 'power2.out', clearProps: 'transform,opacity' },
    );
  }, [items, loading]);

  const syncUrlParams = React.useCallback(
    (nextType: TourismItemType | 'ALL', nextQuery: string, nextMaxPrice: string) => {
      const params = new URLSearchParams();
      if (nextType !== 'ALL') params.set('type', nextType);
      if (nextQuery.trim()) params.set('q', nextQuery.trim());
      if (nextMaxPrice !== 'ALL') params.set('maxPrice', nextMaxPrice);
      const qs = params.toString();
      router.replace(qs ? `/explore?${qs}` : '/explore', { scroll: false });
    },
    [router],
  );

  const handleSelectType = (type: TourismItemType | 'ALL') => {
    setSelectedType(type);
    syncUrlParams(type, query, maxPrice);
  };

  const toggleFacility = (slug: string) => {
    setSelectedFacilities((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug],
    );
  };

  const resetFilters = () => {
    setQuery('');
    setDebouncedQuery('');
    setSelectedType('ALL');
    setDistrictSlug('ALL');
    setMaxPrice('ALL');
    setSelectedFacilities([]);
    setSortBy('popular');
    router.replace('/explore', { scroll: false });
  };

  const totalAllDomains = master
    ? Object.values(master.domainCounts).reduce((sum, n) => sum + n, 0)
    : totalCount;

  const activeFilterCount =
    (selectedType !== 'ALL' ? 1 : 0) +
    (districtSlug !== 'ALL' ? 1 : 0) +
    (maxPrice !== 'ALL' ? 1 : 0) +
    selectedFacilities.length +
    (query.trim() ? 1 : 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <div
        data-gsap="reveal"
        className="flex flex-col gap-5 border-b border-border pb-8 md:flex-row md:items-end md:justify-between"
      >
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold tracking-[0.18em] text-accent uppercase">
            Direktori & Pencarian Multi-Filter • {siteConfig.regionName}
          </p>
          <h1 className="font-editorial text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {selectedType === 'ALL'
              ? 'Jelajahi Seluruh Potensi Wisata'
              : DOMAIN_META_MAP[selectedType].label}
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            {selectedType === 'ALL'
              ? 'Data langsung dari PostgreSQL Supabase untuk 6 domain pariwisata: objek wisata, kuliner, akomodasi, transportasi, pemandu, dan event.'
              : DOMAIN_META_MAP[selectedType].tagline}
          </p>
        </div>

        <Link
          href="/recommendations"
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
        >
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          Bingung? Coba Rekomendasi AI
        </Link>
      </div>

      {/* Domain Tabs (6 Domain FR-01) */}
      <div className="mt-6 flex items-center gap-2 overflow-x-auto pb-2">
        <button
          type="button"
          onClick={() => handleSelectType('ALL')}
          className={cn(
            'shrink-0 cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-colors',
            selectedType === 'ALL'
              ? 'bg-primary text-primary-foreground'
              : 'border border-border bg-surface text-foreground hover:border-primary/40',
          )}
        >
          Semua ({totalAllDomains})
        </button>
        {TOURISM_DOMAINS.map((domain) => {
          const count = master?.domainCounts[domain.type] ?? 0;
          const active = selectedType === domain.type;
          return (
            <button
              key={domain.type}
              type="button"
              onClick={() => handleSelectType(domain.type)}
              className={cn(
                'shrink-0 cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-colors',
                active
                  ? 'bg-primary text-primary-foreground'
                  : 'border border-border bg-surface text-foreground hover:border-primary/40',
              )}
            >
              {domain.label} ({count})
            </button>
          );
        })}
      </div>

      {/* Search + Sort Bar */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="relative flex-1">
          <span className="sr-only">Pencarian full-text wisata</span>
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            id="explore-search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari Puncak Lawang, Maninjau, Itiak Lado Mudo, Ngarai Sianok..."
            className="h-12 w-full rounded-2xl border border-border bg-surface pl-11 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </label>

        <div className="flex items-center gap-2.5">
          <Button
            type="button"
            variant="outline"
            onClick={() => setMobileFilterOpen((prev) => !prev)}
            className="h-12 rounded-2xl lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            Filter {activeFilterCount > 0 ? `(${activeFilterCount})` : ''}
          </Button>

          <label className="flex items-center gap-2">
            <span className="sr-only">Urutkan hasil</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="h-12 cursor-pointer rounded-2xl border border-border bg-surface px-4 text-sm font-medium text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              <option value="popular">Urutkan: Terpopuler</option>
              <option value="rating">Rating Tertinggi</option>
              <option value="price_asc">Harga Terendah</option>
            </select>
          </label>
        </div>
      </div>

      {/* Main Content */}
      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <aside
          className={cn(
            'space-y-6 rounded-3xl border border-border bg-surface p-6 lg:col-span-3 lg:block lg:self-start',
            mobileFilterOpen ? 'block' : 'hidden',
          )}
        >
          <div className="flex items-center justify-between border-b border-border pb-4">
            <h2 className="inline-flex items-center gap-2 text-sm font-semibold text-foreground">
              <Filter className="h-4 w-4 text-primary" aria-hidden="true" />
              Penyaringan Lanjutan
            </h2>
            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-accent hover:underline"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Reset
              </button>
            )}
          </div>

          <div className="space-y-2">
            <label
              htmlFor="district-filter"
              className="block text-xs font-semibold tracking-wider text-foreground uppercase"
            >
              Lokasi / Kecamatan
            </label>
            <select
              id="district-filter"
              value={districtSlug}
              onChange={(e) => setDistrictSlug(e.target.value)}
              className="h-11 w-full cursor-pointer rounded-xl border border-border bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none"
            >
              <option value="ALL">Semua Kecamatan</option>
              {(master?.districts ?? []).map((district) => (
                <option key={district.slug} value={district.slug}>
                  {district.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="budget-filter"
              className="block text-xs font-semibold tracking-wider text-foreground uppercase"
            >
              Anggaran Maksimal
            </label>
            <select
              id="budget-filter"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="h-11 w-full cursor-pointer rounded-xl border border-border bg-background px-3 text-sm text-foreground focus:border-primary focus:outline-none"
            >
              <option value="ALL">Semua Anggaran</option>
              <option value="0">Gratis</option>
              <option value="50000">Maksimal Rp50.000</option>
              <option value="150000">Maksimal Rp150.000</option>
              <option value="500000">Maksimal Rp500.000</option>
            </select>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold tracking-wider text-foreground uppercase">
              Fasilitas Tersedia
            </p>
            <div className="flex flex-wrap gap-2">
              {(master?.facilities ?? []).map((facility) => {
                const active = selectedFacilities.includes(facility.slug);
                return (
                  <button
                    key={facility.slug}
                    type="button"
                    onClick={() => toggleFacility(facility.slug)}
                    aria-pressed={active}
                    className={cn(
                      'cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-colors',
                      active
                        ? 'bg-primary text-primary-foreground'
                        : 'border border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground',
                    )}
                  >
                    {facility.name}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        <section className="lg:col-span-9">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-muted-foreground">
              {loading ? (
                'Memuat data dari PostgreSQL...'
              ) : (
                <>
                  Menampilkan <strong className="text-foreground">{totalCount}</strong> hasil
                  terverifikasi
                </>
              )}
            </p>

            {selectedFacilities.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                {selectedFacilities.map((slug) => {
                  const label = master?.facilities.find((f) => f.slug === slug)?.name ?? slug;
                  return (
                    <Badge key={slug} variant="primary" className="gap-1">
                      {label}
                      <button
                        type="button"
                        onClick={() => toggleFacility(slug)}
                        aria-label={`Hapus filter ${label}`}
                        className="cursor-pointer hover:text-accent"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  );
                })}
              </div>
            )}
          </div>

          {errorMsg && (
            <div className="mb-6 rounded-2xl border border-accent/40 bg-surface-muted p-5 text-sm text-foreground">
              {errorMsg}
            </div>
          )}

          {loading ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((idx) => (
                <div
                  key={idx}
                  className="h-[360px] animate-pulse rounded-2xl border border-border bg-surface-muted/60"
                />
              ))}
            </div>
          ) : items.length > 0 ? (
            <div ref={gridRef} className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {items.map((item) => (
                <TourismCard key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-border bg-surface p-12 text-center">
              <p className="font-editorial text-2xl font-semibold text-foreground">
                Belum ada hasil yang cocok
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
                Coba longgarkan batas anggaran atau kurangi kombinasi fasilitas, atau gunakan asisten
                AI untuk menyusun alternatif terdekat.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <Button type="button" variant="outline" onClick={resetFilters}>
                  Reset Semua Filter
                </Button>
                <Link
                  href="/recommendations"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  Tanya Rekomendasi AI
                </Link>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
