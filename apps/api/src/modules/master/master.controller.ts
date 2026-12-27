import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import type { ApiResponse, MasterDataPayload } from '@eksplora/types';
import { MasterService } from './master.service';

@ApiTags('Master Data')
@Controller('master')
export class MasterController {
  constructor(private readonly masterService: MasterService) {}

  @Get()
  @ApiOperation({ summary: 'Mengambil data master kecamatan, kategori, fasilitas, dan jumlah per domain' })
  @ApiOkResponse({ description: 'Data master pariwisata' })
  async getMaster(): Promise<ApiResponse<MasterDataPayload>> {
    const data = await this.masterService.getMasterData();
    return {
      success: true,
      data,
      meta: { timestamp: new Date().toISOString() },
    };
  }
}
