import { PrismaService } from '../prisma.service';
import { UpdateAcademySettingsDto } from './dto/update-academy-settings.dto';
import { AcademySettings } from '@prisma/client';
export declare class AcademySettingsService {
    private prisma;
    constructor(prisma: PrismaService);
    findByAcademy(academyId: string): Promise<any>;
    update(academyId: string, updateDto: UpdateAcademySettingsDto, userId: string): Promise<AcademySettings>;
    getDefaultSettings(): Promise<Partial<AcademySettings>>;
    validateSettings(settings: UpdateAcademySettingsDto): Promise<boolean>;
    resetToDefaults(academyId: string, userId: string): Promise<AcademySettings>;
}
