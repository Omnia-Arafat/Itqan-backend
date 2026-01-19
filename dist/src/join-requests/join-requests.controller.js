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
exports.JoinRequestsController = void 0;
const common_1 = require("@nestjs/common");
const passport_1 = require("@nestjs/passport");
const join_requests_service_1 = require("./join-requests.service");
const create_join_request_dto_1 = require("./dto/create-join-request.dto");
const update_join_request_dto_1 = require("./dto/update-join-request.dto");
let JoinRequestsController = class JoinRequestsController {
    joinRequestsService;
    constructor(joinRequestsService) {
        this.joinRequestsService = joinRequestsService;
    }
    create(createJoinRequestDto) {
        return this.joinRequestsService.create(createJoinRequestDto);
    }
    findAll(role, userId) {
        return this.joinRequestsService.findAll(role, userId);
    }
    findOne(id) {
        return this.joinRequestsService.findOne(id);
    }
    update(id, updateJoinRequestDto) {
        return this.joinRequestsService.update(id, updateJoinRequestDto);
    }
    remove(id) {
        return this.joinRequestsService.remove(id);
    }
    approve(id, halaqaId) {
        return this.joinRequestsService.approve(id, halaqaId);
    }
};
exports.JoinRequestsController = JoinRequestsController;
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_join_request_dto_1.CreateJoinRequestDto]),
    __metadata("design:returntype", void 0)
], JoinRequestsController.prototype, "create", null);
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('role')),
    __param(1, (0, common_1.Query)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], JoinRequestsController.prototype, "findAll", null);
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], JoinRequestsController.prototype, "findOne", null);
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_join_request_dto_1.UpdateJoinRequestDto]),
    __metadata("design:returntype", void 0)
], JoinRequestsController.prototype, "update", null);
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], JoinRequestsController.prototype, "remove", null);
__decorate([
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    (0, common_1.Post)(':id/approve'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)('halaqaId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], JoinRequestsController.prototype, "approve", null);
exports.JoinRequestsController = JoinRequestsController = __decorate([
    (0, common_1.Controller)('join-requests'),
    __metadata("design:paramtypes", [join_requests_service_1.JoinRequestsService])
], JoinRequestsController);
//# sourceMappingURL=join-requests.controller.js.map