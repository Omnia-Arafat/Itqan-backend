import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { Academy, Prisma } from '@prisma/client';

@Injectable()
export class AcademiesService {
  constructor(private prisma: PrismaService) {}

  async create(data: Prisma.AcademyCreateInput): Promise<Academy> {
    return this.prisma.academy.create({
      data,
      include: {
        settings: true,
        userRoles: {
          include: {
            user: {
              select: { id: true, name: true, email: true }
            }
          }
        }
      }
    });
  }

  async findAll(includePrivate = false): Promise<Academy[]> {
    const where: any = { status: 'ACTIVE' };
    
    if (!includePrivate) {
      where.visibility = 'PUBLIC';
    }

    return this.prisma.academy.findMany({
      where,
      include: {
        settings: true,
        _count: {
          select: {
            users: true,
            halaqas: true,
            userRoles: {
              where: { status: 'ACTIVE' }
            }
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });
  }

  async findPublic(): Promise<Academy[]> {
    try {
      return await this.prisma.academy.findMany({
        where: {
          status: 'ACTIVE',
          visibility: 'PUBLIC'
        },
        include: {
          settings: true,
          _count: {
            select: {
              userRoles: {
                where: { 
                  status: 'ACTIVE',
                  role: { in: ['STUDENT', 'TEACHER'] }
                }
              },
              halaqas: {
                where: { type: 'GENERAL' }
              }
            }
          }
        },
        orderBy: { name: 'asc' }
      });
    } catch (error) {
      console.error('Error fetching public academies:', error);
      // Return empty array instead of throwing error to prevent 500
      return [];
    }
  }

  async findOne(id: string, includeDetails = false): Promise<Academy | null> {
    try {
      const include: any = {
        settings: true,
        _count: {
          select: {
            userRoles: {
              where: { status: 'ACTIVE' }
            },
            halaqas: true
          }
        }
      };

      if (includeDetails) {
        include.userRoles = {
          where: { status: 'ACTIVE' },
          include: {
            user: {
              select: { id: true, name: true, email: true, role: true }
            }
          }
        };
        include.halaqas = {
          include: {
            teacher: {
              select: { id: true, name: true }
            },
            _count: {
              select: { enrollments: true }
            }
          }
        };
      }

      return await this.prisma.academy.findUnique({
        where: { id },
        include
      });
    } catch (error) {
      console.error('Error fetching academy details:', error);
      return null;
    }
  }

  async findByDomain(domain: string): Promise<Academy | null> {
    return this.prisma.academy.findUnique({
      where: { domain },
      include: {
        settings: true
      }
    });
  }

  async update(id: string, data: Prisma.AcademyUpdateInput): Promise<Academy> {
    const academy = await this.findOne(id);
    if (!academy) {
      throw new NotFoundException('Academy not found');
    }

    return this.prisma.academy.update({
      where: { id },
      data,
      include: {
        settings: true,
        _count: {
          select: {
            users: true,
            halaqas: true,
            userRoles: {
              where: { status: 'ACTIVE' }
            }
          }
        }
      }
    });
  }

  async remove(id: string): Promise<Academy> {
    const academy = await this.findOne(id);
    if (!academy) {
      throw new NotFoundException('Academy not found');
    }

    return this.prisma.academy.delete({
      where: { id }
    });
  }

  async getUserAcademies(userId: string): Promise<any[]> {
    const userRoles = await this.prisma.userAcademyRole.findMany({
      where: {
        userId,
        status: 'ACTIVE'
      },
      include: {
        academy: {
          include: {
            settings: true,
            _count: {
              select: {
                userRoles: {
                  where: { status: 'ACTIVE' }
                },
                halaqas: true
              }
            }
          }
        }
      }
    });

    return userRoles.map(role => ({
      ...role.academy,
      userRole: role.role,
      joinedAt: role.joinedAt
    }));
  }

  async joinAcademy(userId: string, academyId: string, role = 'STUDENT'): Promise<any> {
    const academy = await this.findOne(academyId, true);
    if (!academy) {
      throw new NotFoundException('Academy not found');
    }

    if (academy.status !== 'ACTIVE') {
      throw new BadRequestException('Academy is not active');
    }

    // Check academy settings
    const settings = await this.prisma.academySettings.findUnique({
      where: { academyId }
    });
    
    if (settings?.enrollmentPolicy === 'INVITATION_ONLY') {
      throw new BadRequestException('This academy requires an invitation to join');
    }

    // Check if user already has role in academy
    const existingRole = await this.prisma.userAcademyRole.findFirst({
      where: {
        userId,
        academyId,
        status: 'ACTIVE'
      }
    });

    if (existingRole) {
      throw new BadRequestException('User already has a role in this academy');
    }

    // Check capacity limits
    if (role === 'STUDENT' && settings?.maxStudents) {
      const studentCount = await this.prisma.userAcademyRole.count({
        where: {
          academyId,
          role: 'STUDENT',
          status: 'ACTIVE'
        }
      });

      if (studentCount >= settings.maxStudents) {
        throw new BadRequestException('Academy has reached maximum student capacity');
      }
    }

    if (role === 'TEACHER' && settings?.maxTeachers) {
      const teacherCount = await this.prisma.userAcademyRole.count({
        where: {
          academyId,
          role: 'TEACHER',
          status: 'ACTIVE'
        }
      });

      if (teacherCount >= settings.maxTeachers) {
        throw new BadRequestException('Academy has reached maximum teacher capacity');
      }
    }

    // Create user academy role
    const userRole = await this.prisma.userAcademyRole.create({
      data: {
        userId,
        academyId,
        role,
        status: settings?.enrollmentPolicy === 'APPROVAL_REQUIRED' ? 'PENDING' : 'ACTIVE'
      },
      include: {
        academy: {
          include: { settings: true }
        },
        user: {
          select: { id: true, name: true, email: true }
        }
      }
    });

    return userRole;
  }

  async leaveAcademy(userId: string, academyId: string): Promise<any> {
    const userRole = await this.prisma.userAcademyRole.findFirst({
      where: {
        userId,
        academyId,
        status: 'ACTIVE'
      }
    });

    if (!userRole) {
      throw new NotFoundException('User is not a member of this academy');
    }

    return this.prisma.userAcademyRole.update({
      where: { id: userRole.id },
      data: {
        status: 'LEFT',
        leftAt: new Date()
      }
    });
  }

  async getAcademyUsers(academyId: string, role?: string): Promise<any[]> {
    const where: any = {
      academyId,
      status: 'ACTIVE'
    };

    if (role) {
      where.role = role;
    }

    return this.prisma.userAcademyRole.findMany({
      where,
      include: {
        user: {
          select: { id: true, name: true, email: true, createdAt: true }
        }
      },
      orderBy: { joinedAt: 'desc' }
    });
  }

  async updateUserRole(academyId: string, userId: string, newRole: string, updatedBy: string): Promise<any> {
    // Verify updater has permission
    const updaterRole = await this.prisma.userAcademyRole.findFirst({
      where: {
        userId: updatedBy,
        academyId,
        role: 'ADMIN',
        status: 'ACTIVE'
      }
    });

    if (!updaterRole) {
      throw new BadRequestException('You do not have permission to update user roles');
    }

    const userRole = await this.prisma.userAcademyRole.findFirst({
      where: {
        userId,
        academyId,
        status: 'ACTIVE'
      }
    });

    if (!userRole) {
      throw new NotFoundException('User is not a member of this academy');
    }

    return this.prisma.userAcademyRole.update({
      where: { id: userRole.id },
      data: { role: newRole },
      include: {
        user: {
          select: { id: true, name: true, email: true }
        },
        academy: true
      }
    });
  }

  async removeUser(academyId: string, userId: string, removedBy: string): Promise<any> {
    // Verify remover has permission
    const removerRole = await this.prisma.userAcademyRole.findFirst({
      where: {
        userId: removedBy,
        academyId,
        role: 'ADMIN',
        status: 'ACTIVE'
      }
    });

    if (!removerRole) {
      throw new BadRequestException('You do not have permission to remove users');
    }

    const userRole = await this.prisma.userAcademyRole.findFirst({
      where: {
        userId,
        academyId,
        status: 'ACTIVE'
      }
    });

    if (!userRole) {
      throw new NotFoundException('User is not a member of this academy');
    }

    return this.prisma.userAcademyRole.update({
      where: { id: userRole.id },
      data: {
        status: 'LEFT',
        leftAt: new Date()
      }
    });
  }

  async updateAcademySettings(academyId: string, settingsData: any, updatedBy: string): Promise<any> {
    // Verify updater has permission
    const updaterRole = await this.prisma.userAcademyRole.findFirst({
      where: {
        userId: updatedBy,
        academyId,
        role: 'ADMIN',
        status: 'ACTIVE'
      }
    });

    if (!updaterRole) {
      throw new BadRequestException('You do not have permission to update academy settings');
    }

    const academy = await this.findOne(academyId, true);
    if (!academy) {
      throw new NotFoundException('Academy not found');
    }

    // Extract settings fields
    const {
      enrollmentPolicy,
      maxStudents,
      maxTeachers,
      allowPublicHalaqas,
      requireApprovalForHalaqas,
      customRegistrationFields,
      brandingConfig,
      ...academyFields
    } = settingsData;

    // Update academy settings
    const existingSettings = await this.prisma.academySettings.findUnique({
      where: { academyId }
    });

    if (existingSettings) {
      await this.prisma.academySettings.update({
        where: { academyId },
        data: {
          enrollmentPolicy,
          maxStudents,
          maxTeachers,
          allowPublicHalaqas,
          requireApprovalForHalaqas,
          customRegistrationFields: customRegistrationFields ? JSON.stringify(customRegistrationFields) : undefined,
          brandingConfig: brandingConfig ? JSON.stringify(brandingConfig) : undefined
        }
      });
    } else {
      await this.prisma.academySettings.create({
        data: {
          academyId,
          enrollmentPolicy: enrollmentPolicy || 'OPEN',
          maxStudents,
          maxTeachers,
          allowPublicHalaqas: allowPublicHalaqas ?? true,
          requireApprovalForHalaqas: requireApprovalForHalaqas ?? false,
          customRegistrationFields: customRegistrationFields ? JSON.stringify(customRegistrationFields) : null,
          brandingConfig: brandingConfig ? JSON.stringify(brandingConfig) : null
        }
      });
    }

    // Update academy fields if provided
    if (Object.keys(academyFields).length > 0) {
      await this.prisma.academy.update({
        where: { id: academyId },
        data: academyFields
      });
    }

    return this.findOne(academyId, true);
  }
}
