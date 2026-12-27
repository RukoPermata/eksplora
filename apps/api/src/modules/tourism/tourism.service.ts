import { Injectable, NotFoundException } from '@nestjs/common';
import type { PublicTourismDetailPayload, PublicTourismItem } from '@eksplora/types';
import { Prisma, TourismItemStatus } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import type { QueryTourismDto } from './dto/query-tourism.dto';
import { mapTourismItemToPublic, TOURISM_PUBLIC_INCLUDE } from './tourism.mapper';

@Injectable()
export class TourismService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: QueryTourismDto): Promise<{
    items: PublicTourismItem[];
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  }> {
    const page = query.page ?? 1;
    const limit = query.limit ?? 24;
    const skip = (page - 1) * limit;

    const facilitySlugs = query.facilities
      ? query.facilities
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)
      : [];

    const andConditions: Prisma.TourismItemWhereInput[] = [
      { status: TourismItemStatus.PUBLISHED },
      { deletedAt: null },
    ];

    if (query.type) {
      andConditions.push({ itemType: query.type });
    }
    if (query.categorySlug) {
      andConditions.push({ category: { slug: query.categorySlug } });
    }
    if (query.districtSlug) {
      andConditions.push({ district: { slug: query.districtSlug } });
    }
    if (query.featured) {
      andConditions.push({ isFeatured: true });
    }
    if (query.minPrice !== undefined) {
      andConditions.push({ priceMax: { gte: query.minPrice } });
    }
    if (query.maxPrice !== undefined) {
      andConditions.push({ priceMin: { lte: query.maxPrice } });
    }
    if (facilitySlugs.length > 0) {
      for (const slug of facilitySlugs) {
        andConditions.push({
          facilities: {
            some: {
              facility: { slug },
            },
          },
        });
      }
    }
    if (query.q && query.q.trim().length > 0) {
      const keyword = query.q.trim();
      andConditions.push({
        OR: [
          { title: { contains: keyword, mode: 'insensitive' } },
          { summary: { contains: keyword, mode: 'insensitive' } },
          { description: { contains: keyword, mode: 'insensitive' } },
          { address: { contains: keyword, mode: 'insensitive' } },
          { category: { name: { contains: keyword, mode: 'insensitive' } } },
          { district: { name: { contains: keyword, mode: 'insensitive' } } },
          { tags: { has: keyword.toLowerCase() } },
        ],
      });
    }

    const where: Prisma.TourismItemWhereInput = { AND: andConditions };

    let orderBy: Prisma.TourismItemOrderByWithRelationInput[] = [
      { isFeatured: 'desc' },
      { viewCount: 'desc' },
    ];
    if (query.sort === 'rating') {
      orderBy = [{ ratingAvg: 'desc' }, { viewCount: 'desc' }];
    } else if (query.sort === 'price_asc') {
      orderBy = [{ priceMin: 'asc' }, { viewCount: 'desc' }];
    }

    const [rows, total] = await Promise.all([
      this.prisma.tourismItem.findMany({
        where,
        include: TOURISM_PUBLIC_INCLUDE,
        orderBy,
        skip,
        take: limit,
      }),
      this.prisma.tourismItem.count({ where }),
    ]);

    // Catat search log secara non-blocking untuk Analytics Dashboard (FR-05)
    if (query.q && query.q.trim().length > 0) {
      void this.prisma.searchLog
        .create({
          data: {
            queryText: query.q.trim(),
            filtersJson: {
              type: query.type ?? null,
              districtSlug: query.districtSlug ?? null,
              maxPrice: query.maxPrice ?? null,
              facilities: facilitySlugs,
            },
            resultCount: total,
          },
        })
        .catch(() => undefined);
    }

    return {
      items: rows.map(mapTourismItemToPublic),
      page,
      limit,
      total,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    };
  }

  async findBySlug(slug: string): Promise<PublicTourismDetailPayload> {
    const record = await this.prisma.tourismItem.findFirst({
      where: {
        slug,
        status: TourismItemStatus.PUBLISHED,
        deletedAt: null,
      },
      include: TOURISM_PUBLIC_INCLUDE,
    });

    if (!record) {
      throw new NotFoundException(`Data pariwisata dengan slug "${slug}" tidak ditemukan.`);
    }

    const relatedRows = await this.prisma.tourismItem.findMany({
      where: {
        id: { not: record.id },
        status: TourismItemStatus.PUBLISHED,
        deletedAt: null,
        OR: [{ districtId: record.districtId }, { itemType: record.itemType }],
      },
      include: TOURISM_PUBLIC_INCLUDE,
      orderBy: [{ viewCount: 'desc' }],
      take: 3,
    });

    return {
      item: mapTourismItemToPublic(record),
      related: relatedRows.map(mapTourismItemToPublic),
    };
  }
}
