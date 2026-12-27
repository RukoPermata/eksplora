import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './database/prisma.module';
import { HealthModule } from './modules/health/health.module';
import { MasterModule } from './modules/master/master.module';
import { RecommendationsModule } from './modules/recommendations/recommendations.module';
import { TourismModule } from './modules/tourism/tourism.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env', '../../.env'],
    }),
    PrismaModule,
    HealthModule,
    MasterModule,
    TourismModule,
    RecommendationsModule,
  ],
})
export class AppModule {}
