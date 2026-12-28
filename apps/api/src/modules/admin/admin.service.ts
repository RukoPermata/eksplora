import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { AuditAction, TourismItemStatus, UserRoleCode } from '@prisma/client';
import type {
  AdminAnalyticsSummary,
  AdminAuditLogEntry,
  AdminUserSummary,
  AuthUser,
  PublicTourismItem,
} from '@eksplora/types';
import { PrismaService } from '../../database/prisma.service';
import { hashPassword } from '../auth/auth.utils';
import {
  TOURISM_PUBLIC_INCLUDE,
  mapTourismItemToPublic,
} from '../tourism/tourism.mapper';
import type {
  CreateAdminUserDto,
  UpdateAdminUserDto,
  UpsertTourismDto,
} from './dto/admin.dto';

function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72);
}

@Injectable()
export class AdminService {
  constructor(private readonly prisma: PrismaService) {}

  async listTourism(): Promise<PublicTourismItem[]> {
    const records = await this.prisma.tourismItem.findMany({
      where: { deletedAt: null },
      include: TOURISM_PUBLIC_INCLUDE,
      orderBy: [{ updatedAt: 'desc' }, { title: 'asc' }],
      take: 200,
    });
    return records.map(mapTourismItemToPublic);
  }

  async createTourism(dto: UpsertTourismDto, actor: AuthUser): Promise<PublicTourismItem> {
    const { category, district } = await this.resolveCategoryAndDistrict(
      dto.categorySlug,
      dto.districtSlug,
    );

    const baseSlug = slugify(dto.title) || `item-${Date.now()}`;
    const existingSlug = await this.prisma.tourismItem.findUnique({ where: { slug: baseSlug } });
    const slug = existingSlug ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

    const record = await this.prisma.tourismItem.create({
      data: {
        itemType: dto.itemType,
        title: dto.title.trim(),
        slug,
        summary: dto.summary.trim(),
        description: dto.description?.trim() || dto.summary.trim(),
        categoryId: category.id,
        districtId: district.id,
        address: dto.address?.trim() || `${district.name}, Kabupaten Agam, Sumatera Barat`,
        priceMin: dto.priceMin,
        priceMax: Math.max(dto.priceMin, dto.priceMax),
        priceUnit: dto.priceUnit.trim() || 'orang',
        operatingHours: dto.operatingHours?.trim() || null,
        contactPhone: dto.contactPhone?.trim() || null,
        contactWebsite: dto.contactWebsite?.trim() || null,
        tags: dto.tags ?? [],
        isFeatured: Boolean(dto.isFeatured),
        status: dto.status,
        publishedAt: dto.status === TourismItemStatus.PUBLISHED ? new Date() : null,
        createdById: actor.id,
        updatedById: actor.id,
      },
      include: TOURISM_PUBLIC_INCLUDE,
    });

    if (dto.imageUrl?.trim()) {
      await this.prisma.tourismMedia.create({
        data: {
          tourismItemId: record.id,
          url: dto.imageUrl.trim(),
          altText: record.title,
          isCover: true,
          sortOrder: 0,
        },
      });
    }

    if (dto.facilitySlugs && dto.facilitySlugs.length > 0) {
      await this.syncFacilities(record.id, dto.facilitySlugs);
    }

    await this.recordAudit(actor.id, AuditAction.CREATE, 'tourism_item', record.id, {
      title: record.title,
      itemType: record.itemType,
      status: record.status,
    });

    const refreshed = await this.prisma.tourismItem.findUniqueOrThrow({
      where: { id: record.id },
      include: TOURISM_PUBLIC_INCLUDE,
    });
    return mapTourismItemToPublic(refreshed);
  }

  async updateTourism(
    id: string,
    dto: UpsertTourismDto,
    actor: AuthUser,
  ): Promise<PublicTourismItem> {
    const existing = await this.prisma.tourismItem.findFirst({
      where: { id, deletedAt: null },
    });
    if (!existing) {
      throw new NotFoundException('Konten pariwisata tidak ditemukan.');
    }

    const { category, district } = await this.resolveCategoryAndDistrict(
      dto.categorySlug,
      dto.districtSlug,
    );

    const updated = await this.prisma.tourismItem.update({
      where: { id },
      data: {
        itemType: dto.itemType,
        title: dto.title.trim(),
        summary: dto.summary.trim(),
        description: dto.description?.trim() || dto.summary.trim(),
        categoryId: category.id,
        districtId: district.id,
        address: dto.address?.trim() || existing.address,
        priceMin: dto.priceMin,
        priceMax: Math.max(dto.priceMin, dto.priceMax),
        priceUnit: dto.priceUnit.trim() || 'orang',
        operatingHours:
          dto.operatingHours !== undefined ? dto.operatingHours?.trim() || null : existing.operatingHours,
        contactPhone:
          dto.contactPhone !== undefined ? dto.contactPhone?.trim() || null : existing.contactPhone,
        contactWebsite:
          dto.contactWebsite !== undefined ? dto.contactWebsite?.trim() || null : existing.contactWebsite,
        tags: dto.tags ?? existing.tags,
        isFeatured: dto.isFeatured !== undefined ? dto.isFeatured : existing.isFeatured,
        status: dto.status,
        publishedAt:
          dto.status === TourismItemStatus.PUBLISHED && !existing.publishedAt
            ? new Date()
            : existing.publishedAt,
        updatedById: actor.id,
      },
    });

    if (dto.imageUrl !== undefined) {
      const cleanUrl = dto.imageUrl?.trim() || '';
      const cover = await this.prisma.tourismMedia.findFirst({
        where: { tourismItemId: id, isCover: true },
      });
      if (cleanUrl) {
        if (cover) {
          await this.prisma.tourismMedia.update({
            where: { id: cover.id },
            data: { url: cleanUrl, altText: updated.title },
          });
        } else {
          await this.prisma.tourismMedia.create({
            data: {
              tourismItemId: id,
              url: cleanUrl,
              altText: updated.title,
              isCover: true,
              sortOrder: 0,
            },
          });
        }
      }
    }

    if (dto.facilitySlugs !== undefined) {
      await this.syncFacilities(id, dto.facilitySlugs);
    }

    const action =
      existing.status !== dto.status && dto.status === TourismItemStatus.PUBLISHED
        ? AuditAction.PUBLISH
        : existing.status !== dto.status && dto.status === TourismItemStatus.ARCHIVED
          ? AuditAction.ARCHIVE
          : AuditAction.UPDATE;

    await this.recordAudit(actor.id, action, 'tourism_item', id, {
      title: updated.title,
      status: updated.status,
      imageUpdated: dto.imageUrl !== undefined,
    });

    const refreshed = await this.prisma.tourismItem.findUniqueOrThrow({
      where: { id },
      include: TOURISM_PUBLIC_INCLUDE,
    });
    return mapTourismItemToPublic(refreshed);
  }

  async deleteTourism(id: string, actor: AuthUser): Promise<{ deletedId: string }> {
    const existing = await this.prisma.tourismItem.findFirst({
      where: { id, deletedAt: null },
    });
    if (!existing) {
      throw new NotFoundException('Konten pariwisata tidak ditemukan.');
    }

    await this.prisma.tourismItem.update({
      where: { id },
      data: {
        deletedAt: new Date(),
        status: TourismItemStatus.ARCHIVED,
        isFeatured: false,
        updatedById: actor.id,
      },
    });

    await this.recordAudit(actor.id, AuditAction.DELETE, 'tourism_item', id, {
      title: existing.title,
    });

    return { deletedId: id };
  }

  async listUsers(): Promise<AdminUserSummary[]> {
    const users = await this.prisma.user.findMany({
      where: { deletedAt: null },
      include: { role: true },
      orderBy: [{ createdAt: 'asc' }],
    });
    return users.map((u) => ({
      id: u.id,
      name: u.name,
      email: u.email,
      role: u.role.code,
      roleName: u.role.name,
      isActive: u.isActive,
      lastLoginAt: u.lastLoginAt?.toISOString() ?? null,
      createdAt: u.createdAt.toISOString(),
    }));
  }

  async createUser(dto: CreateAdminUserDto, actor: AuthUser): Promise<AdminUserSummary> {
    const email = dto.email.trim().toLowerCase();
    const exists = await this.prisma.user.findUnique({ where: { email } });
    if (exists) {
      throw new ConflictException('Email sudah terdaftar.');
    }

    const role = await this.prisma.role.findUnique({ where: { code: dto.role } });
    if (!role) {
      throw new BadRequestException('Role tidak ditemukan.');
    }

    const created = await this.prisma.user.create({
      data: {
        name: dto.name.trim(),
        email,
        passwordHash: hashPassword(dto.password),
        roleId: role.id,
        isActive: true,
      },
      include: { role: true },
    });

    await this.recordAudit(actor.id, AuditAction.CREATE, 'user', created.id, {
      email: created.email,
      role: role.code,
    });

    return {
      id: created.id,
      name: created.name,
      email: created.email,
      role: created.role.code,
      roleName: created.role.name,
      isActive: created.isActive,
      lastLoginAt: null,
      createdAt: created.createdAt.toISOString(),
    };
  }

  async updateUser(
    id: string,
    dto: UpdateAdminUserDto,
    actor: AuthUser,
  ): Promise<AdminUserSummary> {
    const existing = await this.prisma.user.findFirst({ where: { id, deletedAt: null } });
    if (!existing) {
      throw new NotFoundException('Pengguna tidak ditemukan.');
    }

    let roleId = existing.roleId;
    if (dto.role) {
      const role = await this.prisma.role.findUnique({ where: { code: dto.role as UserRoleCode } });
      if (!role) throw new BadRequestException('Role tidak valid.');
      roleId = role.id;
    }

    const updated = await this.prisma.user.update({
      where: { id },
      data: {
        name: dto.name?.trim() || existing.name,
        roleId,
        isActive: dto.isActive !== undefined ? dto.isActive : existing.isActive,
      },
      include: { role: true },
    });

    await this.recordAudit(actor.id, AuditAction.UPDATE, 'user', id, {
      email: updated.email,
      role: updated.role.code,
      isActive: updated.isActive,
    });

    return {
      id: updated.id,
      name: updated.name,
      email: updated.email,
      role: updated.role.code,
      roleName: updated.role.name,
      isActive: updated.isActive,
      lastLoginAt: updated.lastLoginAt?.toISOString() ?? null,
      createdAt: updated.createdAt.toISOString(),
    };
  }

  async getAnalyticsSummary(): Promise<AdminAnalyticsSummary> {
    const [statusCounts, viewsAgg, activeDistricts, domainGroups, totalSearches, totalAiSessions, recentLogs] =
      await Promise.all([
        this.prisma.tourismItem.groupBy({
          by: ['status'],
          where: { deletedAt: null },
          _count: { _all: true },
        }),
        this.prisma.tourismItem.aggregate({
          where: { deletedAt: null },
          _sum: { viewCount: true },
        }),
        this.prisma.district.count(),
        this.prisma.tourismItem.groupBy({
          by: ['itemType'],
          where: { deletedAt: null },
          _count: { _all: true },
        }),
        this.prisma.searchLog.count(),
        this.prisma.aiRecommendationLog.count(),
        this.prisma.auditLog.findMany({
          orderBy: { createdAt: 'desc' },
          take: 6,
          include: { user: { select: { name: true, email: true } } },
        }),
      ]);

    const publishedCount =
      statusCounts.find((s) => s.status === TourismItemStatus.PUBLISHED)?._count._all ?? 0;
    const draftCount =
      statusCounts.find((s) => s.status === TourismItemStatus.DRAFT)?._count._all ?? 0;
    const archivedCount =
      statusCounts.find((s) => s.status === TourismItemStatus.ARCHIVED)?._count._all ?? 0;

    const recentActivities: AdminAuditLogEntry[] = recentLogs.map((log) => {
      const changes = (log.changesJson ?? {}) as Record<string, unknown>;
      const title = typeof changes.title === 'string' ? changes.title : null;
      const detail = typeof changes.detail === 'string' ? changes.detail : null;
      const email = typeof changes.email === 'string' ? changes.email : null;
      const summary = this.formatAuditSummary(log.action, log.entityType, title ?? email ?? detail);
      return {
        id: log.id,
        action: log.action,
        entityType: log.entityType,
        entityId: log.entityId,
        userName: log.user?.name ?? 'Sistem',
        userEmail: log.user?.email ?? null,
        changesSummary: summary,
        createdAt: log.createdAt.toISOString(),
      };
    });

    return {
      totalContent: publishedCount + draftCount + archivedCount,
      publishedCount,
      draftCount,
      archivedCount,
      totalViews: viewsAgg._sum.viewCount ?? 0,
      activeDistricts,
      activeDomains: domainGroups.length,
      totalSearches,
      totalAiSessions,
      recentActivities,
    };
  }

  private formatAuditSummary(action: AuditAction, entityType: string, target: string | null): string {
    const label = target ? ` ${target}` : ` ${entityType}`;
    switch (action) {
      case AuditAction.CREATE:
        return `menambahkan${label}`;
      case AuditAction.UPDATE:
        return `memperbarui${label}`;
      case AuditAction.PUBLISH:
        return `mempublikasikan${label}`;
      case AuditAction.ARCHIVE:
        return `mengarsipkan${label}`;
      case AuditAction.DELETE:
        return `menghapus${label}`;
      case AuditAction.LOGIN_SUCCESS:
        return 'masuk ke CMS';
      case AuditAction.LOGIN_FAILED:
        return 'gagal masuk ke CMS';
      case AuditAction.LOGOUT:
        return 'keluar dari CMS';
      default:
        return `melakukan aksi pada${label}`;
    }
  }

  private async resolveCategoryAndDistrict(categorySlug: string, districtSlug: string) {
    const [category, district] = await Promise.all([
      this.prisma.category.findUnique({ where: { slug: categorySlug } }),
      this.prisma.district.findUnique({ where: { slug: districtSlug } }),
    ]);
    if (!category) throw new BadRequestException(`Kategori "${categorySlug}" tidak ditemukan.`);
    if (!district) throw new BadRequestException(`Kecamatan "${districtSlug}" tidak ditemukan.`);
    return { category, district };
  }

  private async syncFacilities(tourismItemId: string, facilitySlugs: string[]) {
    await this.prisma.tourismItemFacility.deleteMany({ where: { tourismItemId } });
    if (facilitySlugs.length === 0) return;
    const facilities = await this.prisma.facility.findMany({
      where: { slug: { in: facilitySlugs } },
      select: { id: true },
    });
    if (facilities.length > 0) {
      await this.prisma.tourismItemFacility.createMany({
        data: facilities.map((f) => ({ tourismItemId, facilityId: f.id })),
        skipDuplicates: true,
      });
    }
  }

  private async recordAudit(
    userId: string,
    action: AuditAction,
    entityType: string,
    entityId: string,
    changesJson: Record<string, unknown>,
  ) {
    try {
      await this.prisma.auditLog.create({
        data: { userId, action, entityType, entityId, changesJson: changesJson as object },
      });
    } catch {
      // Non-blocking audit log
    }
  }
}
