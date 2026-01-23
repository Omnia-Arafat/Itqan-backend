import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { User, Prisma } from '@prisma/client';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async findOne(email: string): Promise<User | null> {
    return this.prisma.user.findUnique({
      where: { email },
    });
  }

  async findById(id: string): Promise<User | null> {
    return this.prisma.user.findUnique({
      where: { id },
      include: {
        academy: true,
        enrollments: { include: { halaqa: true } },
        teachingHalaqas: true,
        progress: { orderBy: { createdAt: 'desc' } }
      }
    });
  }

  async findAll(role?: string): Promise<User[]> {
    const where: any = {};
    if (role) {
      where.role = role;
    }
    
    return this.prisma.user.findMany({
      where,
      include: {
        academy: true,
        enrollments: { include: { halaqa: true } },
        teachingHalaqas: true
      },
      orderBy: { createdAt: 'desc' }
    });
  }

  async create(data: Prisma.UserCreateInput): Promise<User> {
    const hashedPassword = await bcrypt.hash(data.password, 10);
    return this.prisma.user.create({
      data: {
        ...data,
        password: hashedPassword,
      },
    });
  }

  async update(id: string, data: Prisma.UserUpdateInput): Promise<User> {
    return this.prisma.user.update({
      where: { id },
      data,
    });
  }

  async delete(id: string): Promise<User> {
    return this.prisma.user.delete({
      where: { id },
    });
  }

  // Admin action: Assign student to halaqa
  async assignToHalaqa(studentId: string, halaqaId: string) {
    return this.prisma.enrollment.create({
      data: {
        userId: studentId,
        halaqaId: halaqaId
      }
    });
  }

  // Add progress record for user
  async addProgress(userId: string, data: Prisma.ProgressCreateWithoutUserInput) {
    return this.prisma.progress.create({
      data: {
        ...data,
        userId
      }
    });
  }
}
