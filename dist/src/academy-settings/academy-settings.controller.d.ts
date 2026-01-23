import { AcademySettingsService } from './academy-settings.service';
import { UpdateAcademySettingsDto } from './dto/update-academy-settings.dto';
export declare class AcademySettingsController {
    private readonly academySettingsService;
    constructor(academySettingsService: AcademySettingsService);
    findByAcademy(academyId: string): Promise<any>;
    update(academyId: string, updateDto: UpdateAcademySettingsDto, req: any): Promise<{
        id: string;
        academyId: string;
        enrollmentPolicy: string;
        maxStudents: number | null;
        maxTeachers: number | null;
        allowPublicHalaqas: boolean;
        requireApprovalForHalaqas: boolean;
        customRegistrationFields: string | null;
        brandingConfig: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    resetToDefaults(academyId: string, req: any): Promise<{
        id: string;
        academyId: string;
        enrollmentPolicy: string;
        maxStudents: number | null;
        maxTeachers: number | null;
        allowPublicHalaqas: boolean;
        requireApprovalForHalaqas: boolean;
        customRegistrationFields: string | null;
        brandingConfig: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    getDefaultSettings(): Promise<Partial<{
        id: string;
        academyId: string;
        enrollmentPolicy: string;
        maxStudents: number | null;
        maxTeachers: number | null;
        allowPublicHalaqas: boolean;
        requireApprovalForHalaqas: boolean;
        customRegistrationFields: string | null;
        brandingConfig: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>>;
}
