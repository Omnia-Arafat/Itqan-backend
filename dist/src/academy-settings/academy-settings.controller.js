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
exports.AcademySettingsController = void 0;
const common_1 = require("@nestjs/common");
const passport_1 = require("@nestjs/passport");
const academy_settings_service_1 = require("./academy-settings.service");
const update_academy_settings_dto_1 = require("./dto/update-academy-settings.dto");
let AcademySettingsController = class AcademySettingsController {
    academySettingsService;
    constructor(academySettingsService) {
        this.academySettingsService = academySettingsService;
    }
    findByAcademy(academyId) {
        return this.academySettingsService.findByAcademy(academyId);
    }
    update(academyId, updateDto, req) {
        return this.academySettingsService.update(academyId, updateDto, req.user.userId);
    }
    resetToDefaults(academyId, req) {
        return this.academySettingsService.resetToDefaults(academyId, req.user.userId);
    }
    getDefaultSettings() {
        return this.academySettingsService.getDefaultSettings();
    }
};
exports.AcademySettingsController = AcademySettingsController;
__decorate([
    (0, common_1.Get)(':academyId'),
    __param(0, (0, common_1.Param)('academyId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AcademySettingsController.prototype, "findByAcademy", null);
__decorate([
    (0, common_1.Patch)(':academyId'),
    __param(0, (0, common_1.Param)('academyId')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_academy_settings_dto_1.UpdateAcademySettingsDto, Object]),
    __metadata("design:returntype", void 0)
], AcademySettingsController.prototype, "update", null);
__decorate([
    (0, common_1.Post)(':academyId/reset'),
    __param(0, (0, common_1.Param)('academyId')),
    __param(1, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], AcademySettingsController.prototype, "resetToDefaults", null);
__decorate([
    (0, common_1.Get)('defaults/template'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AcademySettingsController.prototype, "getDefaultSettings", null);
exports.AcademySettingsController = AcademySettingsController = __decorate([
    (0, common_1.Controller)('academy-settings'),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    __metadata("design:paramtypes", [academy_settings_service_1.AcademySettingsService])
], AcademySettingsController);
//# sourceMappingURL=academy-settings.controller.js.map