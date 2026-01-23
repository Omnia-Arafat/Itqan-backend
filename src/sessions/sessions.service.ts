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

  async getAttendance(sessionId: string) {
    return this.prisma.attendance.findMany({
      where: { sessionId },
    });
  }

  async markAttendance(sessionId: string, userId: string, status: string) {
    // Check if attendance already exists
    const existing = await this.prisma.attendance.findFirst({
      where: {
        sessionId,
        userId,
      },
    });

    if (existing) {
      // Update existing attendance
      return this.prisma.attendance.update({
        where: { id: existing.id },
        data: { status },
      });
    }

    // Create new attendance record
    return this.prisma.attendance.create({
      data: {
        sessionId,
        userId,
        status,
      },
    });
  }

  async startLiveSession(halaqaId: string): Promise<Session> {
    // End any existing live sessions for this halaqa
    await this.prisma.session.updateMany({
      where: {
        halaqaId,
        status: 'LIVE'
      },
      data: {
        status: 'COMPLETED'
      }
    });

    // Create new live session
    return this.prisma.session.create({
      data: {
        halaqaId,
        date: new Date(),
        status: 'LIVE'
      },
      include: {
        halaqa: {
          include: {
            teacher: true,
            academy: true
          }
        }
      }
    });
  }

  async endLiveSession(sessionId: string): Promise<Session> {
    return this.prisma.session.update({
      where: { id: sessionId },
      data: { status: 'COMPLETED' },
      include: {
        halaqa: true
      }
    });
  }

  async findByHalaqa(halaqaId: string): Promise<Session[]> {
    return this.prisma.session.findMany({
      where: { halaqaId },
      include: {
        halaqa: true,
        attendances: true
      },
      orderBy: { createdAt: 'desc' }
    });
  }
}
