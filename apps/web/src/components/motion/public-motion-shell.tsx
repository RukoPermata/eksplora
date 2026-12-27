'use client';

import * as React from 'react';
import { usePathname } from 'next/navigation';
import { HomeMotionOrchestrator } from '@/components/motion/home-motion-orchestrator';

/**
 * Menerapkan GSAP ScrollTrigger & entrance reveal pada seluruh halaman publik
 * (di luar /admin/* CMS). Re-mount per pathname agar trigger selalu segar saat berpindah route.
 */
export function PublicMotionShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return <HomeMotionOrchestrator key={pathname}>{children}</HomeMotionOrchestrator>;
}
