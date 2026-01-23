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
exports.AcademyApplicationsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma.service");
let AcademyApplicationsService = class AcademyApplicationsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createDto) {
        const existingAcademy = await this.prisma.academy.findFirst({
            where: { name: createDto.academyName }
        });
        if (existingAcademy) {
            throw new common_1.BadRequestException('Academy name already exists');
        }
        const existingApplication = await this.prisma.academyApplication.findFirst({
            where: {
                academyName: createDto.academyName,
                status: 'PENDING'
            }
        });
        if (existingApplication) {
            throw new common_1.BadRequestException('Application with this academy name is already pending');
        }
        return this.prisma.academyApplication.create({
            data: createDto,
            include: {
                reviewer: {
                    select: { id: true, name: true, email: true }
                }
            }
        });
    }
    async findAll(status) {
        const where = status ? { status } : {};
        return this.prisma.academyApplication.findMany({
            where,
            include: {
                reviewer: {
                    select: { id: true, name: true, email: true }
                }
            },
            orderBy: { createdAt: 'desc' }
        });
    }
    async findOne(id) {
        const application = await this.prisma.academyApplication.findUnique({
            where: { id },
            include: {
                reviewer: {
                    select: { id: true, name: true, email: true }
                }
            }
        });
        if (!application) {
            throw new common_1.NotFoundException('Academy application not found');
        }
        return application;
    }
    async approve(id, reviewerId) {
        const application = await this.findOne(id);
        if (application.status !== 'PENDING') {
            throw new common_1.BadRequestException('Application is not pending');
        }
        const academy = await this.prisma.academy.create({
            data: {
                name: application.academyName,
                description: application.description,
                contactEmail: application.contactEmail,
                contactPhone: application.contactPhone,
                websiteUrl: application.websiteUrl,
                createdBy: reviewerId,
                status: 'ACTIVE',
                visibility: 'PUBLIC'
            }
        });
        await this.prisma.academySettings.create({
            data: {
                academyId: academy.id,
                enrollmentPolicy: 'OPEN',
                allowPublicHalaqas: true,
                requireApprovalForHalaqas: false
            }
        });
        let adminUser = await this.prisma.user.findUnique({
            where: { email: application.adminEmail }
        });
        if (!adminUser) {
            const tempPassword = Math.random().toString(36).slice(-8);
            adminUser = await this.prisma.user.create({
                data: {
                    email: application.adminEmail,
                    name: application.adminName,
                    password: tempPassword,
                    role: 'ADMIN',
                    academyId: academy.id
                }
            });
        }
        await this.prisma.userAcademyRole.create({
            data: {
                userId: adminUser.id,
                academyId: academy.id,
                role: 'ADMIN',
                status: 'ACTIVE'
            }
        });
        return this.prisma.academyApplication.update({
            where: { id },
            data: {
                status: 'APPROVED',
                reviewedAt: new Date(),
                reviewedBy: reviewerId,
                academyId: academy.id
            },
            include: {
                reviewer: {
                    select: { id: true, name: true, email: true }
                },
                academy: true
            }
        });
    }
    async reject(id, reviewerId, rejectionReason) {
        const application = await this.findOne(id);
        if (application.status !== 'PENDING') {
            throw new common_1.BadRequestException('Application is not pending');
        }
        return this.prisma.academyApplication.update({
            where: { id },
            data: {
                status: 'REJECTED',
                reviewedAt: new Date(),
                reviewedBy: reviewerId,
                rejectionReason
            },
            include: {
                reviewer: {
                    select: { id: true, name: true, email: true }
                }
            }
        });
    }
    async update(id, updateDto) {
        const application = await this.findOne(id);
        return this.prisma.academyApplication.update({
            where: { id },
            data: updateDto,
            include: {
                reviewer: {
                    select: { id: true, name: true, email: true }
                }
            }
        });
    }
    async remove(id) {
        const application = await this.findOne(id);
        return this.prisma.academyApplication.delete({
            where: { id }
        });
    }
};
exports.AcademyApplicationsService = AcademyApplicationsService;
exports.AcademyApplicationsService = AcademyApplicationsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], AcademyApplicationsService);
//# sourceMappingURL=academy-applications.service.js.map