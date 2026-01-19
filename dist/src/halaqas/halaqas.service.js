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
exports.HalaqasService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma.service");
let HalaqasService = class HalaqasService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createHalaqaDto) {
        try {
            console.log('Creating halaqa with data:', createHalaqaDto);
            const result = await this.prisma.halaqa.create({
                data: {
                    title: createHalaqaDto.title,
                    description: createHalaqaDto.description,
                    type: createHalaqaDto.type,
                    teacher: {
                        connect: { id: createHalaqaDto.teacherId }
                    },
                    academy: {
                        connect: { id: createHalaqaDto.academyId }
                    }
                }
            });
            console.log('Halaqa created successfully:', result);
            return result;
        }
        catch (error) {
            console.error('Error creating halaqa:', error);
            throw error;
        }
    }
    async findAll(search, teacherId, academyId) {
        const where = {};
        if (search) {
            where.OR = [
                { title: { contains: search } },
                { description: { contains: search } },
            ];
        }
        if (teacherId) {
            where.teacherId = teacherId;
        }
        if (academyId) {
            where.academyId = academyId;
        }
        return this.prisma.halaqa.findMany({
            where,
            include: { teacher: true, academy: true },
        });
    }
    async findOne(id) {
        return this.prisma.halaqa.findUnique({
            where: { id },
            include: { teacher: true, academy: true, sessions: true, enrollments: true },
        });
    }
    async update(id, updateHalaqaDto) {
        const data = {};
        if (updateHalaqaDto.title !== undefined)
            data.title = updateHalaqaDto.title;
        if (updateHalaqaDto.description !== undefined)
            data.description = updateHalaqaDto.description;
        if (updateHalaqaDto.type !== undefined)
            data.type = updateHalaqaDto.type;
        return this.prisma.halaqa.update({
            where: { id },
            data,
        });
    }
    async remove(id) {
        return this.prisma.halaqa.delete({
            where: { id },
        });
    }
};
exports.HalaqasService = HalaqasService;
exports.HalaqasService = HalaqasService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], HalaqasService);
//# sourceMappingURL=halaqas.service.js.map