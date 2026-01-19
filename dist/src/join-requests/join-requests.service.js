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
exports.JoinRequestsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma.service");
let JoinRequestsService = class JoinRequestsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createJoinRequestDto) {
        return this.prisma.joinRequest.create({
            data: {
                type: createJoinRequestDto.type,
                message: createJoinRequestDto.message,
                student: {
                    connect: { id: createJoinRequestDto.studentId }
                },
                ...(createJoinRequestDto.teacherId && {
                    teacher: { connect: { id: createJoinRequestDto.teacherId } }
                }),
                ...(createJoinRequestDto.halaqaId && {
                    halaqa: { connect: { id: createJoinRequestDto.halaqaId } }
                })
            },
            include: {
                student: { select: { id: true, name: true, email: true } },
                teacher: { select: { id: true, name: true, email: true } },
                halaqa: { select: { id: true, title: true } }
            }
        });
    }
    async findAll(role, userId) {
        const where = {};
        if (role === 'TEACHER' && userId) {
            where.teacherId = userId;
        }
        if (role === 'STUDENT' && userId) {
            where.studentId = userId;
        }
        return this.prisma.joinRequest.findMany({
            where,
            include: {
                student: { select: { id: true, name: true, email: true } },
                teacher: { select: { id: true, name: true, email: true } },
                halaqa: { select: { id: true, title: true } }
            },
            orderBy: { createdAt: 'desc' }
        });
    }
    async findOne(id) {
        return this.prisma.joinRequest.findUnique({
            where: { id },
            include: {
                student: { select: { id: true, name: true, email: true } },
                teacher: { select: { id: true, name: true, email: true } },
                halaqa: { select: { id: true, title: true } }
            }
        });
    }
    async update(id, updateJoinRequestDto) {
        const data = {};
        if (updateJoinRequestDto.status)
            data.status = updateJoinRequestDto.status;
        if (updateJoinRequestDto.response)
            data.response = updateJoinRequestDto.response;
        if (updateJoinRequestDto.teacherId) {
            data.teacher = { connect: { id: updateJoinRequestDto.teacherId } };
        }
        if (updateJoinRequestDto.halaqaId) {
            data.halaqa = { connect: { id: updateJoinRequestDto.halaqaId } };
        }
        return this.prisma.joinRequest.update({
            where: { id },
            data,
            include: {
                student: { select: { id: true, name: true, email: true } },
                teacher: { select: { id: true, name: true, email: true } },
                halaqa: { select: { id: true, title: true } }
            }
        });
    }
    async remove(id) {
        return this.prisma.joinRequest.delete({
            where: { id }
        });
    }
    async approve(id, halaqaId) {
        const request = await this.prisma.joinRequest.findUnique({ where: { id } });
        if (!request)
            throw new Error('Request not found');
        const targetHalaqaId = halaqaId || request.halaqaId;
        if (!targetHalaqaId)
            throw new Error('No halaqa specified');
        await this.prisma.enrollment.create({
            data: {
                userId: request.studentId,
                halaqaId: targetHalaqaId
            }
        });
        return this.update(id, { status: 'APPROVED' });
    }
};
exports.JoinRequestsService = JoinRequestsService;
exports.JoinRequestsService = JoinRequestsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], JoinRequestsService);
//# sourceMappingURL=join-requests.service.js.map