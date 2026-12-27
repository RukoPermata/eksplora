'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type {
  PublicDistrict,
  PublicRecommendationEntry,
  TourismItemType,
} from '@eksplora/types';
import gsap from 'gsap';
import { ArrowRight, Sparkles } from 'lucide-react';
import { DOMAIN_META_MAP, requestRecommendations } from '@/lib/tourism-api';
import { siteConfig } from '@/lib/site-config';
import { cn } from '@/lib/utils';

const INTEREST_CHIPS = [
  { id: 'alam', label: 'Ekowisata' },
  { id: 'danau', label: 'Danau & Air' },
  { id: 'pegunungan', label: 'Pegunungan' },
  { id: 'budaya', label: 'Warisan Budaya' },
  { id: 'kuliner', label: 'Kuliner Lokal' },
  { id: 'keluarga', label: 'Ramah Keluarga' },
];

const TYPE_OPTIONS: { value: TourismItemType; label: string }[] = [
  { value: 'DESTINATION', label: 'Alam & Objek Wisata' },
  { value: 'CULINARY', label: 'Kuliner & Cita Rasa' },
  { value: 'ACCOMMODATION', label: 'Penginapan & Eco-Lodge' },
  { value: 'EVENT', label: 'Event & Festival Budaya' },
];

const BUDGET_OPTIONS = [
  { value: 50000, label: 'Hemat (≤ Rp50 rb / aktivitas)' },
  { value: 150000, label: 'Nyaman (≤ Rp150 rb / aktivitas)' },
  { value: 500000, label: 'Fleksibel (≤ Rp500 rb / aktivitas)' },
];

type TravelGroup = 'SOLO' | 'COUPLE' | 'FAMILY' | 'GROUP';

const GROUP_OPTIONS: { value: TravelGroup; label: string }[] = [
  { value: 'SOLO', label: 'Solo Traveler' },
  { value: 'COUPLE', label: 'Pasangan (2 orang)' },
  { value: 'FAMILY', label: 'Keluarga' },
  { value: 'GROUP', label: 'Rombongan' },
];

interface AiSpotlightSectionProps {
  districts: PublicDistrict[];
  initialMatch: PublicRecommendationEntry | null;
}

export function AiSpotlightSection({
  districts,
  initialMatch,
}: AiSpotlightSectionProps) {
  const router = useRouter();
  const [preferredType, setPreferredType] = React.useState<TourismItemType>('DESTINATION');
  const [budgetMax, setBudgetMax] = React.useState<number>(150000);
  const [districtSlug, setDistrictSlug] = React.useState<string>('all');
  const [travelGroup, setTravelGroup] = React.useState<TravelGroup>('FAMILY');
  const [selectedInterests, setSelectedInterests] = React.useState<string[]>(['alam', 'danau']);
  const [topMatch, setTopMatch] = React.useState<PublicRecommendationEntry | null>(initialMatch);
  const [loading, setLoading] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);

  const previewCardRef = React.useRef<HTMLDivElement | null>(null);
  const [generationCount, setGenerationCount] = React.useState(0);

  React.useEffect(() => {
    if (generationCount === 0 || !previewCardRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.fromTo(
      previewCardRef.current,
      { opacity: 0.35, y: 12, scale: 0.985 },
      { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: 'power2.out', clearProps: 'transform,opacity' },
    );
  }, [generationCount]);

  const toggleInterest = (id: string) => {
    setSelectedInterests((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleGenerate = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const result = await requestRecommendations({
        interests: selectedInterests,
        preferredTypes: [preferredType],
        districtSlug,
        budgetMax,
        travelGroup,
      });
      setTopMatch(result.items[0] ?? null);
      setGenerationCount((c) => c + 1);
    } catch {
      setErrorMsg('Gagal menghubungi API rekomendasi. Pastikan backend apps/api berjalan.');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenFull = () => {
    const params = new URLSearchParams();
    if (selectedInterests.length > 0) params.set('interests', selectedInterests.join(','));
    params.set('budget', String(budgetMax));
    router.push(`/recommendations?${params.toString()}`);
  };

  return (
    <section
      id="ai-recommendation"
      className="scroll-mt-[72px] border-y border-border bg-surface-muted py-16 lg:py-20"
    >
      <div
        data-gsap="stagger-group"
        className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8"
      >
        <div data-gsap="stagger-item" className="flex flex-col gap-6 lg:col-span-5">
          <div className="inline-flex items-center gap-1.5 self-start rounded-full border border-border bg-surface px-4 py-1.5">
            <Sparkles className="h-4 w-4 text-accent" aria-hidden="true" />
            <span className="text-xs font-semibold tracking-[0.025em] text-foreground">
              Asisten Perjalanan {siteConfig.appName}
            </span>
          </div>

          <h2 className="font-editorial text-[28px] font-semibold leading-[1.2] tracking-[-0.02em] text-foreground text-balance lg:text-4xl">
            Petualangan Berikutnya, Direkomendasikan Secara Cerdas.
          </h2>

          <p className="text-base leading-relaxed text-muted-foreground lg:text-lg">
            Ceritakan preferensi perjalanan Anda, lalu biarkan {siteConfig.appName} menyaring data
            destinasi terverifikasi langsung dari database PostgreSQL {siteConfig.regionName}.
          </p>

          {errorMsg && (
            <p className="rounded-lg border border-destructive/30 bg-surface px-4 py-3 text-xs font-medium text-destructive">
              {errorMsg}
            </p>
          )}

          {topMatch && (
            <div
              ref={previewCardRef}
              className="flex flex-col gap-2.5 rounded-lg border border-border bg-surface p-6"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold tracking-wider text-secondary uppercase">
                  Rekomendasi Terpilih (Live DB)
                </span>
                <span className="text-xs font-semibold text-muted-foreground tabular-nums">
                  {topMatch.matchScore}% Cocok
                </span>
              </div>
              <h3 className="font-editorial text-[22px] font-semibold leading-snug text-foreground">
                {topMatch.item.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{topMatch.reason}</p>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-xs font-semibold">
                <span className="text-accent">
                  {DOMAIN_META_MAP[topMatch.item.itemType].label} • {topMatch.item.districtName}
                </span>
                <Link
                  href={`/destinations/${topMatch.item.slug}`}
                  className="inline-flex items-center gap-1 text-primary hover:text-secondary"
                >
                  Lihat detail
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          )}
        </div>

        <div
          data-gsap="stagger-item"
          className="flex flex-col gap-6 rounded-lg border border-border bg-surface p-6 sm:p-8 lg:col-span-7"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold tracking-[0.02em] text-foreground">
                Jenis destinasi pilihan
              </span>
              <select
                value={preferredType}
                onChange={(e) => setPreferredType(e.target.value as TourismItemType)}
                className="h-11 w-full cursor-pointer rounded-md border border-border bg-background px-3.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              >
                {TYPE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold tracking-[0.02em] text-foreground">
                Kisaran anggaran
              </span>
              <select
                value={budgetMax}
                onChange={(e) => setBudgetMax(Number(e.target.value))}
                className="h-11 w-full cursor-pointer rounded-md border border-border bg-background px-3.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              >
                {BUDGET_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold tracking-[0.02em] text-foreground">
                Wilayah / Kecamatan
              </span>
              <select
                value={districtSlug}
                onChange={(e) => setDistrictSlug(e.target.value)}
                className="h-11 w-full cursor-pointer rounded-md border border-border bg-background px-3.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="all">Semua Kecamatan</option>
                {districts.map((d) => (
                  <option key={d.slug} value={d.slug}>
                    {d.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold tracking-[0.02em] text-foreground">
                Profil rombongan
              </span>
              <select
                value={travelGroup}
                onChange={(e) => setTravelGroup(e.target.value as TravelGroup)}
                className="h-11 w-full cursor-pointer rounded-md border border-border bg-background px-3.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              >
                {GROUP_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="flex flex-col gap-2.5">
            <span className="text-xs font-semibold tracking-[0.02em] text-foreground">
              Minat perjalanan
            </span>
            <div className="flex flex-wrap gap-2">
              {INTEREST_CHIPS.map((chip) => {
                const active = selectedInterests.includes(chip.id);
                return (
                  <button
                    key={chip.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleInterest(chip.id)}
                    className={cn(
                      'inline-flex cursor-pointer items-center rounded-full px-4 py-2 text-xs font-semibold tracking-[0.025em] transition-colors duration-150',
                      active
                        ? 'bg-primary text-primary-foreground'
                        : 'border border-border bg-background text-foreground hover:bg-surface-muted',
                    )}
                  >
                    {chip.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
            <button
              type="button"
              onClick={handleOpenFull}
              className="cursor-pointer text-sm font-semibold text-primary underline-offset-4 hover:underline"
            >
              Buka form preferensi lengkap →
            </button>

            <button
              type="button"
              disabled={loading}
              onClick={() => void handleGenerate()}
              className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground transition-colors duration-150 hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-60"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span className="whitespace-nowrap">
                {loading ? 'Menyaring Data...' : 'Buat Rekomendasi'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
