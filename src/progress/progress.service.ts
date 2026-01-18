import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { Progress, Prisma } from '@prisma/client';

@Injectable()
export class ProgressService {
  constructor(private prisma: PrismaService) {}

  async create(data: Prisma.ProgressCreateInput): Promise<Progress> {
    return this.prisma.progress.create({
      data,
    });
  }

  async findAll(): Promise<Progress[]> {
    return this.prisma.progress.findMany({
      include: { user: true },
    });
  }

  async findOne(id: string): Promise<Progress | null> {
    return this.prisma.progress.findUnique({
      where: { id },
      include: { user: true },
    });
  }

  async update(id: string, data: Prisma.ProgressUpdateInput): Promise<Progress> {
    return this.prisma.progress.update({
      where: { id },
      data,
    });
  }

  async remove(id: string): Promise<Progress> {
    return this.prisma.progress.delete({
      where: { id },
    });
  }
}
