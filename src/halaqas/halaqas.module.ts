import { Module } from '@nestjs/common';
import { HalaqasService } from './halaqas.service';
import { HalaqasController } from './halaqas.controller';
import { PrismaService } from '../prisma.service';

@Module({
  controllers: [HalaqasController],
  providers: [HalaqasService, PrismaService],
})
export class HalaqasModule {}
