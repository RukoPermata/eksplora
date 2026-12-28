import type {
  AiRecommendationRequest,
  MasterDataPayload,
  PublicAiRecommendationResult,
  PublicTourismDetailPayload,
  PublicTourismItem,
  TourismItemType,
} from '@eksplora/types';
import { apiFetch } from '@/lib/api-client';

export interface TourismDomainMeta {
  type: TourismItemType;
  label: string;
  shortLabel: string;
  tagline: string;
  imageUrl: string;
  gradient: string;
}

export const TOURISM_DOMAINS: TourismDomainMeta[] = [
  {
    type: 'DESTINATION',
    label: 'Objek Wisata',
    shortLabel: 'Wisata',
    tagline: 'Lanskap alam, pegunungan, danau vulkanik, dan ngarai unggulan.',
    imageUrl:
      'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1200&q=80',
    gradient: 'from-emerald-900 via-teal-800 to-emerald-700',
  },
  {
    type: 'CULINARY',
    label: 'Kuliner Khas',
    shortLabel: 'Kuliner',
    tagline: 'Cita rasa otentik Minang, hidangan nagari, dan kopi lokal.',
    imageUrl:
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=80',
    gradient: 'from-amber-900 via-orange-800 to-amber-700',
  },
  {
    type: 'ACCOMMODATION',
    label: 'Akomodasi',
    shortLabel: 'Penginapan',
    tagline: 'Resor tepi danau, eco-lodge, dan homestay ramah keluarga.',
    imageUrl:
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
    gradient: 'from-stone-900 via-emerald-900 to-stone-700',
  },
  {
    type: 'TRANSPORTATION',
    label: 'Transportasi',
    shortLabel: 'Transportasi',
    tagline: 'Shuttle wisata, rental kendaraan lokal, dan panduan rute.',
    imageUrl:
      'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80',
    gradient: 'from-slate-900 via-cyan-900 to-slate-700',
  },
  {
    type: 'TOUR_GUIDE',
    label: 'Pemandu Wisata',
    shortLabel: 'Pemandu',
    tagline: 'Pemandu lokal tersertifikasi untuk trekking & wisata budaya.',
    imageUrl:
      'https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=1200&q=80',
    gradient: 'from-teal-950 via-emerald-800 to-teal-700',
  },
  {
    type: 'EVENT',
    label: 'Event & Festival',
    shortLabel: 'Event',
    tagline: 'Kalender budaya, festival danau, dan kejuaraan paralayang.',
    imageUrl:
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80',
    gradient: 'from-orange-950 via-rose-900 to-amber-800',
  },
];

export const DOMAIN_META_MAP: Record<TourismItemType, TourismDomainMeta> =
  TOURISM_DOMAINS.reduce(
    (acc, item) => {
      acc[item.type] = item;
      return acc;
    },
    {} as Record<TourismItemType, TourismDomainMeta>,
  );

export function formatIdr(value: number): string {
  if (value === 0) return 'Gratis';
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatPriceRange(
  item: Pick<PublicTourismItem, 'priceMin' | 'priceMax' | 'priceUnit'>,
): string {
  if (item.priceUnit === 'belum dikonfirmasi') return 'Belum dikonfirmasi';
  if (item.priceMin === 0 && item.priceMax === 0) return 'Gratis';
  if (item.priceMin === 0) return `Gratis – ${formatIdr(item.priceMax)} / ${item.priceUnit}`;
  if (item.priceMin === item.priceMax) return `${formatIdr(item.priceMin)} / ${item.priceUnit}`;
  return `${formatIdr(item.priceMin)} – ${formatIdr(item.priceMax)} / ${item.priceUnit}`;
}

export function formatEventDate(isoDate: string): string {
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(isoDate));
}

export interface TourismFilterParams {
  q?: string;
  type?: TourismItemType | 'ALL';
  districtSlug?: string;
  maxPrice?: string;
  facilities?: string[];
  featured?: boolean;
  sort?: 'popular' | 'rating' | 'price_asc';
  page?: number;
  limit?: number;
}

export async function fetchMasterData(): Promise<MasterDataPayload> {
  const res = await apiFetch<MasterDataPayload>('/master', { cache: 'no-store' });
  return res.data;
}

export async function fetchTourismList(
  params: TourismFilterParams = {},
): Promise<{ items: PublicTourismItem[]; total: number }> {
  const qs = new URLSearchParams();
  if (params.q?.trim()) qs.set('q', params.q.trim());
  if (params.type && params.type !== 'ALL') qs.set('type', params.type);
  if (params.districtSlug && params.districtSlug !== 'ALL' && params.districtSlug !== 'all') {
    qs.set('districtSlug', params.districtSlug);
  }
  if (params.maxPrice && params.maxPrice !== 'ALL') qs.set('maxPrice', params.maxPrice);
  if (params.facilities && params.facilities.length > 0) {
    qs.set('facilities', params.facilities.join(','));
  }
  if (params.featured) qs.set('featured', 'true');
  if (params.sort) qs.set('sort', params.sort);
  if (params.page) qs.set('page', String(params.page));
  if (params.limit) qs.set('limit', String(params.limit));

  const query = qs.toString();
  const res = await apiFetch<PublicTourismItem[]>(
    query ? `/tourism?${query}` : '/tourism',
    { cache: 'no-store' },
  );
  return {
    items: res.data,
    total: res.meta?.pagination?.total ?? res.data.length,
  };
}

export async function fetchTourismDetail(slug: string): Promise<PublicTourismDetailPayload> {
  const res = await apiFetch<PublicTourismDetailPayload>(
    `/tourism/${encodeURIComponent(slug)}`,
    { cache: 'no-store' },
  );
  return res.data;
}

export async function requestRecommendations(
  payload: AiRecommendationRequest,
): Promise<PublicAiRecommendationResult> {
  const res = await apiFetch<PublicAiRecommendationResult>('/recommendations', {
    method: 'POST',
    body: JSON.stringify(payload),
    cache: 'no-store',
  });
  return res.data;
}
