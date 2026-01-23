import { UsersService } from './users.service';
import { Prisma } from '@prisma/client';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    findAll(role?: string): Promise<{
        id: string;
        email: string;
        password: string;
        name: string;
        role: string;
        createdAt: Date;
        updatedAt: Date;
        academyId: string | null;
    }[]>;
    findOne(id: string): Promise<{
        id: string;
        email: string;
        password: string;
        name: string;
        role: string;
        createdAt: Date;
        updatedAt: Date;
        academyId: string | null;
    } | null>;
    update(id: string, data: Prisma.UserUpdateInput): Promise<{
        id: string;
        email: string;
        password: string;
        name: string;
        role: string;
        createdAt: Date;
        updatedAt: Date;
        academyId: string | null;
    }>;
    remove(id: string): Promise<{
        id: string;
        email: string;
        password: string;
        name: string;
        role: string;
        createdAt: Date;
        updatedAt: Date;
        academyId: string | null;
    }>;
    assignToHalaqa(id: string, halaqaId: string): Promise<{
        id: string;
        userId: string;
        halaqaId: string;
        status: string;
        createdAt: Date;
    }>;
    addProgress(id: string, data: Prisma.ProgressCreateWithoutUserInput): Promise<{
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
