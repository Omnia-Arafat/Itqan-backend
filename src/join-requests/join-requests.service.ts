import { Injectable } from '@nestjs/common';
import { JoinRequest } from '@prisma/client';
import { PrismaService } from '../prisma.service';
import { CreateJoinRequestDto } from './dto/create-join-request.dto';
import { UpdateJoinRequestDto } from './dto/update-join-request.dto';

@Injectable()
export class JoinRequestsService {
  constructor(private prisma: PrismaService) {}

  async create(createJoinRequestDto: CreateJoinRequestDto): Promise<JoinRequest> {
    return this.prisma.joinRequest.create({
      data: {
        type: createJoinRequestDto.type,
        message: createJoinRequestDto.message,
        student: {
          connect: { id: createJoinRequestDto.studentId }
        },
        ...(createJoinRequestDto.teacherId && {
          teacher: { connect: { id: createJoinRequestDto.teacherId } }
        }),
        ...(createJoinRequestDto.halaqaId && {
          halaqa: { connect: { id: createJoinRequestDto.halaqaId } }
        })
      },
      include: {
        student: { select: { id: true, name: true, email: true } },
        teacher: { select: { id: true, name: true, email: true } },
        halaqa: { select: { id: true, title: true } }
      }
    });
  }

  async findAll(role?: string, userId?: string): Promise<JoinRequest[]> {
    const where: any = {};
    
    // If teacher, show only requests to join their halaqas
    if (role === 'TEACHER' && userId) {
      where.teacherId = userId;
    }
    // If student, show only their own requests
    if (role === 'STUDENT' && userId) {
      where.studentId = userId;
    }
    // Admin sees all requests (no filter)

    return this.prisma.joinRequest.findMany({
      where,
      include: {
        student: { select: { id: true, name: true, email: true } },
        teacher: { select: { id: true, name: true, email: true } },
        halaqa: { select: { id: true, title: true } }
      },
      orderBy: { createdAt: 'desc' }
    });
  }

  async findOne(id: string): Promise<JoinRequest | null> {
    return this.prisma.joinRequest.findUnique({
      where: { id },
      include: {
        student: { select: { id: true, name: true, email: true } },
        teacher: { select: { id: true, name: true, email: true } },
        halaqa: { select: { id: true, title: true } }
      }
    });
  }

  async update(id: string, updateJoinRequestDto: UpdateJoinRequestDto): Promise<JoinRequest> {
    const data: any = {};
    
    if (updateJoinRequestDto.status) data.status = updateJoinRequestDto.status;
    if (updateJoinRequestDto.response) data.response = updateJoinRequestDto.response;
    
    if (updateJoinRequestDto.teacherId) {
      data.teacher = { connect: { id: updateJoinRequestDto.teacherId } };
    }
    
    if (updateJoinRequestDto.halaqaId) {
      data.halaqa = { connect: { id: updateJoinRequestDto.halaqaId } };
    }

    return this.prisma.joinRequest.update({
      where: { id },
      data,
      include: {
        student: { select: { id: true, name: true, email: true } },
        teacher: { select: { id: true, name: true, email: true } },
        halaqa: { select: { id: true, title: true } }
      }
    });
  }

  async remove(id: string): Promise<JoinRequest> {
    return this.prisma.joinRequest.delete({
      where: { id }
    });
  }

  // Special action: Approve request and create enrollment
  async approve(id: string, halaqaId?: string): Promise<JoinRequest> {
    const request = await this.prisma.joinRequest.findUnique({ where: { id } });
    if (!request) throw new Error('Request not found');

    const targetHalaqaId = halaqaId || request.halaqaId;
    if (!targetHalaqaId) throw new Error('No halaqa specified');

    // Create enrollment
    await this.prisma.enrollment.create({
      data: {
        userId: request.studentId,
        halaqaId: targetHalaqaId
      }
    });

    // Update request status
    return this.update(id, { status: 'APPROVED' });
  }
}
