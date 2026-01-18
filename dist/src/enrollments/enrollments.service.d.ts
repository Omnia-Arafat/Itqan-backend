import { PrismaService } from '../prisma.service';
import { Enrollment } from '@prisma/client';
export declare class EnrollmentsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(userId: string, halaqaId: string): Promise<Enrollment>;
    findByUser(userId: string): Promise<Enrollment[]>;
    remove(id: string, userId: string): Promise<Enrollment>;
}
