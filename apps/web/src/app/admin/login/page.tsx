'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Compass, Eye, EyeOff, Lock, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { siteConfig } from '@/lib/site-config';

export default function AdminLoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = React.useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    router.push('/admin/dashboard');
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Kembali ke Beranda Publik
          </Link>

          <div className="mx-auto mt-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
            <Compass className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="font-editorial mt-4 text-3xl font-semibold text-foreground">
            Portal Pengelola {siteConfig.appName}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Diskominfo {siteConfig.regionName} • CMS & Analytics
          </p>
        </div>

        <Card className="rounded-3xl">
          <CardContent className="p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="admin-email" className="block text-xs font-semibold text-foreground">
                  Email Pengelola
                </Label>
                <Input
                  id="admin-email"
                  type="email"
                  autoComplete="username"
                  defaultValue="admin@eksplora.go.id"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <Label
                  htmlFor="admin-password"
                  className="block text-xs font-semibold text-foreground"
                >
                  Kata Sandi
                </Label>
                <div className="relative">
                  <Input
                    id="admin-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    defaultValue="eksplora-demo-2026"
                    className="pr-11"
                    required
                  />
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                        className="absolute right-2 top-1/2 h-8 w-8 -translate-y-1/2 rounded-lg text-muted-foreground hover:bg-surface-muted"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent side="left">
                      {showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                    </TooltipContent>
                  </Tooltip>
                </div>
              </div>

              <Button type="submit" variant="primary" size="lg" className="mt-2 w-full">
                <Lock className="h-4 w-4" aria-hidden="true" />
                Masuk ke Dashboard (UI Preview)
              </Button>
            </form>

            <div className="mt-6 flex items-start gap-2.5 rounded-2xl bg-surface-muted/70 p-3.5 text-xs text-muted-foreground">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <p>
                Dilindungi akses berbasis peran (RBAC) dan <strong>Inactivity Session Timeout 15 menit</strong>{' '}
                sesuai standar keamanan proyek.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
