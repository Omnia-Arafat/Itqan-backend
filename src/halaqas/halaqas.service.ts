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
      include: { teacher: true, academy: true },
    });
  }

  async findOne(id: string): Promise<Halaqa | null> {
    return this.prisma.halaqa.findUnique({
      where: { id },
      include: { teacher: true, academy: true, sessions: true, enrollments: true },
    });
  }

  async update(id: string, updateHalaqaDto: UpdateHalaqaDto): Promise<Halaqa> {
    const data: any = {};

    if (updateHalaqaDto.title !== undefined) data.title = updateHalaqaDto.title;
    if (updateHalaqaDto.description !== undefined) data.description = updateHalaqaDto.description;
    if (updateHalaqaDto.type !== undefined) data.type = updateHalaqaDto.type;

    return this.prisma.halaqa.update({
      where: { id },
      data,
    });
  }

  async remove(id: string): Promise<Halaqa> {
    return this.prisma.halaqa.delete({
      where: { id },
    });
  }
}
