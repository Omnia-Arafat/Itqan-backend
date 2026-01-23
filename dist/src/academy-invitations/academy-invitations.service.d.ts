import { PrismaService } from '../prisma.service';
import { CreateAcademyInvitationDto } from './dto/create-academy-invitation.dto';
import { AcademyInvitation } from '@prisma/client';
export declare class AcademyInvitationsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createDto: CreateAcademyInvitationDto, inviterId: string): Promise<AcademyInvitation[]>;
    findByAcademy(academyId: string, status?: string): Promise<AcademyInvitation[]>;
    findByCode(invitationCode: string): Promise<AcademyInvitation>;
    accept(invitationCode: string, userId: string): Promise<AcademyInvitation>;
    cancel(id: string, userId: string): Promise<AcademyInvitation>;
    private generateInvitationCode;
    expireOldInvitations(): Promise<number>;
}
