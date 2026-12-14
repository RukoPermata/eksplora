'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, CheckCircle2, Database, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const INTEREST_OPTIONS = [
  { id: 'alam', label: 'Wisata Alam' },
  { id: 'pantai', label: 'Pantai & Senja' },
  { id: 'kuliner', label: 'Kuliner Lokal' },
  { id: 'budaya', label: 'Budaya & Sejarah' },
  { id: 'kopi', label: 'Kopi & Santai' },
  { id: 'keluarga', label: 'Ramah Keluarga' },
];

const BUDGET_PRESETS = [
  { value: 50000, label: 'Hemat (≤ Rp50 rb)' },
  { value: 150000, label: 'Menengah (≤ Rp150 rb)' },
  { value: 500000, label: 'Fleksibel (≤ Rp500 rb)' },
];

export function AiSpotlightSection() {
  const router = useRouter();
  const [selectedInterests, setSelectedInterests] = React.useState<string[]>(['alam', 'kuliner']);
  const [budget, setBudget] = React.useState<number>(150000);

  const toggleInterest = (id: string) => {
    setSelectedInterests((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleLaunchAi = () => {
    const params = new URLSearchParams();
    if (selectedInterests.length > 0) params.set('interests', selectedInterests.join(','));
    params.set('budget', String(budget));
    router.push(`/recommendations?${params.toString()}`);
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-[2rem] bg-[#0f4c3a] px-6 py-12 text-white shadow-[0_24px_64px_rgba(15,76,58,0.2)] sm:px-10 lg:px-14 lg:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#c85a2b]/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 left-1/3 h-72 w-72 rounded-full bg-teal-400/15 blur-3xl"
        />

        <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-5 lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-amber-200 uppercase">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Database-First Hybrid AI
            </span>
            <h2 className="font-editorial text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
              Rencanakan Perjalanan Lebih Personal dengan Asisten AI
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-emerald-50/85">
              Cukup pilih minat dan kisaran anggaranmu. Sistem menyaring data pariwisata
              terverifikasi dari basis data resmi terlebih dahulu, lalu AI merangkai rekomendasi
              destinasi beserta alasan mengapa tempat tersebut pas untukmu.
            </p>
            <ul className="space-y-2.5 pt-1 text-sm text-emerald-50/90">
              <li className="flex items-center gap-2.5">
                <Database className="h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
                Fakta harga, lokasi, dan fasilitas 100% terverifikasi dari database daerah.
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
                Menyesuaikan minat, anggaran, fasilitas wajib, dan tipe rombongan.
              </li>
            </ul>
          </div>

          <div className="rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur-md lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.14em] text-amber-200 uppercase">
              1. Pilih Minat Perjalanan
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {INTEREST_OPTIONS.map((option) => {
                const active = selectedInterests.includes(option.id);
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => toggleInterest(option.id)}
                    aria-pressed={active}
                    className={cn(
                      'cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all',
                      active
                        ? 'bg-white text-primary shadow-sm'
                        : 'border border-white/25 bg-white/5 text-white hover:bg-white/15',
                    )}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            <p className="mt-6 text-xs font-semibold tracking-[0.14em] text-amber-200 uppercase">
              2. Pilih Kisaran Anggaran per Aktivitas
            </p>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              {BUDGET_PRESETS.map((preset) => {
                const active = budget === preset.value;
                return (
                  <button
                    key={preset.value}
                    type="button"
                    onClick={() => setBudget(preset.value)}
                    aria-pressed={active}
                    className={cn(
                      'cursor-pointer rounded-2xl px-3.5 py-2.5 text-left text-xs font-semibold transition-all',
                      active
                        ? 'bg-accent text-white shadow-sm'
                        : 'border border-white/20 bg-white/5 text-white/90 hover:bg-white/15',
                    )}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-emerald-100/80">
                Tanpa perlu login — hasil instan kurang dari 3 detik.
              </p>
              <Button
                type="button"
                variant="light"
                size="lg"
                onClick={handleLaunchAi}
                className="shrink-0"
              >
                Buat Rekomendasi
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
