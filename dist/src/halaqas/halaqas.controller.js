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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HalaqasController = void 0;
const common_1 = require("@nestjs/common");
const halaqas_service_1 = require("./halaqas.service");
const passport_1 = require("@nestjs/passport");
const create_halaqa_dto_1 = require("./dto/create-halaqa.dto");
const update_halaqa_dto_1 = require("./dto/update-halaqa.dto");
let HalaqasController = class HalaqasController {
    halaqasService;
    constructor(halaqasService) {
        this.halaqasService = halaqasService;
    }
    create(createHalaqaDto) {
        return this.halaqasService.create(createHalaqaDto);
    }
    findAll(search, teacherId, academyId) {
        return this.halaqasService.findAll(search, teacherId, academyId);
    }
    findPublicHalaqas() {
        return this.halaqasService.findPublicHalaqas();
    }
    findOne(id) {
        return this.halaqasService.findOne(id);
    }
    update(id, updateHalaqaDto) {
        return this.halaqasService.update(id, updateHalaqaDto);
    }
    remove(id) {
        return this.halaqasService.remove(id);
    }
};
exports.HalaqasController = HalaqasController;
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_halaqa_dto_1.CreateHalaqaDto]),
    __metadata("design:returntype", void 0)
], HalaqasController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('search')),
    __param(1, (0, common_1.Query)('teacherId')),
    __param(2, (0, common_1.Query)('academyId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", void 0)
], HalaqasController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('public'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], HalaqasController.prototype, "findPublicHalaqas", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], HalaqasController.prototype, "findOne", null);
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_halaqa_dto_1.UpdateHalaqaDto]),
    __metadata("design:returntype", void 0)
], HalaqasController.prototype, "update", null);
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], HalaqasController.prototype, "remove", null);
exports.HalaqasController = HalaqasController = __decorate([
    (0, common_1.Controller)('halaqas'),
    __metadata("design:paramtypes", [halaqas_service_1.HalaqasService])
], HalaqasController);
//# sourceMappingURL=halaqas.controller.js.map