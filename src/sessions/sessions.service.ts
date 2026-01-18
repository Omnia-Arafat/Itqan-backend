import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { Session, Prisma } from '@prisma/client';

@Injectable()
export class SessionsService {
  constructor(private prisma: PrismaService) {}

  async create(data: Prisma.SessionCreateInput): Promise<Session> {
    return this.prisma.session.create({
      data,
    });
  }

  async findAll(): Promise<Session[]> {
    return this.prisma.session.findMany({
      include: { halaqa: true },
    });
  }

  async findOne(id: string): Promise<Session | null> {
    return this.prisma.session.findUnique({
      where: { id },
      include: { halaqa: true, attendances: true },
    });
  }

  async update(id: string, data: Prisma.SessionUpdateInput): Promise<Session> {
    return this.prisma.session.update({
      where: { id },
      data,
    });
  }

  async remove(id: string): Promise<Session> {
    return this.prisma.session.delete({
      where: { id },
    });
  }
}
