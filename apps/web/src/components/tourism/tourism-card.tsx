import Link from 'next/link';
import type { PublicTourismItem } from '@eksplora/types';
import { ArrowUpRight, Calendar, MapPin, Star } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  DOMAIN_META_MAP,
  formatEventDate,
  formatPriceRange,
} from '@/lib/tourism-api';
import { cn } from '@/lib/utils';

interface TourismCardProps {
  item: PublicTourismItem;
  variant?: 'standard' | 'editorial';
  className?: string;
}

export function TourismCard({ item, variant = 'standard', className }: TourismCardProps) {
  const domain = DOMAIN_META_MAP[item.itemType];
  const coverUrl = item.imageUrl ?? domain.imageUrl;

  if (variant === 'editorial') {
    return (
      <Link
        href={`/destinations/${item.slug}`}
        className={cn(
          'group relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-3xl bg-gradient-to-br text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
          domain.gradient,
          className,
        )}
      >
        <img
          src={coverUrl}
          alt={item.title}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10" />

        <div className="relative z-10 flex items-center justify-between gap-2 p-6 pb-0">
          <Badge variant="glass">{domain.label}</Badge>
          <span className="inline-flex items-center gap-1 rounded-full bg-black/45 px-2.5 py-1 text-xs font-semibold text-amber-300 backdrop-blur-md">
            <Star className="h-3.5 w-3.5 fill-amber-300" aria-hidden="true" />
            {item.rating.toFixed(1)}
          </span>
        </div>

        <div className="relative z-10 mt-auto space-y-2.5 p-6">
          <p className="inline-flex items-center gap-1.5 text-xs font-medium text-white/85">
            <MapPin className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
            {item.districtName}
          </p>
          <h3 className="font-editorial text-2xl font-semibold leading-snug text-white group-hover:underline group-hover:decoration-white/60 group-hover:underline-offset-4">
            {item.title}
          </h3>
          <p className="line-clamp-2 text-sm leading-relaxed text-white/80">{item.summary}</p>
          <div className="flex items-center justify-between pt-2 text-xs font-semibold text-white/95">
            <span>{formatPriceRange(item)}</span>
            <span className="inline-flex items-center gap-1 text-amber-200 transition-transform group-hover:translate-x-0.5">
              Selengkapnya
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/destinations/${item.slug}`}
      className={cn(
        'group flex flex-col overflow-hidden rounded-3xl border border-border bg-surface transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-[0_12px_30px_rgba(18,61,50,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        className,
      )}
    >
      <div
        className={cn(
          'relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br',
          domain.gradient,
        )}
      >
        <img
          src={coverUrl}
          alt={item.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
          <Badge variant="glass">{domain.shortLabel}</Badge>
          <span className="inline-flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 text-xs font-semibold text-amber-300 backdrop-blur-md">
            <Star className="h-3 w-3 fill-amber-300" aria-hidden="true" />
            {item.rating.toFixed(1)}
          </span>
        </div>
        {item.eventDetail?.startDate && (
          <div className="absolute bottom-3 left-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white shadow-sm">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              {formatEventDate(item.eventDetail.startDate)}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1 truncate">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
            {item.districtName}
          </span>
          <span className="font-medium text-secondary">{item.categoryName}</span>
        </div>

        <h3 className="font-editorial mt-2 text-xl font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
          {item.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {item.summary}
        </p>

        <div className="my-4 flex flex-wrap gap-1.5">
          {item.facilities.slice(0, 3).map((facility) => (
            <span
              key={facility}
              className="rounded-md bg-surface-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground"
            >
              {facility}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-border/80 pt-4 text-xs">
          <span className="font-semibold text-foreground">{formatPriceRange(item)}</span>
          <span className="inline-flex items-center gap-1 font-semibold text-primary">
            Detail
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}
