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
exports.SessionsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma.service");
let SessionsService = class SessionsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(data) {
        return this.prisma.session.create({
            data,
        });
    }
    async findAll() {
        return this.prisma.session.findMany({
            include: { halaqa: true },
        });
    }
    async findOne(id) {
        return this.prisma.session.findUnique({
            where: { id },
            include: { halaqa: true, attendances: true },
        });
    }
    async update(id, data) {
        return this.prisma.session.update({
            where: { id },
            data,
        });
    }
    async remove(id) {
        return this.prisma.session.delete({
            where: { id },
        });
    }
    async getAttendance(sessionId) {
        return this.prisma.attendance.findMany({
            where: { sessionId },
        });
    }
    async markAttendance(sessionId, userId, status) {
        const existing = await this.prisma.attendance.findFirst({
            where: {
                sessionId,
                userId,
            },
        });
        if (existing) {
            return this.prisma.attendance.update({
                where: { id: existing.id },
                data: { status },
            });
        }
        return this.prisma.attendance.create({
            data: {
                sessionId,
                userId,
                status,
            },
        });
    }
    async startLiveSession(halaqaId) {
        await this.prisma.session.updateMany({
            where: {
                halaqaId,
                status: 'LIVE'
            },
            data: {
                status: 'COMPLETED'
            }
        });
        return this.prisma.session.create({
            data: {
                halaqaId,
                date: new Date(),
                status: 'LIVE'
            },
            include: {
                halaqa: {
                    include: {
                        teacher: true,
                        academy: true
                    }
                }
            }
        });
    }
    async endLiveSession(sessionId) {
        return this.prisma.session.update({
            where: { id: sessionId },
            data: { status: 'COMPLETED' },
            include: {
                halaqa: true
            }
        });
    }
    async findByHalaqa(halaqaId) {
        return this.prisma.session.findMany({
            where: { halaqaId },
            include: {
                halaqa: true,
                attendances: true
            },
            orderBy: { createdAt: 'desc' }
        });
    }
};
exports.SessionsService = SessionsService;
exports.SessionsService = SessionsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], SessionsService);
//# sourceMappingURL=sessions.service.js.map