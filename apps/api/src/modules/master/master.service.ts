import { Injectable } from '@nestjs/common';
import {
  TOURISM_ITEM_TYPES,
  type MasterDataPayload,
  type TourismItemType,
} from '@eksplora/types';
import { TourismItemStatus } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class MasterService {
  constructor(private readonly prisma: PrismaService) {}

  async getMasterData(): Promise<MasterDataPayload> {
    const [districts, categories, facilities, groupedCounts] = await Promise.all([
      this.prisma.district.findMany({
        orderBy: { name: 'asc' },
        select: { id: true, slug: true, name: true, description: true },
      }),
      this.prisma.category.findMany({
        orderBy: [{ itemType: 'asc' }, { name: 'asc' }],
        select: { id: true, slug: true, name: true, itemType: true, icon: true },
      }),
      this.prisma.facility.findMany({
        orderBy: { name: 'asc' },
        select: { id: true, slug: true, name: true, icon: true, group: true },
      }),
      this.prisma.tourismItem.groupBy({
        by: ['itemType'],
        where: { status: TourismItemStatus.PUBLISHED, deletedAt: null },
        _count: { _all: true },
      }),
    ]);

    const domainCounts = TOURISM_ITEM_TYPES.reduce(
      (acc, type) => {
        acc[type] = 0;
        return acc;
      },
      {} as Record<TourismItemType, number>,
    );

    for (const row of groupedCounts) {
      domainCounts[row.itemType] = row._count._all;
    }

    return {
      districts,
      categories,
      facilities,
      domainCounts,
    };
  }
}
