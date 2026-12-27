import { Body, Controller, Post } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import type { ApiResponse, PublicAiRecommendationResult } from '@eksplora/types';
import { RecommendationRequestDto } from './dto/recommendation-request.dto';
import { RecommendationsService } from './recommendations.service';

@ApiTags('AI Recommendations')
@Controller('recommendations')
export class RecommendationsController {
  constructor(private readonly recommendationsService: RecommendationsService) {}

  @Post()
  @ApiOperation({ summary: 'Menghasilkan rekomendasi wisata Database-First Hybrid (FR-03)' })
  @ApiOkResponse({ description: 'Hasil rekomendasi wisata terstruktur' })
  async recommend(
    @Body() dto: RecommendationRequestDto,
  ): Promise<ApiResponse<PublicAiRecommendationResult>> {
    const data = await this.recommendationsService.recommend(dto);
    return {
      success: true,
      data,
      meta: { timestamp: new Date().toISOString() },
    };
  }
}
