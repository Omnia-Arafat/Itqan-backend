import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
    private prisma: PrismaService
  ) {}

  async validateUser(email: string, pass: string): Promise<any> {
    const user = await this.usersService.findOne(email);
    if (user && await bcrypt.compare(pass, user.password)) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }

  async login(user: any) {
    const payload = { email: user.email, sub: user.id, role: user.role };
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    };
  }

  async register(userData: any) {
    const { academyId, invitationCode, ...userCreateData } = userData;

    // Check if user already exists
    const existingUser = await this.usersService.findOne(userData.email);
    if (existingUser) {
      throw new BadRequestException('User with this email already exists');
    }

    // Handle invitation code if provided
    let invitation: any = null;
    if (invitationCode) {
      invitation = await this.prisma.academyInvitation.findUnique({
        where: { invitationCode },
        include: { academy: true }
      });

      if (!invitation) {
        throw new BadRequestException('Invalid invitation code');
      }

      if (invitation.status !== 'PENDING') {
        throw new BadRequestException('Invitation has already been used or expired');
      }

      if (invitation.expiresAt < new Date()) {
        throw new BadRequestException('Invitation has expired');
      }

      if (invitation.email !== userData.email) {
        throw new BadRequestException('Invitation email does not match registration email');
      }

      // Override academy and role from invitation
      userCreateData.role = invitation.role;
    }

    // Create the user
    const newUser = await this.usersService.create({
      ...userCreateData,
      academyId: invitation?.academyId || academyId || null
    });

    // Handle academy association
    const targetAcademyId = invitation?.academyId || academyId;
    if (targetAcademyId) {
      // Verify academy exists and is active
      const academy = await this.prisma.academy.findUnique({
        where: { id: targetAcademyId },
        include: { settings: true }
      });

      if (!academy) {
        throw new BadRequestException('Academy not found');
      }

      if (academy.status !== 'ACTIVE') {
        throw new BadRequestException('Academy is not active');
      }

      // Check enrollment policy
      const settings = academy.settings;
      let roleStatus = 'ACTIVE';

      if (!invitation && settings?.enrollmentPolicy === 'INVITATION_ONLY') {
        throw new BadRequestException('This academy requires an invitation to join');
      }

      if (!invitation && settings?.enrollmentPolicy === 'APPROVAL_REQUIRED') {
        roleStatus = 'PENDING';
      }

      // Check capacity limits
      if (userCreateData.role === 'STUDENT' && settings?.maxStudents) {
        const studentCount = await this.prisma.userAcademyRole.count({
          where: {
            academyId: targetAcademyId,
            role: 'STUDENT',
            status: 'ACTIVE'
          }
        });

        if (studentCount >= settings.maxStudents) {
          throw new BadRequestException('Academy has reached maximum student capacity');
        }
      }

      if (userCreateData.role === 'TEACHER' && settings?.maxTeachers) {
        const teacherCount = await this.prisma.userAcademyRole.count({
          where: {
            academyId: targetAcademyId,
            role: 'TEACHER',
            status: 'ACTIVE'
          }
        });

        if (teacherCount >= settings.maxTeachers) {
          throw new BadRequestException('Academy has reached maximum teacher capacity');
        }
      }

      // Create user academy role
      await this.prisma.userAcademyRole.create({
        data: {
          userId: newUser.id,
          academyId: targetAcademyId,
          role: userCreateData.role,
          status: roleStatus,
          invitedBy: invitation?.invitedBy,
          invitationCode: invitation?.invitationCode
        }
      });

      // Mark invitation as accepted if used
      if (invitation) {
        await this.prisma.academyInvitation.update({
          where: { id: invitation.id },
          data: {
            status: 'ACCEPTED',
            acceptedAt: new Date()
          }
        });
      }
    }

    return this.login(newUser);
  }
}
