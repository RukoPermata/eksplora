import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import type {
  ApiResponse,
  PublicTourismDetailPayload,
  PublicTourismItem,
} from '@eksplora/types';
import { QueryTourismDto } from './dto/query-tourism.dto';
import { TourismService } from './tourism.service';

@ApiTags('Tourism Directory')
@Controller('tourism')
export class TourismController {
  constructor(private readonly tourismService: TourismService) {}

  @Get()
  @ApiOperation({ summary: 'Daftar & pencarian multi-filter 6 domain pariwisata (FR-01 & FR-02)' })
  @ApiOkResponse({ description: 'Daftar item pariwisata terpublikasi' })
  async findAll(
    @Query() query: QueryTourismDto,
  ): Promise<ApiResponse<PublicTourismItem[]>> {
    const result = await this.tourismService.findAll(query);

    return {
      success: true,
      data: result.items,
      meta: {
        pagination: {
          page: result.page,
          limit: result.limit,
          total: result.total,
          totalPages: result.totalPages,
        },
        timestamp: new Date().toISOString(),
      },
    };
  }

  @Get(':slug')
  @ApiOperation({ summary: 'Detail lengkap item pariwisata beserta rekomendasi terkait (FR-01)' })
  @ApiOkResponse({ description: 'Detail item pariwisata' })
  async findBySlug(
    @Param('slug') slug: string,
  ): Promise<ApiResponse<PublicTourismDetailPayload>> {
    const payload = await this.tourismService.findBySlug(slug);

    return {
      success: true,
      data: payload,
      meta: {
        timestamp: new Date().toISOString(),
      },
    };
  }
}
