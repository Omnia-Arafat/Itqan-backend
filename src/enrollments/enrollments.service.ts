import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { Enrollment } from '@prisma/client';

@Injectable()
export class EnrollmentsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, halaqaId: string): Promise<Enrollment> {
    // Check if halaqa exists
    const halaqa = await this.prisma.halaqa.findUnique({ where: { id: halaqaId } });
    if (!halaqa) {
      throw new NotFoundException('Halaqa not found');
    }

    // Check if already enrolled
    const existing = await this.prisma.enrollment.findUnique({
      where: {
        userId_halaqaId: {
          userId,
          halaqaId,
        },
      },
    });

    if (existing) {
      throw new ConflictException('Already enrolled in this halaqa');
    }

    return this.prisma.enrollment.create({
      data: {
        userId,
        halaqaId,
        status: 'ACTIVE',
      },
      include: {
        halaqa: {
          include: {
            teacher: true,
          },
        },
      },
    });
  }

  async findByUser(userId: string): Promise<Enrollment[]> {
    return this.prisma.enrollment.findMany({
      where: { userId },
      include: {
        halaqa: {
          include: {
            teacher: true,
            academy: true,
          },
        },
      },
    });
  }

  async remove(id: string, userId: string): Promise<Enrollment> {
    const enrollment = await this.prisma.enrollment.findUnique({ where: { id } });
    
    if (!enrollment) {
      throw new NotFoundException('Enrollment not found');
    }

    if (enrollment.userId !== userId) {
      throw new NotFoundException('Enrollment not found');
    }

    return this.prisma.enrollment.delete({ where: { id } });
  }
}
