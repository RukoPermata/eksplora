import { Footer } from '@/components/layout/footer';
import { Navbar } from '@/components/layout/navbar';
import { PublicMotionShell } from '@/components/motion/public-motion-shell';

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div id="top" className="public-theme flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1 pt-20">
        <PublicMotionShell>{children}</PublicMotionShell>
      </main>
      <Footer />
    </div>
  );
}
