/**
 * 6 Domain Informasi Pariwisata Terpadu sesuai KAK hal. 2 & PMP FR-01 hal. 6.
 */
export const TOURISM_ITEM_TYPES = [
  'DESTINATION',
  'CULINARY',
  'ACCOMMODATION',
  'TRANSPORTATION',
  'TOUR_GUIDE',
  'EVENT',
] as const;

export type TourismItemType = (typeof TOURISM_ITEM_TYPES)[number];

export const TOURISM_ITEM_STATUSES = ['DRAFT', 'PUBLISHED', 'ARCHIVED'] as const;
export type TourismItemStatus = (typeof TOURISM_ITEM_STATUSES)[number];

/**
 * Role dasar untuk RBAC (FR-06).
 */
export const USER_ROLES = ['SUPER_ADMIN', 'CONTENT_EDITOR', 'VIEWER'] as const;
export type UserRole = (typeof USER_ROLES)[number];

/**
 * Provider AI untuk Database-First Hybrid Recommendation (FR-03).
 */
export const AI_PROVIDERS = ['gemini', 'groq', 'openai', 'mock'] as const;
export type AiProvider = (typeof AI_PROVIDERS)[number];

/**
 * Standard JSON RESTful API Envelope (NFR-10 / Interoperabilitas SPBE).
 */
export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ApiResponse<T> {
  success: true;
  data: T;
  meta?: {
    pagination?: PaginationMeta;
    timestamp: string;
  };
}

export interface ApiErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
  meta: {
    timestamp: string;
  };
}

export interface HealthStatusData {
  status: 'ok' | 'degraded';
  service: string;
  version: string;
  aiProvider: AiProvider;
  uptimeSeconds: number;
}

/**
 * Kontrak awal Pencarian & Penyaringan Multi-Filter (FR-02).
 */
export interface TourismSearchQuery {
  q?: string;
  type?: TourismItemType;
  categorySlug?: string;
  districtSlug?: string;
  minPrice?: number;
  maxPrice?: number;
  facilities?: string[];
  page?: number;
  limit?: number;
}

/**
 * Kontrak awal Mesin Rekomendasi AI (FR-03).
 */
export interface AiRecommendationRequest {
  interests: string[];
  preferredTypes?: TourismItemType[];
  districtSlug?: string;
  budgetMax?: number;
  requiredFacilities?: string[];
  travelGroup?: 'SOLO' | 'COUPLE' | 'FAMILY' | 'GROUP';
  notes?: string;
}

export interface AiRecommendedItem {
  itemId: string;
  slug: string;
  title: string;
  itemType: TourismItemType;
  matchScore: number;
  reason: string;
}

export interface AiRecommendationResult {
  summary: string;
  items: AiRecommendedItem[];
  providerUsed: AiProvider;
  fallbackUsed: boolean;
  latencyMs: number;
}
