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
exports.AcademyInvitationsController = void 0;
const common_1 = require("@nestjs/common");
const passport_1 = require("@nestjs/passport");
const academy_invitations_service_1 = require("./academy-invitations.service");
const create_academy_invitation_dto_1 = require("./dto/create-academy-invitation.dto");
let AcademyInvitationsController = class AcademyInvitationsController {
    academyInvitationsService;
    constructor(academyInvitationsService) {
        this.academyInvitationsService = academyInvitationsService;
    }
    create(createDto, req) {
        return this.academyInvitationsService.create(createDto, req.user.userId);
    }
    findAll(academyId, status, req) {
        if (academyId) {
            return this.academyInvitationsService.findByAcademy(academyId, status);
        }
        return [];
    }
    findByAcademy(academyId, status, req) {
        return this.academyInvitationsService.findByAcademy(academyId, status);
    }
    findByCode(code) {
        return this.academyInvitationsService.findByCode(code);
    }
    accept(code, req) {
        return this.academyInvitationsService.accept(code, req.user.userId);
    }
    cancel(id, req) {
        return this.academyInvitationsService.cancel(id, req.user.userId);
    }
};
exports.AcademyInvitationsController = AcademyInvitationsController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_academy_invitation_dto_1.CreateAcademyInvitationDto, Object]),
    __metadata("design:returntype", void 0)
], AcademyInvitationsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('academyId')),
    __param(1, (0, common_1.Query)('status')),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", void 0)
], AcademyInvitationsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('academy/:academyId'),
    __param(0, (0, common_1.Param)('academyId')),
    __param(1, (0, common_1.Query)('status')),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", void 0)
], AcademyInvitationsController.prototype, "findByAcademy", null);
__decorate([
    (0, common_1.Get)('code/:code'),
    __param(0, (0, common_1.Param)('code')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AcademyInvitationsController.prototype, "findByCode", null);
__decorate([
    (0, common_1.Post)('accept/:code'),
    __param(0, (0, common_1.Param)('code')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], AcademyInvitationsController.prototype, "accept", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], AcademyInvitationsController.prototype, "cancel", null);
exports.AcademyInvitationsController = AcademyInvitationsController = __decorate([
    (0, common_1.Controller)('academy-invitations'),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    __metadata("design:paramtypes", [academy_invitations_service_1.AcademyInvitationsService])
], AcademyInvitationsController);
//# sourceMappingURL=academy-invitations.controller.js.map