import type { PublicTourismItem } from '@eksplora/types';
import type { Prisma } from '@prisma/client';

export const TOURISM_PUBLIC_INCLUDE = {
  category: true,
  district: true,
  media: {
    orderBy: [{ isCover: 'desc' as const }, { sortOrder: 'asc' as const }],
  },
  facilities: {
    include: {
      facility: true,
    },
  },
  eventDetail: true,
  tourGuideDetail: true,
  transportationDetail: true,
  accommodationDetail: true,
} satisfies Prisma.TourismItemInclude;

export type TourismItemWithRelations = Prisma.TourismItemGetPayload<{
  include: typeof TOURISM_PUBLIC_INCLUDE;
}>;

export function mapTourismItemToPublic(record: TourismItemWithRelations): PublicTourismItem {
  const gallery = record.media.map((m) => m.url);
  const coverUrl = record.media.find((m) => m.isCover)?.url ?? gallery[0] ?? null;

  const roomTypesRaw = record.accommodationDetail?.roomTypes;
  const roomTypes = Array.isArray(roomTypesRaw)
    ? (roomTypesRaw as Array<{ name: string; capacity: number; price: number }>)
    : null;

  return {
    id: record.id,
    slug: record.slug,
    itemType: record.itemType,
    title: record.title,
    categorySlug: record.category.slug,
    categoryName: record.category.name,
    districtSlug: record.district.slug,
    districtName: record.district.name,
    summary: record.summary,
    description: record.description,
    address: record.address,
    latitude: record.latitude ? Number(record.latitude) : null,
    longitude: record.longitude ? Number(record.longitude) : null,
    operatingHours: record.operatingHours,
    contactPhone: record.contactPhone,
    priceMin: record.priceMin,
    priceMax: record.priceMax,
    priceUnit: record.priceUnit,
    rating: Number(record.ratingAvg),
    viewCount: record.viewCount,
    facilities: record.facilities.map((rel) => rel.facility.name),
    facilitySlugs: record.facilities.map((rel) => rel.facility.slug),
    tags: record.tags,
    imageUrl: coverUrl,
    gallery,
    isFeatured: record.isFeatured,
    status: record.status,
    updatedAt: record.updatedAt.toISOString().slice(0, 10),
    eventDetail: record.eventDetail
      ? {
          startDate: record.eventDetail.startDate.toISOString(),
          endDate: record.eventDetail.endDate?.toISOString() ?? null,
          organizer: record.eventDetail.organizer,
          ticketInfo: record.eventDetail.ticketInfo,
        }
      : null,
    tourGuideDetail: record.tourGuideDetail
      ? {
          languages: record.tourGuideDetail.languages,
          certificationNo: record.tourGuideDetail.certificationNo,
          experienceYears: record.tourGuideDetail.experienceYears,
          serviceArea: record.tourGuideDetail.serviceArea,
        }
      : null,
    transportationDetail: record.transportationDetail
      ? {
          vehicleType: record.transportationDetail.vehicleType,
          routeInfo: record.transportationDetail.routeInfo,
          capacity: record.transportationDetail.capacity,
          scheduleInfo: record.transportationDetail.scheduleInfo,
        }
      : null,
    accommodationDetail: record.accommodationDetail
      ? {
          starRating: record.accommodationDetail.starRating,
          checkInTime: record.accommodationDetail.checkInTime,
          checkOutTime: record.accommodationDetail.checkOutTime,
          roomTypes,
        }
      : null,
  };
}
