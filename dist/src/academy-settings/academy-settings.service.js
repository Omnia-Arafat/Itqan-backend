"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AcademySettingsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma.service");
let AcademySettingsService = class AcademySettingsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findByAcademy(academyId) {
        return this.prisma.academySettings.findUnique({
            where: { academyId },
            include: {
                academy: {
                    select: { id: true, name: true, status: true }
                }
            }
        });
    }
    async update(academyId, updateDto, userId) {
        const userRole = await this.prisma.userAcademyRole.findFirst({
            where: {
                userId,
                academyId,
                role: 'ADMIN',
                status: 'ACTIVE'
            }
        });
        if (!userRole) {
            throw new common_1.BadRequestException('You do not have permission to update academy settings');
        }
        let settings = await this.prisma.academySettings.findUnique({
            where: { academyId }
        });
        if (!settings) {
            settings = await this.prisma.academySettings.create({
                data: {
                    academyId,
                    ...updateDto
                }
            });
        }
        else {
            settings = await this.prisma.academySettings.update({
                where: { academyId },
                data: updateDto
            });
        }
        const result = await this.prisma.academySettings.findUnique({
            where: { academyId },
            include: {
                academy: {
                    select: { id: true, name: true, status: true }
                }
            }
        });
        return result;
    }
    async getDefaultSettings() {
        return {
            enrollmentPolicy: 'OPEN',
            allowPublicHalaqas: true,
            requireApprovalForHalaqas: false,
            customRegistrationFields: null,
            brandingConfig: null
        };
    }
    async validateSettings(settings) {
        if (settings.enrollmentPolicy && !['OPEN', 'APPROVAL_REQUIRED', 'INVITATION_ONLY'].includes(settings.enrollmentPolicy)) {
            throw new common_1.BadRequestException('Invalid enrollment policy');
        }
        if (settings.maxStudents && settings.maxStudents < 1) {
            throw new common_1.BadRequestException('Maximum students must be at least 1');
        }
        if (settings.maxTeachers && settings.maxTeachers < 1) {
            throw new common_1.BadRequestException('Maximum teachers must be at least 1');
        }
        if (settings.customRegistrationFields) {
            try {
                if (typeof settings.customRegistrationFields !== 'object') {
                    throw new common_1.BadRequestException('Custom registration fields must be a valid object');
                }
            }
            catch (error) {
                throw new common_1.BadRequestException('Invalid custom registration fields format');
            }
        }
        if (settings.brandingConfig) {
            try {
                if (typeof settings.brandingConfig !== 'object') {
                    throw new common_1.BadRequestException('Branding config must be a valid object');
                }
            }
            catch (error) {
                throw new common_1.BadRequestException('Invalid branding config format');
            }
        }
        return true;
    }
    async resetToDefaults(academyId, userId) {
        const userRole = await this.prisma.userAcademyRole.findFirst({
            where: {
                userId,
                academyId,
                role: 'ADMIN',
                status: 'ACTIVE'
            }
        });
        if (!userRole) {
            throw new common_1.BadRequestException('You do not have permission to reset academy settings');
        }
        const defaultSettings = await this.getDefaultSettings();
        return this.prisma.academySettings.upsert({
            where: { academyId },
            create: {
                academyId,
                ...defaultSettings
            },
            update: defaultSettings,
            include: {
                academy: {
                    select: { id: true, name: true, status: true }
                }
            }
        });
    }
};
exports.AcademySettingsService = AcademySettingsService;
exports.AcademySettingsService = AcademySettingsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], AcademySettingsService);
//# sourceMappingURL=academy-settings.service.js.map