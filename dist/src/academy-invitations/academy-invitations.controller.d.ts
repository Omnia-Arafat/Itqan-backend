import { AcademyInvitationsService } from './academy-invitations.service';
import { CreateAcademyInvitationDto } from './dto/create-academy-invitation.dto';
export declare class AcademyInvitationsController {
    private readonly academyInvitationsService;
    constructor(academyInvitationsService: AcademyInvitationsService);
    create(createDto: CreateAcademyInvitationDto, req: any): Promise<{
        id: string;
        academyId: string;
        invitedBy: string;
        email: string;
        role: string;
        invitationCode: string;
        status: string;
        expiresAt: Date;
        acceptedAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findAll(academyId?: string, status?: string, req?: any): Promise<{
        id: string;
        academyId: string;
        invitedBy: string;
        email: string;
        role: string;
        invitationCode: string;
        status: string;
        expiresAt: Date;
        acceptedAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
    }[]> | never[];
    findByAcademy(academyId: string, status?: string, req?: any): Promise<{
        id: string;
        academyId: string;
        invitedBy: string;
        email: string;
        role: string;
        invitationCode: string;
        status: string;
        expiresAt: Date;
        acceptedAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findByCode(code: string): Promise<{
        id: string;
        academyId: string;
        invitedBy: string;
        email: string;
        role: string;
        invitationCode: string;
        status: string;
        expiresAt: Date;
        acceptedAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    accept(code: string, req: any): Promise<{
        id: string;
        academyId: string;
        invitedBy: string;
        email: string;
        role: string;
        invitationCode: string;
        status: string;
        expiresAt: Date;
        acceptedAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    cancel(id: string, req: any): Promise<{
        id: string;
        academyId: string;
        invitedBy: string;
        email: string;
        role: string;
        invitationCode: string;
        status: string;
        expiresAt: Date;
        acceptedAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
