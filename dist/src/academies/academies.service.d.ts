import { PrismaService } from '../prisma.service';
import { Academy, Prisma } from '@prisma/client';
export declare class AcademiesService {
    private prisma;
    constructor(prisma: PrismaService);
    create(data: Prisma.AcademyCreateInput): Promise<Academy>;
    findAll(includePrivate?: boolean): Promise<Academy[]>;
    findPublic(): Promise<Academy[]>;
    findOne(id: string, includeDetails?: boolean): Promise<Academy | null>;
    findByDomain(domain: string): Promise<Academy | null>;
    update(id: string, data: Prisma.AcademyUpdateInput): Promise<Academy>;
    remove(id: string): Promise<Academy>;
    getUserAcademies(userId: string): Promise<any[]>;
    joinAcademy(userId: string, academyId: string, role?: string): Promise<any>;
    leaveAcademy(userId: string, academyId: string): Promise<any>;
    getAcademyUsers(academyId: string, role?: string): Promise<any[]>;
    updateUserRole(academyId: string, userId: string, newRole: string, updatedBy: string): Promise<any>;
    removeUser(academyId: string, userId: string, removedBy: string): Promise<any>;
    updateAcademySettings(academyId: string, settingsData: any, updatedBy: string): Promise<any>;
}
