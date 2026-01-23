import { PrismaService } from '../prisma.service';
import { User, Prisma } from '@prisma/client';
export declare class UsersService {
    private prisma;
    constructor(prisma: PrismaService);
    findOne(email: string): Promise<User | null>;
    findById(id: string): Promise<User | null>;
    findAll(role?: string): Promise<User[]>;
    create(data: Prisma.UserCreateInput): Promise<User>;
    update(id: string, data: Prisma.UserUpdateInput): Promise<User>;
    delete(id: string): Promise<User>;
    assignToHalaqa(studentId: string, halaqaId: string): Promise<{
        id: string;
        userId: string;
        halaqaId: string;
        status: string;
        createdAt: Date;
    }>;
    addProgress(userId: string, data: Prisma.ProgressCreateWithoutUserInput): Promise<{
        id: string;
        userId: string;
        juz: number;
        page: number;
        surah: string;
        status: string;
        notes: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
