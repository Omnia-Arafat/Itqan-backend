import { PrismaService } from '../prisma.service';
import { Academy, Prisma } from '@prisma/client';
export declare class AcademiesService {
    private prisma;
    constructor(prisma: PrismaService);
    create(data: Prisma.AcademyCreateInput): Promise<Academy>;
    findAll(): Promise<Academy[]>;
    findOne(id: string): Promise<Academy | null>;
    update(id: string, data: Prisma.AcademyUpdateInput): Promise<Academy>;
    remove(id: string): Promise<Academy>;
}
