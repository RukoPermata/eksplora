import { ConfigService } from '@nestjs/config';
import { Test } from '@nestjs/testing';
import { HealthController } from './health.controller';

describe('HealthController', () => {
  it('returns healthy status payload following standard API envelope', async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [HealthController],
      providers: [
        {
          provide: ConfigService,
          useValue: {
            get: (_key: string, defaultValue: string) => defaultValue,
          },
        },
      ],
    }).compile();

    const controller = moduleRef.get(HealthController);
    const result = controller.getHealth();

    expect(result.success).toBe(true);
    expect(result.data.status).toBe('ok');
    expect(result.data.service).toBe('@eksplora/api');
    expect(result.data.aiProvider).toBe('mock');
    expect(result.meta?.timestamp).toBeDefined();
  });
});
