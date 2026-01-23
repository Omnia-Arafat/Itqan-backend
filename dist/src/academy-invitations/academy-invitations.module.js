"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AcademyInvitationsModule = void 0;
const common_1 = require("@nestjs/common");
const academy_invitations_service_1 = require("./academy-invitations.service");
const academy_invitations_controller_1 = require("./academy-invitations.controller");
const prisma_service_1 = require("../prisma.service");
let AcademyInvitationsModule = class AcademyInvitationsModule {
};
exports.AcademyInvitationsModule = AcademyInvitationsModule;
exports.AcademyInvitationsModule = AcademyInvitationsModule = __decorate([
    (0, common_1.Module)({
        controllers: [academy_invitations_controller_1.AcademyInvitationsController],
        providers: [academy_invitations_service_1.AcademyInvitationsService, prisma_service_1.PrismaService],
        exports: [academy_invitations_service_1.AcademyInvitationsService],
    })
], AcademyInvitationsModule);
//# sourceMappingURL=academy-invitations.module.js.map