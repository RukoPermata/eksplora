import type { Metadata } from 'next';
import { siteConfig } from '@/lib/site-config';
import './globals.css';

export const metadata: Metadata = {
  title: `${siteConfig.appName} — ${siteConfig.regionName}`,
  description: `${siteConfig.tagline} Platform informasi pariwisata dan rekomendasi berbasis AI untuk ${siteConfig.regionName}.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
