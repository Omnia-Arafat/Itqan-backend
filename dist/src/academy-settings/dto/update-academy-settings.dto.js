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
exports.UpdateAcademySettingsDto = void 0;
const class_validator_1 = require("class-validator");
class UpdateAcademySettingsDto {
    enrollmentPolicy;
    maxStudents;
    maxTeachers;
    allowPublicHalaqas;
    requireApprovalForHalaqas;
    customRegistrationFields;
    brandingConfig;
}
exports.UpdateAcademySettingsDto = UpdateAcademySettingsDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['OPEN', 'APPROVAL_REQUIRED', 'INVITATION_ONLY']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], UpdateAcademySettingsDto.prototype, "enrollmentPolicy", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], UpdateAcademySettingsDto.prototype, "maxStudents", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], UpdateAcademySettingsDto.prototype, "maxTeachers", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], UpdateAcademySettingsDto.prototype, "allowPublicHalaqas", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], UpdateAcademySettingsDto.prototype, "requireApprovalForHalaqas", void 0);
__decorate([
    (0, class_validator_1.IsObject)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], UpdateAcademySettingsDto.prototype, "customRegistrationFields", void 0);
__decorate([
    (0, class_validator_1.IsObject)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], UpdateAcademySettingsDto.prototype, "brandingConfig", void 0);
//# sourceMappingURL=update-academy-settings.dto.js.map