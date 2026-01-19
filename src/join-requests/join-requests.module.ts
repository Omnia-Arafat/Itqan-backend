import { Module } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { JoinRequestsService } from './join-requests.service';
import { JoinRequestsController } from './join-requests.controller';

@Module({
  controllers: [JoinRequestsController],
  providers: [JoinRequestsService, PrismaService],
})
export class JoinRequestsModule {}
