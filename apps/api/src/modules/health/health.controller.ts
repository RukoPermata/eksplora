import { Controller, Get } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import {
  AI_PROVIDERS,
  type AiProvider,
  type ApiResponse,
  type HealthStatusData,
} from '@eksplora/types';

@ApiTags('Health')
@Controller('health')
export class HealthController {
  constructor(private readonly configService: ConfigService) {}

  @Get()
  @ApiOperation({ summary: 'Memeriksa status layanan backend Eksplora API' })
  @ApiOkResponse({ description: 'Backend berjalan normal' })
  getHealth(): ApiResponse<HealthStatusData> {
    const configuredProvider = this.configService.get<string>('AI_PROVIDER', 'mock');
    const aiProvider: AiProvider = AI_PROVIDERS.includes(configuredProvider as AiProvider)
      ? (configuredProvider as AiProvider)
      : 'mock';

    return {
      success: true,
      data: {
        status: 'ok',
        service: '@eksplora/api',
        version: '0.1.0',
        aiProvider,
        uptimeSeconds: Math.floor(process.uptime()),
      },
      meta: {
        timestamp: new Date().toISOString(),
      },
    };
  }
}
