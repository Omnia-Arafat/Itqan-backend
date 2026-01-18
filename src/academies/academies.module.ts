import { Module } from '@nestjs/common';
import { AcademiesService } from './academies.service';
import { AcademiesController } from './academies.controller';
import { PrismaService } from '../prisma.service';

@Module({
  controllers: [AcademiesController],
  providers: [AcademiesService, PrismaService],
})
export class AcademiesModule {}
