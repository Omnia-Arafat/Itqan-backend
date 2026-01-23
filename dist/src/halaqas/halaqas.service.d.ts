import { Halaqa } from '@prisma/client';
import { PrismaService } from '../prisma.service';
import { CreateHalaqaDto } from './dto/create-halaqa.dto';
import { UpdateHalaqaDto } from './dto/update-halaqa.dto';
export declare class HalaqasService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createHalaqaDto: CreateHalaqaDto): Promise<{
        id: string;
        title: string;
        description: string | null;
        type: string;
        teacherId: string;
        academyId: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    findAll(search?: string, teacherId?: string, academyId?: string): Promise<Halaqa[]>;
    findOne(id: string): Promise<Halaqa | null>;
    update(id: string, updateHalaqaDto: UpdateHalaqaDto): Promise<Halaqa>;
    remove(id: string): Promise<Halaqa>;
    findPublicHalaqas(): Promise<Halaqa[]>;
}
