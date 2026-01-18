import { PrismaService } from '../prisma.service';
import { Progress, Prisma } from '@prisma/client';
export declare class ProgressService {
    private prisma;
    constructor(prisma: PrismaService);
    create(data: Prisma.ProgressCreateInput): Promise<Progress>;
    findAll(): Promise<Progress[]>;
    findOne(id: string): Promise<Progress | null>;
    update(id: string, data: Prisma.ProgressUpdateInput): Promise<Progress>;
    remove(id: string): Promise<Progress>;
}
