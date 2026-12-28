'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Compass, Eye, EyeOff, Lock, ShieldCheck } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';

const LOGIN_HERO =
  'https://images.unsplash.com/photo-1602154663343-89fe0bf541ab?auto=format&fit=crop&w=1400&q=80';

export default function AdminLoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = React.useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    router.push('/admin/dashboard');
  };

  return (
    <div className="grid min-h-screen bg-[#F4F6FA] lg:grid-cols-12">
      {/* Left Visual Column */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-[#0F172A] p-10 text-white lg:col-span-6 lg:flex">
        <img
          src={LOGIN_HERO}
          alt={`Panorama pegunungan ${siteConfig.regionName}`}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/90 via-[#0F172A]/50 to-[#123D32]/50" />

        <div className="relative z-10 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#6366F1] text-white shadow-md">
            <Compass className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-lg font-bold leading-none">{siteConfig.appName} CMS</p>
            <p className="text-xs text-white/75">{siteConfig.regionName}</p>
          </div>
        </div>

        <div className="relative z-10 max-w-md space-y-3">
          <h1 className="text-3xl font-bold leading-tight tracking-tight">
            Kelola informasi pariwisata {siteConfig.regionName} dalam satu dashboard.
          </h1>
          <p className="text-sm leading-relaxed text-white/80">
            Atur konten 6 domain pariwisata, pantau tren pencarian wisatawan, dan kelola hak akses
            pengguna berbasis peran (RBAC).
          </p>
        </div>

        <p className="relative z-10 text-xs text-white/65">
          Diskominfo {siteConfig.regionName} • Dilindungi Inactivity Session Timeout 15 menit
        </p>
      </div>

      {/* Right Login Card Column */}
      <div className="flex flex-col items-center justify-center px-4 py-12 lg:col-span-6">
        <div className="w-full max-w-md space-y-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] hover:text-[#2563EB]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Kembali ke Website Publik
          </Link>

          <div className="rounded-2xl border border-[#E6EAF2] bg-white p-7 shadow-[0_8px_28px_rgba(15,23,42,0.05)] sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#6366F1] text-white lg:hidden">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-xl font-bold text-[#111827]">Masuk ke CMS</h2>
                <p className="text-xs text-[#6B7280]">
                  Portal Pengelola {siteConfig.appName} — {siteConfig.regionName}
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[#374151]">Email Pengelola</span>
                <input
                  id="admin-email"
                  type="email"
                  autoComplete="username"
                  defaultValue="admin@eksplora.go.id"
                  required
                  className="h-11 w-full rounded-xl border border-[#D1D5DB] bg-white px-3.5 text-sm text-[#111827] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[#374151]">Kata Sandi</span>
                <div className="relative">
                  <input
                    id="admin-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    defaultValue="EksploraDev2027!"
                    required
                    className="h-11 w-full rounded-xl border border-[#D1D5DB] bg-white pl-3.5 pr-11 text-sm text-[#111827] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                    className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-[#6B7280] hover:bg-[#F3F4F6]"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </label>

              <button
                type="submit"
                className="mt-2 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 text-sm font-semibold text-white shadow-[0_6px_16px_rgba(37,99,235,0.28)] transition-colors hover:bg-[#1D4ED8]"
              >
                <Lock className="h-4 w-4" aria-hidden="true" />
                Masuk ke Dashboard (UI Preview)
              </button>
            </form>

            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#E6EAF2] bg-[#F8FAFF] p-3.5 text-xs text-[#475569]">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
              <p>
                Sesi dilindungi akses berbasis peran (RBAC) dan otomatis berakhir setelah{' '}
                <strong>15 menit tidak aktif</strong> (NFR-06).
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
