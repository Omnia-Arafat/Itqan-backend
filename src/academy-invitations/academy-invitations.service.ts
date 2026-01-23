import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateAcademyInvitationDto } from './dto/create-academy-invitation.dto';
import { AcademyInvitation } from '@prisma/client';
import { randomBytes } from 'crypto';

@Injectable()
export class AcademyInvitationsService {
  constructor(private prisma: PrismaService) {}

  async create(createDto: CreateAcademyInvitationDto, inviterId: string): Promise<AcademyInvitation[]> {
    // Verify inviter has permission to invite users to this academy
    const inviterRole = await this.prisma.userAcademyRole.findFirst({
      where: {
        userId: inviterId,
        academyId: createDto.academyId,
        role: { in: ['ADMIN', 'TEACHER'] },
        status: 'ACTIVE'
      }
    });

    if (!inviterRole) {
      throw new BadRequestException('You do not have permission to invite users to this academy');
    }

    // Check if academy exists
    const academy = await this.prisma.academy.findUnique({
      where: { id: createDto.academyId }
    });

    if (!academy) {
      throw new NotFoundException('Academy not found');
    }

    const invitations: AcademyInvitation[] = [];
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7); // Expire in 7 days

    for (const email of createDto.emails) {
      // Check if user already exists and has role in academy
      const existingUser = await this.prisma.user.findUnique({
        where: { email },
        include: {
          academyRoles: {
            where: { academyId: createDto.academyId }
          }
        }
      });

      if (existingUser && existingUser.academyRoles.length > 0) {
        continue; // Skip if user already has role in academy
      }

      // Check if invitation already exists and is pending
      const existingInvitation = await this.prisma.academyInvitation.findFirst({
        where: {
          email,
          academyId: createDto.academyId,
          role: createDto.role,
          status: 'PENDING'
        }
      });

      if (existingInvitation) {
        continue; // Skip if invitation already exists
      }

      const invitationCode = this.generateInvitationCode();

      const invitation = await this.prisma.academyInvitation.create({
        data: {
          academyId: createDto.academyId,
          invitedBy: inviterId,
          email,
          role: createDto.role,
          invitationCode,
          expiresAt,
          status: 'PENDING'
        },
        include: {
          academy: true,
          inviter: {
            select: { id: true, name: true, email: true }
          }
        }
      });

      invitations.push(invitation);

      // TODO: Send invitation email
      // await this.emailService.sendInvitation(invitation);
    }

    return invitations;
  }

  async findByAcademy(academyId: string, status?: string): Promise<AcademyInvitation[]> {
    const where: any = { academyId };
    if (status) {
      where.status = status;
    }

    return this.prisma.academyInvitation.findMany({
      where,
      include: {
        academy: true,
        inviter: {
          select: { id: true, name: true, email: true }
        }
      },
      orderBy: { createdAt: 'desc' }
    });
  }

  async findByCode(invitationCode: string): Promise<AcademyInvitation> {
    const invitation = await this.prisma.academyInvitation.findUnique({
      where: { invitationCode },
      include: {
        academy: true,
        inviter: {
          select: { id: true, name: true, email: true }
        }
      }
    });

    if (!invitation) {
      throw new NotFoundException('Invitation not found');
    }

    if (invitation.status !== 'PENDING') {
      throw new BadRequestException('Invitation is no longer valid');
    }

    if (invitation.expiresAt < new Date()) {
      throw new BadRequestException('Invitation has expired');
    }

    return invitation;
  }

  async accept(invitationCode: string, userId: string): Promise<AcademyInvitation> {
    const invitation = await this.findByCode(invitationCode);

    // Verify the user email matches the invitation
    const user = await this.prisma.user.findUnique({
      where: { id: userId }
    });

    if (!user || user.email !== invitation.email) {
      throw new BadRequestException('User email does not match invitation');
    }

    // Check if user already has role in academy
    const existingRole = await this.prisma.userAcademyRole.findFirst({
      where: {
        userId,
        academyId: invitation.academyId,
        role: invitation.role
      }
    });

    if (existingRole) {
      throw new BadRequestException('User already has this role in the academy');
    }

    // Create user academy role
    await this.prisma.userAcademyRole.create({
      data: {
        userId,
        academyId: invitation.academyId,
        role: invitation.role,
        status: 'ACTIVE',
        invitedBy: invitation.invitedBy,
        invitationCode
      }
    });

    // Update invitation status
    return this.prisma.academyInvitation.update({
      where: { id: invitation.id },
      data: {
        status: 'ACCEPTED',
        acceptedAt: new Date()
      },
      include: {
        academy: true,
        inviter: {
          select: { id: true, name: true, email: true }
        }
      }
    });
  }

  async cancel(id: string, userId: string): Promise<AcademyInvitation> {
    const invitation = await this.prisma.academyInvitation.findUnique({
      where: { id },
      include: { academy: true }
    });

    if (!invitation) {
      throw new NotFoundException('Invitation not found');
    }

    // Verify user has permission to cancel this invitation
    const userRole = await this.prisma.userAcademyRole.findFirst({
      where: {
        userId,
        academyId: invitation.academyId,
        role: { in: ['ADMIN'] },
        status: 'ACTIVE'
      }
    });

    if (!userRole && invitation.invitedBy !== userId) {
      throw new BadRequestException('You do not have permission to cancel this invitation');
    }

    return this.prisma.academyInvitation.update({
      where: { id },
      data: { status: 'EXPIRED' },
      include: {
        academy: true,
        inviter: {
          select: { id: true, name: true, email: true }
        }
      }
    });
  }

  private generateInvitationCode(): string {
    return randomBytes(16).toString('hex');
  }

  async expireOldInvitations(): Promise<number> {
    const result = await this.prisma.academyInvitation.updateMany({
      where: {
        status: 'PENDING',
        expiresAt: { lt: new Date() }
      },
      data: { status: 'EXPIRED' }
    });

    return result.count;
  }
}