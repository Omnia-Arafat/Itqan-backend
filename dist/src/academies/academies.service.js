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
exports.AcademiesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma.service");
let AcademiesService = class AcademiesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(data) {
        return this.prisma.academy.create({
            data,
            include: {
                settings: true,
                userRoles: {
                    include: {
                        user: {
                            select: { id: true, name: true, email: true }
                        }
                    }
                }
            }
        });
    }
    async findAll(includePrivate = false) {
        const where = { status: 'ACTIVE' };
        if (!includePrivate) {
            where.visibility = 'PUBLIC';
        }
        return this.prisma.academy.findMany({
            where,
            include: {
                settings: true,
                _count: {
                    select: {
                        users: true,
                        halaqas: true,
                        userRoles: {
                            where: { status: 'ACTIVE' }
                        }
                    }
                }
            },
            orderBy: { createdAt: 'desc' }
        });
    }
    async findPublic() {
        return this.prisma.academy.findMany({
            where: {
                status: 'ACTIVE',
                visibility: 'PUBLIC'
            },
            include: {
                settings: true,
                _count: {
                    select: {
                        userRoles: {
                            where: {
                                status: 'ACTIVE',
                                role: { in: ['STUDENT', 'TEACHER'] }
                            }
                        },
                        halaqas: {
                            where: { type: 'GENERAL' }
                        }
                    }
                }
            },
            orderBy: { name: 'asc' }
        });
    }
    async findOne(id, includeDetails = false) {
        const include = {
            settings: true,
            _count: {
                select: {
                    users: true,
                    halaqas: true,
                    userRoles: {
                        where: { status: 'ACTIVE' }
                    }
                }
            }
        };
        if (includeDetails) {
            include.userRoles = {
                where: { status: 'ACTIVE' },
                include: {
                    user: {
                        select: { id: true, name: true, email: true, role: true }
                    }
                }
            };
            include.halaqas = {
                include: {
                    teacher: {
                        select: { id: true, name: true }
                    },
                    _count: {
                        select: { enrollments: true }
                    }
                }
            };
        }
        return this.prisma.academy.findUnique({
            where: { id },
            include
        });
    }
    async findByDomain(domain) {
        return this.prisma.academy.findUnique({
            where: { domain },
            include: {
                settings: true
            }
        });
    }
    async update(id, data) {
        const academy = await this.findOne(id);
        if (!academy) {
            throw new common_1.NotFoundException('Academy not found');
        }
        return this.prisma.academy.update({
            where: { id },
            data,
            include: {
                settings: true,
                _count: {
                    select: {
                        users: true,
                        halaqas: true,
                        userRoles: {
                            where: { status: 'ACTIVE' }
                        }
                    }
                }
            }
        });
    }
    async remove(id) {
        const academy = await this.findOne(id);
        if (!academy) {
            throw new common_1.NotFoundException('Academy not found');
        }
        return this.prisma.academy.delete({
            where: { id }
        });
    }
    async getUserAcademies(userId) {
        const userRoles = await this.prisma.userAcademyRole.findMany({
            where: {
                userId,
                status: 'ACTIVE'
            },
            include: {
                academy: {
                    include: {
                        settings: true,
                        _count: {
                            select: {
                                userRoles: {
                                    where: { status: 'ACTIVE' }
                                },
                                halaqas: true
                            }
                        }
                    }
                }
            }
        });
        return userRoles.map(role => ({
            ...role.academy,
            userRole: role.role,
            joinedAt: role.joinedAt
        }));
    }
    async joinAcademy(userId, academyId, role = 'STUDENT') {
        const academy = await this.findOne(academyId, true);
        if (!academy) {
            throw new common_1.NotFoundException('Academy not found');
        }
        if (academy.status !== 'ACTIVE') {
            throw new common_1.BadRequestException('Academy is not active');
        }
        const settings = await this.prisma.academySettings.findUnique({
            where: { academyId }
        });
        if (settings?.enrollmentPolicy === 'INVITATION_ONLY') {
            throw new common_1.BadRequestException('This academy requires an invitation to join');
        }
        const existingRole = await this.prisma.userAcademyRole.findFirst({
            where: {
                userId,
                academyId,
                status: 'ACTIVE'
            }
        });
        if (existingRole) {
            throw new common_1.BadRequestException('User already has a role in this academy');
        }
        if (role === 'STUDENT' && settings?.maxStudents) {
            const studentCount = await this.prisma.userAcademyRole.count({
                where: {
                    academyId,
                    role: 'STUDENT',
                    status: 'ACTIVE'
                }
            });
            if (studentCount >= settings.maxStudents) {
                throw new common_1.BadRequestException('Academy has reached maximum student capacity');
            }
        }
        if (role === 'TEACHER' && settings?.maxTeachers) {
            const teacherCount = await this.prisma.userAcademyRole.count({
                where: {
                    academyId,
                    role: 'TEACHER',
                    status: 'ACTIVE'
                }
            });
            if (teacherCount >= settings.maxTeachers) {
                throw new common_1.BadRequestException('Academy has reached maximum teacher capacity');
            }
        }
        const userRole = await this.prisma.userAcademyRole.create({
            data: {
                userId,
                academyId,
                role,
                status: settings?.enrollmentPolicy === 'APPROVAL_REQUIRED' ? 'PENDING' : 'ACTIVE'
            },
            include: {
                academy: {
                    include: { settings: true }
                },
                user: {
                    select: { id: true, name: true, email: true }
                }
            }
        });
        return userRole;
    }
    async leaveAcademy(userId, academyId) {
        const userRole = await this.prisma.userAcademyRole.findFirst({
            where: {
                userId,
                academyId,
                status: 'ACTIVE'
            }
        });
        if (!userRole) {
            throw new common_1.NotFoundException('User is not a member of this academy');
        }
        return this.prisma.userAcademyRole.update({
            where: { id: userRole.id },
            data: {
                status: 'LEFT',
                leftAt: new Date()
            }
        });
    }
    async getAcademyUsers(academyId, role) {
        const where = {
            academyId,
            status: 'ACTIVE'
        };
        if (role) {
            where.role = role;
        }
        return this.prisma.userAcademyRole.findMany({
            where,
            include: {
                user: {
                    select: { id: true, name: true, email: true, createdAt: true }
                }
            },
            orderBy: { joinedAt: 'desc' }
        });
    }
    async updateUserRole(academyId, userId, newRole, updatedBy) {
        const updaterRole = await this.prisma.userAcademyRole.findFirst({
            where: {
                userId: updatedBy,
                academyId,
                role: 'ADMIN',
                status: 'ACTIVE'
            }
        });
        if (!updaterRole) {
            throw new common_1.BadRequestException('You do not have permission to update user roles');
        }
        const userRole = await this.prisma.userAcademyRole.findFirst({
            where: {
                userId,
                academyId,
                status: 'ACTIVE'
            }
        });
        if (!userRole) {
            throw new common_1.NotFoundException('User is not a member of this academy');
        }
        return this.prisma.userAcademyRole.update({
            where: { id: userRole.id },
            data: { role: newRole },
            include: {
                user: {
                    select: { id: true, name: true, email: true }
                },
                academy: true
            }
        });
    }
    async removeUser(academyId, userId, removedBy) {
        const removerRole = await this.prisma.userAcademyRole.findFirst({
            where: {
                userId: removedBy,
                academyId,
                role: 'ADMIN',
                status: 'ACTIVE'
            }
        });
        if (!removerRole) {
            throw new common_1.BadRequestException('You do not have permission to remove users');
        }
        const userRole = await this.prisma.userAcademyRole.findFirst({
            where: {
                userId,
                academyId,
                status: 'ACTIVE'
            }
        });
        if (!userRole) {
            throw new common_1.NotFoundException('User is not a member of this academy');
        }
        return this.prisma.userAcademyRole.update({
            where: { id: userRole.id },
            data: {
                status: 'LEFT',
                leftAt: new Date()
            }
        });
    }
    async updateAcademySettings(academyId, settingsData, updatedBy) {
        const updaterRole = await this.prisma.userAcademyRole.findFirst({
            where: {
                userId: updatedBy,
                academyId,
                role: 'ADMIN',
                status: 'ACTIVE'
            }
        });
        if (!updaterRole) {
            throw new common_1.BadRequestException('You do not have permission to update academy settings');
        }
        const academy = await this.findOne(academyId, true);
        if (!academy) {
            throw new common_1.NotFoundException('Academy not found');
        }
        const { enrollmentPolicy, maxStudents, maxTeachers, allowPublicHalaqas, requireApprovalForHalaqas, customRegistrationFields, brandingConfig, ...academyFields } = settingsData;
        const existingSettings = await this.prisma.academySettings.findUnique({
            where: { academyId }
        });
        if (existingSettings) {
            await this.prisma.academySettings.update({
                where: { academyId },
                data: {
                    enrollmentPolicy,
                    maxStudents,
                    maxTeachers,
                    allowPublicHalaqas,
                    requireApprovalForHalaqas,
                    customRegistrationFields: customRegistrationFields ? JSON.stringify(customRegistrationFields) : undefined,
                    brandingConfig: brandingConfig ? JSON.stringify(brandingConfig) : undefined
                }
            });
        }
        else {
            await this.prisma.academySettings.create({
                data: {
                    academyId,
                    enrollmentPolicy: enrollmentPolicy || 'OPEN',
                    maxStudents,
                    maxTeachers,
                    allowPublicHalaqas: allowPublicHalaqas ?? true,
                    requireApprovalForHalaqas: requireApprovalForHalaqas ?? false,
                    customRegistrationFields: customRegistrationFields ? JSON.stringify(customRegistrationFields) : null,
                    brandingConfig: brandingConfig ? JSON.stringify(brandingConfig) : null
                }
            });
        }
        if (Object.keys(academyFields).length > 0) {
            await this.prisma.academy.update({
                where: { id: academyId },
                data: academyFields
            });
        }
        return this.findOne(academyId, true);
    }
};
exports.AcademiesService = AcademiesService;
exports.AcademiesService = AcademiesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], AcademiesService);
//# sourceMappingURL=academies.service.js.map