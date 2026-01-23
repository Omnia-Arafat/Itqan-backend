import { Module } from '@nestjs/common';
import { AcademySettingsService } from './academy-settings.service';
import { AcademySettingsController } from './academy-settings.controller';
import { PrismaService } from '../prisma.service';

@Module({
  controllers: [AcademySettingsController],
  providers: [AcademySettingsService, PrismaService],
  exports: [AcademySettingsService],
})
export class AcademySettingsModule {}