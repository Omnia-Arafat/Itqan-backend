"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AcademyApplicationsModule = void 0;
const common_1 = require("@nestjs/common");
const academy_applications_service_1 = require("./academy-applications.service");
const academy_applications_controller_1 = require("./academy-applications.controller");
const prisma_service_1 = require("../prisma.service");
let AcademyApplicationsModule = class AcademyApplicationsModule {
};
exports.AcademyApplicationsModule = AcademyApplicationsModule;
exports.AcademyApplicationsModule = AcademyApplicationsModule = __decorate([
    (0, common_1.Module)({
        controllers: [academy_applications_controller_1.AcademyApplicationsController],
        providers: [academy_applications_service_1.AcademyApplicationsService, prisma_service_1.PrismaService],
        exports: [academy_applications_service_1.AcademyApplicationsService],
    })
], AcademyApplicationsModule);
//# sourceMappingURL=academy-applications.module.js.map