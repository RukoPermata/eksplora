import { Suspense } from 'react';
import { ExploreClient } from '@/features/explore/explore-client';

export default function ExplorePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-muted-foreground sm:px-6 lg:px-8">
          Memuat direktori pariwisata...
        </div>
      }
    >
      <ExploreClient />
    </Suspense>
  );
}
