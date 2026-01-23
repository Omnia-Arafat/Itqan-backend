import { Module } from '@nestjs/common';
import { AcademyApplicationsService } from './academy-applications.service';
import { AcademyApplicationsController } from './academy-applications.controller';
import { PrismaService } from '../prisma.service';

@Module({
  controllers: [AcademyApplicationsController],
  providers: [AcademyApplicationsService, PrismaService],
  exports: [AcademyApplicationsService],
})
export class AcademyApplicationsModule {}