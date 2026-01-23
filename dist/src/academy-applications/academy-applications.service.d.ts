import { PrismaService } from '../prisma.service';
import { CreateAcademyApplicationDto } from './dto/create-academy-application.dto';
import { UpdateAcademyApplicationDto } from './dto/update-academy-application.dto';
import { AcademyApplication } from '@prisma/client';
export declare class AcademyApplicationsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createDto: CreateAcademyApplicationDto): Promise<AcademyApplication>;
    findAll(status?: string): Promise<AcademyApplication[]>;
    findOne(id: string): Promise<AcademyApplication>;
    approve(id: string, reviewerId: string): Promise<AcademyApplication>;
    reject(id: string, reviewerId: string, rejectionReason: string): Promise<AcademyApplication>;
    update(id: string, updateDto: UpdateAcademyApplicationDto): Promise<AcademyApplication>;
    remove(id: string): Promise<AcademyApplication>;
}
