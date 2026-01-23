import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateAcademyApplicationDto } from './dto/create-academy-application.dto';
import { UpdateAcademyApplicationDto } from './dto/update-academy-application.dto';
import { AcademyApplication } from '@prisma/client';

@Injectable()
export class AcademyApplicationsService {
  constructor(private prisma: PrismaService) {}

  async create(createDto: CreateAcademyApplicationDto): Promise<AcademyApplication> {
    // Check if academy name already exists
    const existingAcademy = await this.prisma.academy.findFirst({
      where: { name: createDto.academyName }
    });

    if (existingAcademy) {
      throw new BadRequestException('Academy name already exists');
    }

    // Check if there's already a pending application with same name
    const existingApplication = await this.prisma.academyApplication.findFirst({
      where: {
        academyName: createDto.academyName,
        status: 'PENDING'
      }
    });

    if (existingApplication) {
      throw new BadRequestException('Application with this academy name is already pending');
    }

    return this.prisma.academyApplication.create({
      data: createDto,
      include: {
        reviewer: {
          select: { id: true, name: true, email: true }
        }
      }
    });
  }

  async findAll(status?: string): Promise<AcademyApplication[]> {
    const where = status ? { status } : {};
    
    return this.prisma.academyApplication.findMany({
      where,
      include: {
        reviewer: {
          select: { id: true, name: true, email: true }
        }
      },
      orderBy: { createdAt: 'desc' }
    });
  }

  async findOne(id: string): Promise<AcademyApplication> {
    const application = await this.prisma.academyApplication.findUnique({
      where: { id },
      include: {
        reviewer: {
          select: { id: true, name: true, email: true }
        }
      }
    });

    if (!application) {
      throw new NotFoundException('Academy application not found');
    }

    return application;
  }

  async approve(id: string, reviewerId: string): Promise<AcademyApplication> {
    const application = await this.findOne(id);

    if (application.status !== 'PENDING') {
      throw new BadRequestException('Application is not pending');
    }

    // Create the academy
    const academy = await this.prisma.academy.create({
      data: {
        name: application.academyName,
        description: application.description,
        contactEmail: application.contactEmail,
        contactPhone: application.contactPhone,
        websiteUrl: application.websiteUrl,
        createdBy: reviewerId,
        status: 'ACTIVE',
        visibility: 'PUBLIC'
      }
    });

    // Create default academy settings
    await this.prisma.academySettings.create({
      data: {
        academyId: academy.id,
        enrollmentPolicy: 'OPEN',
        allowPublicHalaqas: true,
        requireApprovalForHalaqas: false
      }
    });

    // Create admin user if doesn't exist
    let adminUser = await this.prisma.user.findUnique({
      where: { email: application.adminEmail }
    });

    if (!adminUser) {
      // Create a temporary password - user will need to reset it
      const tempPassword = Math.random().toString(36).slice(-8);
      adminUser = await this.prisma.user.create({
        data: {
          email: application.adminEmail,
          name: application.adminName,
          password: tempPassword, // This should be hashed in production
          role: 'ADMIN',
          academyId: academy.id
        }
      });
    }

    // Create academy admin role
    await this.prisma.userAcademyRole.create({
      data: {
        userId: adminUser.id,
        academyId: academy.id,
        role: 'ADMIN',
        status: 'ACTIVE'
      }
    });

    // Update application status
    return this.prisma.academyApplication.update({
      where: { id },
      data: {
        status: 'APPROVED',
        reviewedAt: new Date(),
        reviewedBy: reviewerId,
        academyId: academy.id
      },
      include: {
        reviewer: {
          select: { id: true, name: true, email: true }
        },
        academy: true
      }
    });
  }

  async reject(id: string, reviewerId: string, rejectionReason: string): Promise<AcademyApplication> {
    const application = await this.findOne(id);

    if (application.status !== 'PENDING') {
      throw new BadRequestException('Application is not pending');
    }

    return this.prisma.academyApplication.update({
      where: { id },
      data: {
        status: 'REJECTED',
        reviewedAt: new Date(),
        reviewedBy: reviewerId,
        rejectionReason
      },
      include: {
        reviewer: {
          select: { id: true, name: true, email: true }
        }
      }
    });
  }

  async update(id: string, updateDto: UpdateAcademyApplicationDto): Promise<AcademyApplication> {
    const application = await this.findOne(id);

    return this.prisma.academyApplication.update({
      where: { id },
      data: updateDto,
      include: {
        reviewer: {
          select: { id: true, name: true, email: true }
        }
      }
    });
  }

  async remove(id: string): Promise<AcademyApplication> {
    const application = await this.findOne(id);

    return this.prisma.academyApplication.delete({
      where: { id }
    });
  }
}