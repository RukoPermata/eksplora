import type { Metadata } from 'next';
import { TooltipProvider } from '@/components/ui/tooltip';
import { siteConfig } from '@/lib/site-config';
import './globals.css';

export const metadata: Metadata = {
  title: `${siteConfig.appName} - Jelajahi Pesona ${siteConfig.regionName}`,
  description: `${siteConfig.tagline} Portal informasi pariwisata terpadu dan rekomendasi perjalanan berbasis AI untuk ${siteConfig.regionName}.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased selection:bg-primary/15 selection:text-primary">
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  );
}
