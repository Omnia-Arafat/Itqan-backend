import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { Academy, Prisma } from '@prisma/client';

@Injectable()
export class AcademiesService {
  constructor(private prisma: PrismaService) {}

  async create(data: Prisma.AcademyCreateInput): Promise<Academy> {
    return this.prisma.academy.create({
      data,
    });
  }

  async findAll(): Promise<Academy[]> {
    return this.prisma.academy.findMany();
  }

  async findOne(id: string): Promise<Academy | null> {
    return this.prisma.academy.findUnique({
      where: { id },
    });
  }

  async update(id: string, data: Prisma.AcademyUpdateInput): Promise<Academy> {
    return this.prisma.academy.update({
      where: { id },
      data,
    });
  }

  async remove(id: string): Promise<Academy> {
    return this.prisma.academy.delete({
      where: { id },
    });
  }
}
