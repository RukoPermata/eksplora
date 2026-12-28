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
 * Kontrak Publik Master Data & Direktori Pariwisata (FR-01, FR-02).
 */
export interface PublicDistrict {
  id: string;
  slug: string;
  name: string;
  description: string | null;
}

export interface PublicCategory {
  id: string;
  slug: string;
  name: string;
  itemType: TourismItemType;
  icon: string | null;
}

export interface PublicFacility {
  id: string;
  slug: string;
  name: string;
  icon: string | null;
  group: string | null;
}

export interface MasterDataPayload {
  districts: PublicDistrict[];
  categories: PublicCategory[];
  facilities: PublicFacility[];
  domainCounts: Record<TourismItemType, number>;
}

export interface PublicTourismItem {
  id: string;
  slug: string;
  itemType: TourismItemType;
  title: string;
  categorySlug: string;
  categoryName: string;
  districtSlug: string;
  districtName: string;
  summary: string;
  description: string;
  address: string;
  latitude: number | null;
  longitude: number | null;
  operatingHours: string | null;
  contactPhone: string | null;
  priceMin: number;
  priceMax: number;
  priceUnit: string;
  rating: number;
  viewCount: number;
  facilities: string[];
  facilitySlugs: string[];
  tags: string[];
  imageUrl: string | null;
  gallery: string[];
  isFeatured: boolean;
  status: TourismItemStatus;
  updatedAt: string;
  eventDetail?: {
    startDate: string;
    endDate: string | null;
    organizer: string | null;
    ticketInfo: string | null;
  } | null;
  tourGuideDetail?: {
    languages: string[];
    certificationNo: string | null;
    experienceYears: number;
    serviceArea: string | null;
  } | null;
  transportationDetail?: {
    vehicleType: string;
    routeInfo: string | null;
    capacity: string | null;
    scheduleInfo: string | null;
  } | null;
  accommodationDetail?: {
    starRating: number | null;
    checkInTime: string | null;
    checkOutTime: string | null;
    roomTypes: Array<{ name: string; capacity: number; price: number }> | null;
  } | null;
}

export interface PublicTourismDetailPayload {
  item: PublicTourismItem;
  related: PublicTourismItem[];
}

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
 * Kontrak Mesin Rekomendasi AI (FR-03).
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

export interface PublicRecommendationEntry {
  item: PublicTourismItem;
  matchScore: number;
  reason: string;
  matchedCriteria: string[];
}

export interface PublicAiRecommendationResult {
  summary: string;
  items: PublicRecommendationEntry[];
  providerUsed: AiProvider;
  fallbackUsed: boolean;
  latencyMs: number;
}

/**
 * Kontrak Auth, RBAC, Admin CMS & Analytics (FR-04, FR-05, FR-06, NFR-06).
 */
export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  roleName: string;
  permissions: string[];
  lastLoginAt: string | null;
}

export interface AuthLoginPayload {
  accessToken: string;
  user: AuthUser;
  inactivityTimeoutMinutes: number;
}

export interface AdminTourismUpsertInput {
  title: string;
  itemType: TourismItemType;
  categorySlug: string;
  districtSlug: string;
  summary: string;
  description?: string;
  address?: string;
  priceMin: number;
  priceMax: number;
  priceUnit: string;
  operatingHours?: string | null;
  contactPhone?: string | null;
  contactWebsite?: string | null;
  imageUrl?: string | null;
  isFeatured?: boolean;
  status: TourismItemStatus;
  tags?: string[];
  facilitySlugs?: string[];
}

export interface AdminUserSummary {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  roleName: string;
  isActive: boolean;
  lastLoginAt: string | null;
  createdAt: string;
}

export interface AdminCreateUserInput {
  name: string;
  email: string;
  password: string;
  role: UserRole;
}

export interface AdminAuditLogEntry {
  id: string;
  action: string;
  entityType: string;
  entityId: string | null;
  userName: string;
  userEmail: string | null;
  changesSummary: string;
  createdAt: string;
}

export interface AdminAnalyticsSummary {
  totalContent: number;
  publishedCount: number;
  draftCount: number;
  archivedCount: number;
  totalViews: number;
  activeDistricts: number;
  activeDomains: number;
  totalSearches: number;
  totalAiSessions: number;
  recentActivities: AdminAuditLogEntry[];
}
