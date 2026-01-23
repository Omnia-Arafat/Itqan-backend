import { Module } from '@nestjs/common';
import { AcademyInvitationsService } from './academy-invitations.service';
import { AcademyInvitationsController } from './academy-invitations.controller';
import { PrismaService } from '../prisma.service';

@Module({
  controllers: [AcademyInvitationsController],
  providers: [AcademyInvitationsService, PrismaService],
  exports: [AcademyInvitationsService],
})
export class AcademyInvitationsModule {}