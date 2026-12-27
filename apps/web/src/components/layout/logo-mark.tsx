import { cn } from '@/lib/utils';

export function EksploraLogoMark({ className }: { className?: string }) {
  return (
    <svg
      className={cn('h-8 w-8 shrink-0', className)}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M16 6C19.5 10.5 21 13.8 21 17C21 19.8 18.8 22 16 22C13.2 22 11 19.8 11 17C11 13.8 12.5 10.5 16 6Z"
        fill="currentColor"
        fillOpacity="0.25"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="M16 11V26" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="16" cy="16" r="2" fill="currentColor" />
    </svg>
  );
}
