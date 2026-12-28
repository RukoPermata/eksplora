import { Suspense } from 'react';
import { CmsClient } from '@/features/admin/cms-client';

export default function AdminCmsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#F4F6FA] text-sm text-[#6B7280]">
          Memuat panel CMS...
        </div>
      }
    >
      <CmsClient />
    </Suspense>
  );
}
