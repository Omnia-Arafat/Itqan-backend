import { Injectable } from '@nestjs/common';
import { Halaqa } from '@prisma/client';
import { PrismaService } from '../prisma.service';
import { CreateHalaqaDto } from './dto/create-halaqa.dto';
import { UpdateHalaqaDto } from './dto/update-halaqa.dto';

@Injectable()
export class HalaqasService {
  constructor(private prisma: PrismaService) {}

  async create(createHalaqaDto: CreateHalaqaDto) {
    try {
      console.log('Creating halaqa with data:', createHalaqaDto);
      
      const result = await this.prisma.halaqa.create({
        data: {
          title: createHalaqaDto.title,
          description: createHalaqaDto.description,
          type: createHalaqaDto.type,
          teacher: {
            connect: { id: createHalaqaDto.teacherId }
          },
          academy: {
            connect: { id: createHalaqaDto.academyId }
          }
        }
      });
      
      console.log('Halaqa created successfully:', result);
      return result;
    } catch (error) {
      console.error('Error creating halaqa:', error);
      throw error;
    }
  }

  async findAll(search?: string, teacherId?: string, academyId?: string): Promise<Halaqa[]> {
    const where: any = {};

    if (search) {
      where.OR = [
        { title: { contains: search } },
        { description: { contains: search } },
      ];
    }

    if (teacherId) {
      where.teacherId = teacherId;
    }

    if (academyId) {
      where.academyId = academyId;
    }

    return this.prisma.halaqa.findMany({
      where,
      include: { 
        teacher: true, 
        academy: true,
        enrollments: true,
        sessions: {
          orderBy: { createdAt: 'desc' }
        }
      },
    });
  }

  async findOne(id: string): Promise<Halaqa | null> {
    return this.prisma.halaqa.findUnique({
      where: { id },
      include: {
        teacher: {
          select: { id: true, name: true, email: true }
        },
        academy: {
          select: { id: true, name: true }
        },
        enrollments: {
          include: {
            user: {
              select: { id: true, name: true, email: true }
            }
          }
        },
        sessions: {
          orderBy: { createdAt: 'desc' },
          include: {
            attendances: true
          }
        }
      }
    });
  }

  async update(id: string, updateHalaqaDto: UpdateHalaqaDto): Promise<Halaqa> {
    return this.prisma.halaqa.update({
      where: { id },
      data: updateHalaqaDto,
      include: {
        teacher: true,
        academy: true
      }
    });
  }

  async remove(id: string): Promise<Halaqa> {
    return this.prisma.halaqa.delete({
      where: { id }
    });
  }

  async findPublicHalaqas(): Promise<Halaqa[]> {
    try {
      return await this.prisma.halaqa.findMany({
        where: {
          type: 'GENERAL'
        },
        include: {
          teacher: {
            select: { id: true, name: true }
          },
          academy: {
            select: { id: true, name: true }
          },
          enrollments: true,
          sessions: {
            where: {
              status: 'LIVE'
            },
            orderBy: { createdAt: 'desc' }
          }
        }
      });
    } catch (error) {
      console.error('Error fetching public halaqas:', error);
      // Return empty array instead of throwing error to prevent 500
      return [];
    }
  }
}
