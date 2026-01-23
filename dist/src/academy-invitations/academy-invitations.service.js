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
exports.AcademyInvitationsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma.service");
const crypto_1 = require("crypto");
let AcademyInvitationsService = class AcademyInvitationsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createDto, inviterId) {
        const inviterRole = await this.prisma.userAcademyRole.findFirst({
            where: {
                userId: inviterId,
                academyId: createDto.academyId,
                role: { in: ['ADMIN', 'TEACHER'] },
                status: 'ACTIVE'
            }
        });
        if (!inviterRole) {
            throw new common_1.BadRequestException('You do not have permission to invite users to this academy');
        }
        const academy = await this.prisma.academy.findUnique({
            where: { id: createDto.academyId }
        });
        if (!academy) {
            throw new common_1.NotFoundException('Academy not found');
        }
        const invitations = [];
        const expiresAt = new Date();
        expiresAt.setDate(expiresAt.getDate() + 7);
        for (const email of createDto.emails) {
            const existingUser = await this.prisma.user.findUnique({
                where: { email },
                include: {
                    academyRoles: {
                        where: { academyId: createDto.academyId }
                    }
                }
            });
            if (existingUser && existingUser.academyRoles.length > 0) {
                continue;
            }
            const existingInvitation = await this.prisma.academyInvitation.findFirst({
                where: {
                    email,
                    academyId: createDto.academyId,
                    role: createDto.role,
                    status: 'PENDING'
                }
            });
            if (existingInvitation) {
                continue;
            }
            const invitationCode = this.generateInvitationCode();
            const invitation = await this.prisma.academyInvitation.create({
                data: {
                    academyId: createDto.academyId,
                    invitedBy: inviterId,
                    email,
                    role: createDto.role,
                    invitationCode,
                    expiresAt,
                    status: 'PENDING'
                },
                include: {
                    academy: true,
                    inviter: {
                        select: { id: true, name: true, email: true }
                    }
                }
            });
            invitations.push(invitation);
        }
        return invitations;
    }
    async findByAcademy(academyId, status) {
        const where = { academyId };
        if (status) {
            where.status = status;
        }
        return this.prisma.academyInvitation.findMany({
            where,
            include: {
                academy: true,
                inviter: {
                    select: { id: true, name: true, email: true }
                }
            },
            orderBy: { createdAt: 'desc' }
        });
    }
    async findByCode(invitationCode) {
        const invitation = await this.prisma.academyInvitation.findUnique({
            where: { invitationCode },
            include: {
                academy: true,
                inviter: {
                    select: { id: true, name: true, email: true }
                }
            }
        });
        if (!invitation) {
            throw new common_1.NotFoundException('Invitation not found');
        }
        if (invitation.status !== 'PENDING') {
            throw new common_1.BadRequestException('Invitation is no longer valid');
        }
        if (invitation.expiresAt < new Date()) {
            throw new common_1.BadRequestException('Invitation has expired');
        }
        return invitation;
    }
    async accept(invitationCode, userId) {
        const invitation = await this.findByCode(invitationCode);
        const user = await this.prisma.user.findUnique({
            where: { id: userId }
        });
        if (!user || user.email !== invitation.email) {
            throw new common_1.BadRequestException('User email does not match invitation');
        }
        const existingRole = await this.prisma.userAcademyRole.findFirst({
            where: {
                userId,
                academyId: invitation.academyId,
                role: invitation.role
            }
        });
        if (existingRole) {
            throw new common_1.BadRequestException('User already has this role in the academy');
        }
        await this.prisma.userAcademyRole.create({
            data: {
                userId,
                academyId: invitation.academyId,
                role: invitation.role,
                status: 'ACTIVE',
                invitedBy: invitation.invitedBy,
                invitationCode
            }
        });
        return this.prisma.academyInvitation.update({
            where: { id: invitation.id },
            data: {
                status: 'ACCEPTED',
                acceptedAt: new Date()
            },
            include: {
                academy: true,
                inviter: {
                    select: { id: true, name: true, email: true }
                }
            }
        });
    }
    async cancel(id, userId) {
        const invitation = await this.prisma.academyInvitation.findUnique({
            where: { id },
            include: { academy: true }
        });
        if (!invitation) {
            throw new common_1.NotFoundException('Invitation not found');
        }
        const userRole = await this.prisma.userAcademyRole.findFirst({
            where: {
                userId,
                academyId: invitation.academyId,
                role: { in: ['ADMIN'] },
                status: 'ACTIVE'
            }
        });
        if (!userRole && invitation.invitedBy !== userId) {
            throw new common_1.BadRequestException('You do not have permission to cancel this invitation');
        }
        return this.prisma.academyInvitation.update({
            where: { id },
            data: { status: 'EXPIRED' },
            include: {
                academy: true,
                inviter: {
                    select: { id: true, name: true, email: true }
                }
            }
        });
    }
    generateInvitationCode() {
        return (0, crypto_1.randomBytes)(16).toString('hex');
    }
    async expireOldInvitations() {
        const result = await this.prisma.academyInvitation.updateMany({
            where: {
                status: 'PENDING',
                expiresAt: { lt: new Date() }
            },
            data: { status: 'EXPIRED' }
        });
        return result.count;
    }
};
exports.AcademyInvitationsService = AcademyInvitationsService;
exports.AcademyInvitationsService = AcademyInvitationsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], AcademyInvitationsService);
//# sourceMappingURL=academy-invitations.service.js.map