import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { UpdateAcademySettingsDto } from './dto/update-academy-settings.dto';
import { AcademySettings } from '@prisma/client';

@Injectable()
export class AcademySettingsService {
  constructor(private prisma: PrismaService) {}

  async findByAcademy(academyId: string): Promise<any> {
    return this.prisma.academySettings.findUnique({
      where: { academyId },
      include: {
        academy: {
          select: { id: true, name: true, status: true }
        }
      }
    });
  }

  async update(academyId: string, updateDto: UpdateAcademySettingsDto, userId: string): Promise<AcademySettings> {
    // Verify user has permission to update academy settings
    const userRole = await this.prisma.userAcademyRole.findFirst({
      where: {
        userId,
        academyId,
        role: 'ADMIN',
        status: 'ACTIVE'
      }
    });

    if (!userRole) {
      throw new BadRequestException('You do not have permission to update academy settings');
    }

    // Check if settings exist, create if not
    let settings = await this.prisma.academySettings.findUnique({
      where: { academyId }
    });

    if (!settings) {
      settings = await this.prisma.academySettings.create({
        data: {
          academyId,
          ...updateDto
        }
      });
    } else {
      settings = await this.prisma.academySettings.update({
        where: { academyId },
        data: updateDto
      });
    }

    const result = await this.prisma.academySettings.findUnique({
      where: { academyId },
      include: {
        academy: {
          select: { id: true, name: true, status: true }
        }
      }
    });

    return result as AcademySettings;
  }

  async getDefaultSettings(): Promise<Partial<AcademySettings>> {
    return {
      enrollmentPolicy: 'OPEN',
      allowPublicHalaqas: true,
      requireApprovalForHalaqas: false,
      customRegistrationFields: null,
      brandingConfig: null
    };
  }

  async validateSettings(settings: UpdateAcademySettingsDto): Promise<boolean> {
    // Validate enrollment policy
    if (settings.enrollmentPolicy && !['OPEN', 'APPROVAL_REQUIRED', 'INVITATION_ONLY'].includes(settings.enrollmentPolicy)) {
      throw new BadRequestException('Invalid enrollment policy');
    }

    // Validate capacity limits
    if (settings.maxStudents && settings.maxStudents < 1) {
      throw new BadRequestException('Maximum students must be at least 1');
    }

    if (settings.maxTeachers && settings.maxTeachers < 1) {
      throw new BadRequestException('Maximum teachers must be at least 1');
    }

    // Validate custom registration fields format
    if (settings.customRegistrationFields) {
      try {
        // Ensure it's valid JSON structure for form fields
        if (typeof settings.customRegistrationFields !== 'object') {
          throw new BadRequestException('Custom registration fields must be a valid object');
        }
      } catch (error) {
        throw new BadRequestException('Invalid custom registration fields format');
      }
    }

    // Validate branding config
    if (settings.brandingConfig) {
      try {
        if (typeof settings.brandingConfig !== 'object') {
          throw new BadRequestException('Branding config must be a valid object');
        }
      } catch (error) {
        throw new BadRequestException('Invalid branding config format');
      }
    }

    return true;
  }

  async resetToDefaults(academyId: string, userId: string): Promise<AcademySettings> {
    // Verify user has permission
    const userRole = await this.prisma.userAcademyRole.findFirst({
      where: {
        userId,
        academyId,
        role: 'ADMIN',
        status: 'ACTIVE'
      }
    });

    if (!userRole) {
      throw new BadRequestException('You do not have permission to reset academy settings');
    }

    const defaultSettings = await this.getDefaultSettings();

    return this.prisma.academySettings.upsert({
      where: { academyId },
      create: {
        academyId,
        ...defaultSettings
      },
      update: defaultSettings,
      include: {
        academy: {
          select: { id: true, name: true, status: true }
        }
      }
    });
  }
}