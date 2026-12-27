import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type {
  AiProvider,
  PublicAiRecommendationResult,
  PublicRecommendationEntry,
  PublicTourismItem,
} from '@eksplora/types';
import { TourismItemStatus } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import {
  mapTourismItemToPublic,
  TOURISM_PUBLIC_INCLUDE,
} from '../tourism/tourism.mapper';
import type { RecommendationRequestDto } from './dto/recommendation-request.dto';

function formatIdr(value: number): string {
  if (value === 0) return 'Gratis';
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value);
}

function formatPriceRange(item: PublicTourismItem): string {
  if (item.priceMin === 0 && item.priceMax === 0) return 'Gratis';
  if (item.priceMin === 0) return `Gratis – ${formatIdr(item.priceMax)} / ${item.priceUnit}`;
  if (item.priceMin === item.priceMax) return `${formatIdr(item.priceMin)} / ${item.priceUnit}`;
  return `${formatIdr(item.priceMin)} – ${formatIdr(item.priceMax)} / ${item.priceUnit}`;
}

@Injectable()
export class RecommendationsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly configService: ConfigService,
  ) {}

  async recommend(dto: RecommendationRequestDto): Promise<PublicAiRecommendationResult> {
    const startTime = Date.now();
    const interests = (dto.interests ?? []).map((i) => i.trim().toLowerCase()).filter(Boolean);
    const preferredTypes = dto.preferredTypes ?? [];
    const districtSlug = dto.districtSlug && dto.districtSlug !== 'all' ? dto.districtSlug : null;
    const budgetMax = dto.budgetMax ?? 150000;
    const requiredFacilities = (dto.requiredFacilities ?? [])
      .map((f) => f.trim().toLowerCase())
      .filter(Boolean);
    const travelGroup = dto.travelGroup ?? 'FAMILY';

    // Tahap 1: Database-First Candidate Retrieval dari PostgreSQL
    const rows = await this.prisma.tourismItem.findMany({
      where: {
        status: TourismItemStatus.PUBLISHED,
        deletedAt: null,
      },
      include: TOURISM_PUBLIC_INCLUDE,
      orderBy: [{ isFeatured: 'desc' }, { viewCount: 'desc' }],
    });

    const groupTagMap: Record<'SOLO' | 'COUPLE' | 'FAMILY' | 'GROUP', string> = {
      SOLO: 'solo',
      COUPLE: 'pasangan',
      FAMILY: 'keluarga',
      GROUP: 'grup',
    };

    // Tahap 2: Deterministic Scoring & Ranking
    const scored: PublicRecommendationEntry[] = rows
      .map((row) => {
        const item = mapTourismItemToPublic(row);
        let score = 55;
        const matchedCriteria: string[] = [];

        if (preferredTypes.length > 0 && preferredTypes.includes(item.itemType)) {
          score += 18;
          matchedCriteria.push(`Domain sesuai (${item.categoryName})`);
        }
        if (districtSlug && item.districtSlug === districtSlug) {
          score += 14;
          matchedCriteria.push(item.districtName);
        }
        if (item.priceMin <= budgetMax) {
          score += 12;
          matchedCriteria.push('Sesuai anggaran');
        } else {
          score -= 18;
        }

        const matchedInterests = interests.filter((interest) =>
          item.tags.some((tag) => tag.toLowerCase().includes(interest)),
        );
        if (matchedInterests.length > 0) {
          score += Math.min(20, matchedInterests.length * 10);
          matchedCriteria.push(`Minat: ${matchedInterests.join(', ')}`);
        }

        const matchedFacilities = requiredFacilities.filter(
          (req) =>
            item.facilitySlugs.includes(req) ||
            item.facilities.some((name) => name.toLowerCase() === req),
        );
        if (matchedFacilities.length > 0) {
          score += Math.min(12, matchedFacilities.length * 4);
          matchedCriteria.push(`${matchedFacilities.length} fasilitas cocok`);
        }

        if (item.tags.includes(groupTagMap[travelGroup])) {
          score += 8;
          matchedCriteria.push(`Cocok untuk ${travelGroup.toLowerCase()}`);
        }

        const matchScore = Math.max(45, Math.min(99, score));
        const reasonSummary =
          matchedCriteria.length > 0
            ? matchedCriteria.slice(0, 3).join(', ')
            : 'popularitas & kelengkapan informasi resmi';

        const reason = `${item.title} direkomendasikan karena selaras dengan ${reasonSummary}. Kisaran biaya ${formatPriceRange(item)} di ${item.districtName} dengan rating ${item.rating.toFixed(1)}/5.`;

        return { item, matchScore, reason, matchedCriteria };
      })
      .sort((a, b) => b.matchScore - a.matchScore)
      .slice(0, 5);

    const interestText = interests.length > 0 ? interests.join(', ') : 'eksplorasi umum';
    const summary = `Berdasarkan penyaringan langsung dari database pariwisata untuk minat ${interestText} dengan batas anggaran hingga ${formatIdr(budgetMax)}, sistem menyusun ${scored.length} rekomendasi terverifikasi terbaik.`;

    const configured = this.configService.get<string>('AI_PROVIDER', 'mock');
    const providerUsed: AiProvider =
      configured === 'gemini' || configured === 'groq' || configured === 'openai'
        ? configured
        : 'mock';
    const fallbackUsed = providerUsed !== 'mock';
    const latencyMs = Date.now() - startTime;

    // Tahap 3: Catat log rekomendasi AI secara non-blocking
    void this.prisma.aiRecommendationLog
      .create({
        data: {
          inputPreferences: {
            interests,
            preferredTypes,
            districtSlug,
            budgetMax,
            requiredFacilities,
            travelGroup,
            notes: dto.notes ?? null,
          },
          candidateItemIds: rows.slice(0, 10).map((r) => r.id),
          recommendedItems: scored.map((s) => ({
            id: s.item.id,
            slug: s.item.slug,
            matchScore: s.matchScore,
            reason: s.reason,
          })),
          providerUsed: fallbackUsed ? 'mock' : providerUsed,
          modelName: 'db-first-deterministic-v1',
          latencyMs,
          fallbackUsed,
        },
      })
      .catch(() => undefined);

    return {
      summary,
      items: scored,
      providerUsed: fallbackUsed ? 'mock' : providerUsed,
      fallbackUsed,
      latencyMs,
    };
  }
}
