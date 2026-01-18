import { AcademiesService } from './academies.service';
import { Prisma } from '@prisma/client';
export declare class AcademiesController {
    private readonly academiesService;
    constructor(academiesService: AcademiesService);
    create(createAcademyDto: Prisma.AcademyCreateInput): Promise<{
        id: string;
        name: string;
        domain: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    findAll(): Promise<{
        id: string;
        name: string;
        domain: string | null;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findOne(id: string): Promise<{
        id: string;
        name: string;
        domain: string | null;
        createdAt: Date;
        updatedAt: Date;
    } | null>;
    update(id: string, updateAcademyDto: Prisma.AcademyUpdateInput): Promise<{
        id: string;
        name: string;
        domain: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    remove(id: string): Promise<{
        id: string;
        name: string;
        domain: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
