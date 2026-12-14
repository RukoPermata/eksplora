import { Suspense } from 'react';
import { RecommendationsClient } from '@/features/recommendations/recommendations-client';

export default function RecommendationsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-muted-foreground sm:px-6 lg:px-8">
          Menyiapkan asisten rekomendasi AI...
        </div>
      }
    >
      <RecommendationsClient />
    </Suspense>
  );
}
