import { ProgressService } from './progress.service';
import { Prisma } from '@prisma/client';
export declare class ProgressController {
    private readonly progressService;
    constructor(progressService: ProgressService);
    create(createProgressDto: Prisma.ProgressCreateInput): Promise<{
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
    findAll(): Promise<{
        id: string;
        userId: string;
        juz: number;
        page: number;
        surah: string;
        status: string;
        notes: string | null;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findOne(id: string): Promise<{
        id: string;
        userId: string;
        juz: number;
        page: number;
        surah: string;
        status: string;
        notes: string | null;
        createdAt: Date;
        updatedAt: Date;
    } | null>;
    update(id: string, updateProgressDto: Prisma.ProgressUpdateInput): Promise<{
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
    remove(id: string): Promise<{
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
