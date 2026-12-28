'use client';

import * as React from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import type {
  MasterDataPayload,
  PublicAiRecommendationResult,
  TourismItemType,
} from '@eksplora/types';
import gsap from 'gsap';
import {
  ArrowUpRight,
  CheckCircle2,
  Database,
  MapPin,
  Sparkles,
  Star,
  Users,
  Wallet,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Textarea } from '@/components/ui/textarea';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import {
  DOMAIN_META_MAP,
  TOURISM_DOMAINS,
  fetchMasterData,
  formatIdr,
  formatPriceRange,
  requestRecommendations,
} from '@/lib/tourism-api';
import { siteConfig } from '@/lib/site-config';

type TravelGroup = 'SOLO' | 'COUPLE' | 'FAMILY' | 'GROUP';

const INTEREST_CHIPS = [
  { id: 'alam', label: 'Wisata Alam' },
  { id: 'danau', label: 'Danau & Air' },
  { id: 'pegunungan', label: 'Pegunungan' },
  { id: 'kuliner', label: 'Kuliner Lokal' },
  { id: 'budaya', label: 'Budaya & Sejarah' },
  { id: 'trekking', label: 'Trekking' },
  { id: 'keluarga', label: 'Ramah Keluarga' },
  { id: 'hemat', label: 'Wisata Hemat' },
];

const GROUP_OPTIONS: { value: TravelGroup; label: string }[] = [
  { value: 'SOLO', label: 'Solo' },
  { value: 'COUPLE', label: 'Pasangan' },
  { value: 'FAMILY', label: 'Keluarga' },
  { value: 'GROUP', label: 'Rombongan' },
];

export function RecommendationsClient() {
  const searchParams = useSearchParams();
  const resultsRef = React.useRef<HTMLDivElement | null>(null);

  const [master, setMaster] = React.useState<MasterDataPayload | null>(null);
  const [interests, setInterests] = React.useState<string[]>(['alam', 'kuliner']);
  const [preferredTypes, setPreferredTypes] = React.useState<TourismItemType[]>([
    'DESTINATION',
    'CULINARY',
  ]);
  const [districtSlug, setDistrictSlug] = React.useState<string>('all');
  const [budgetMax, setBudgetMax] = React.useState<number>(150000);
  const [requiredFacilities, setRequiredFacilities] = React.useState<string[]>(['mushola']);
  const [travelGroup, setTravelGroup] = React.useState<TravelGroup>('FAMILY');
  const [notes, setNotes] = React.useState('');

  const [recommendation, setRecommendation] =
    React.useState<PublicAiRecommendationResult | null>(null);
  const [isGenerating, setIsGenerating] = React.useState<boolean>(true);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);
  const [generationCount, setGenerationCount] = React.useState(0);

  const runRecommendation = React.useCallback(
    async (override?: { interests?: string[]; budgetMax?: number }) => {
      setIsGenerating(true);
      setErrorMsg(null);
      try {
        const res = await requestRecommendations({
          interests: override?.interests ?? interests,
          preferredTypes,
          districtSlug,
          budgetMax: override?.budgetMax ?? budgetMax,
          requiredFacilities,
          travelGroup,
          notes,
        });
        setRecommendation(res);
        setGenerationCount((c) => c + 1);
      } catch {
        setErrorMsg('Gagal menghubungi API rekomendasi. Pastikan backend apps/api berjalan.');
      } finally {
        setIsGenerating(false);
      }
    },
    [interests, preferredTypes, districtSlug, budgetMax, requiredFacilities, travelGroup, notes],
  );

  React.useEffect(() => {
    fetchMasterData()
      .then((data) => setMaster(data))
      .catch(() => undefined);
  }, []);

  // Sinkronkan query URL saat user berpindah tautan ke /recommendations
  React.useEffect(() => {
    const rawInterests = searchParams.get('interests');
    const rawBudget = searchParams.get('budget');

    const nextInterests = rawInterests
      ? rawInterests.split(',').map((s) => s.trim()).filter(Boolean)
      : ['alam', 'kuliner'];
    const nextBudget = rawBudget ? Number(rawBudget) || 150000 : 150000;

    setInterests(nextInterests);
    setBudgetMax(nextBudget);
    void runRecommendation({ interests: nextInterests, budgetMax: nextBudget });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  React.useEffect(() => {
    if (generationCount === 0 || !resultsRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const cards = resultsRef.current.children;
    if (cards.length === 0) return;

    gsap.fromTo(
      cards,
      { opacity: 0.25, y: 18 },
      {
        opacity: 1,
        y: 0,
        duration: 0.48,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      },
    );
  }, [generationCount]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    void runRecommendation();
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <div data-gsap="reveal" className="max-w-3xl space-y-3 border-b border-border pb-8">
        <Badge variant="accent" className="px-3.5 py-1.5">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          Database-First Hybrid Recommendation
        </Badge>
        <h1 className="font-editorial text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          Asisten Rekomendasi Wisata AI {siteConfig.regionName}
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          Tentukan preferensi perjalanan Anda. Sistem menyaring kandidat langsung dari database
          PostgreSQL resmi, menghitung skor kesesuaian, dan menyusun alasan rekomendasi secara
          transparan.
        </p>
      </div>

      <div data-gsap="stagger-group" className="mt-8 grid gap-8 lg:grid-cols-12">
        <form
          onSubmit={handleSubmit}
          data-gsap="stagger-item"
          className="space-y-6 rounded-3xl border border-border bg-surface p-6 lg:col-span-5 lg:self-start"
        >
          <div className="space-y-3">
            <label className="block text-xs font-semibold tracking-wider text-foreground uppercase">
              1. Minat & Gaya Perjalanan
            </label>
            <ToggleGroup
              type="multiple"
              value={interests}
              onValueChange={setInterests}
              spacing={2}
              className="flex flex-wrap gap-2"
            >
              {INTEREST_CHIPS.map((chip) => (
                <ToggleGroupItem
                  key={chip.id}
                  value={chip.id}
                  variant="outline"
                  className="h-auto rounded-full px-3.5 py-2 text-xs font-semibold text-muted-foreground hover:border-primary/40 hover:text-foreground data-[state=on]:border-primary data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
                >
                  {chip.label}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>

          <div className="space-y-3">
            <label className="block text-xs font-semibold tracking-wider text-foreground uppercase">
              2. Jenis Layanan yang Dicari
            </label>
            <ToggleGroup
              type="multiple"
              value={preferredTypes}
              onValueChange={(value) => setPreferredTypes(value as TourismItemType[])}
              spacing={2}
              className="grid w-full grid-cols-2 gap-2"
            >
              {TOURISM_DOMAINS.map((domain) => (
                <ToggleGroupItem
                  key={domain.type}
                  value={domain.type}
                  variant="outline"
                  className="h-auto w-full justify-start rounded-xl border-border bg-background px-3 py-2.5 text-left text-xs font-semibold whitespace-normal text-muted-foreground hover:border-primary/40 hover:text-foreground data-[state=on]:border-primary data-[state=on]:bg-primary/10 data-[state=on]:text-primary"
                >
                  {domain.label}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label
                htmlFor="ai-district"
                className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-foreground uppercase"
              >
                <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                Area Kecamatan
              </Label>
              <Select value={districtSlug} onValueChange={setDistrictSlug}>
                <SelectTrigger id="ai-district" className="h-11 rounded-xl bg-background px-3 text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Kecamatan</SelectItem>
                  {(master?.districts ?? []).map((d) => (
                    <SelectItem key={d.slug} value={d.slug}>
                      {d.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <span className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-foreground uppercase">
                <Users className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                Profil Rombongan
              </span>
              <ToggleGroup
                type="single"
                value={travelGroup}
                onValueChange={(value) => {
                  if (value) setTravelGroup(value as TravelGroup);
                }}
                spacing={2}
                className="grid w-full grid-cols-2 gap-1.5"
              >
                {GROUP_OPTIONS.map((group) => (
                  <ToggleGroupItem
                    key={group.value}
                    value={group.value}
                    variant="outline"
                    className="h-auto w-full rounded-xl px-2.5 py-2 text-xs font-semibold text-muted-foreground hover:text-foreground data-[state=on]:border-transparent data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
                  >
                    {group.label}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold">
              <label
                htmlFor="ai-budget"
                className="flex items-center gap-1.5 tracking-wider text-foreground uppercase"
              >
                <Wallet className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                Anggaran Maksimal / Aktivitas
              </label>
              <span className="text-primary">{formatIdr(budgetMax)}</span>
            </div>
            <Slider
              id="ai-budget"
              aria-label="Anggaran maksimal per aktivitas"
              min={25000}
              max={600000}
              step={25000}
              value={[budgetMax]}
              onValueChange={(values) => setBudgetMax(values[0] ?? budgetMax)}
              className="py-1"
            />
            <div className="flex justify-between text-[11px] text-muted-foreground">
              <span>Rp25 rb</span>
              <span>Rp300 rb</span>
              <span>Rp600 rb</span>
            </div>
          </div>

          <div className="space-y-2.5">
            <span className="block text-xs font-semibold tracking-wider text-foreground uppercase">
              Fasilitas Prioritas
            </span>
            <ToggleGroup
              type="multiple"
              value={requiredFacilities}
              onValueChange={setRequiredFacilities}
              spacing={2}
              className="flex flex-wrap gap-1.5"
            >
              {(master?.facilities ?? []).slice(0, 6).map((facility) => (
                <ToggleGroupItem
                  key={facility.slug}
                  value={facility.slug}
                  variant="outline"
                  className="h-auto rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground data-[state=on]:border-transparent data-[state=on]:bg-secondary data-[state=on]:text-white"
                >
                  {facility.name}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="ai-notes"
              className="block text-xs font-semibold tracking-wider text-foreground uppercase"
            >
              Catatan Tambahan (Opsional)
            </Label>
            <Textarea
              id="ai-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Contoh: ingin suasana tenang di pagi hari dan tempat makan ramah anak..."
              className="rounded-xl"
            />
          </div>

          <Button type="submit" variant="primary" size="lg" className="w-full" disabled={isGenerating}>
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            {isGenerating ? 'Menyaring Data...' : 'Perbarui Rekomendasi AI'}
          </Button>
        </form>

        <section data-gsap="stagger-item" className="space-y-6 lg:col-span-7">
          {errorMsg && (
            <div className="rounded-2xl border border-accent/40 bg-surface-muted p-5 text-sm text-foreground">
              {errorMsg}
            </div>
          )}

          {recommendation && (
            <Card className="border-primary/20 bg-primary/[0.04]">
              <CardContent className="space-y-3 p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-primary uppercase">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    Ringkasan Rekomendasi AI
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-[11px] font-semibold text-muted-foreground">
                    <Database className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                    Live PostgreSQL • {recommendation.latencyMs} ms
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-foreground">{recommendation.summary}</p>
              </CardContent>
            </Card>
          )}

          <div ref={resultsRef} className="space-y-4">
            {isGenerating && !recommendation ? (
              [1, 2, 3].map((idx) => (
                <div
                  key={idx}
                  className="h-48 animate-pulse rounded-3xl border border-border bg-surface-muted/60"
                />
              ))
            ) : (
              (recommendation?.items ?? []).map((entry, idx) => {
                const domain = DOMAIN_META_MAP[entry.item.itemType];
                const coverUrl = entry.item.imageUrl ?? domain.imageUrl;
                return (
                  <article
                    key={entry.item.id}
                    className="grid overflow-hidden rounded-3xl border border-border bg-surface transition-all hover:border-primary/35 hover:shadow-[0_12px_28px_rgba(18,61,50,0.08)] sm:grid-cols-12"
                  >
                    <div
                      className={`relative min-h-[190px] bg-gradient-to-br sm:col-span-4 ${domain.gradient}`}
                    >
                      <img
                        src={coverUrl}
                        alt={entry.item.title}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute left-3 top-3 flex items-center gap-1.5">
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-white shadow-sm">
                          #{idx + 1}
                        </span>
                        <Badge variant="glass">{domain.shortLabel}</Badge>
                      </div>
                    </div>

                    <div className="flex flex-col justify-between p-5 sm:col-span-8">
                      <div className="space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground">
                            <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                            {entry.item.districtName}
                          </span>
                          <div className="flex items-center gap-2">
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600">
                              <Star
                                className="h-3.5 w-3.5 fill-amber-400 text-amber-500"
                                aria-hidden="true"
                              />
                              {entry.item.rating.toFixed(1)}
                            </span>
                            <Badge variant="success">{entry.matchScore}% Cocok</Badge>
                          </div>
                        </div>

                        <h2 className="font-editorial text-2xl font-semibold text-foreground">
                          {entry.item.title}
                        </h2>

                        <p className="rounded-2xl bg-surface-muted/70 p-3 text-xs leading-relaxed text-foreground/90">
                          <strong className="text-primary">Alasan AI: </strong>
                          {entry.reason}
                        </p>

                        {entry.matchedCriteria.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {entry.matchedCriteria.map((criteria) => (
                              <span
                                key={criteria}
                                className="inline-flex items-center gap-1 rounded-full bg-primary/8 px-2.5 py-0.5 text-[11px] font-medium text-primary"
                              >
                                <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                                {criteria}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border/80 pt-3.5">
                        <span className="text-xs font-semibold text-foreground">
                          {formatPriceRange(entry.item)}
                        </span>
                        <Link
                          href={`/destinations/${entry.item.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                        >
                          Lihat Detail Lengkap
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
