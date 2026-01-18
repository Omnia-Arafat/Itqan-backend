"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HalaqasModule = void 0;
const common_1 = require("@nestjs/common");
const halaqas_service_1 = require("./halaqas.service");
const halaqas_controller_1 = require("./halaqas.controller");
const prisma_service_1 = require("../prisma.service");
let HalaqasModule = class HalaqasModule {
};
exports.HalaqasModule = HalaqasModule;
exports.HalaqasModule = HalaqasModule = __decorate([
    (0, common_1.Module)({
        controllers: [halaqas_controller_1.HalaqasController],
        providers: [halaqas_service_1.HalaqasService, prisma_service_1.PrismaService],
    })
], HalaqasModule);
//# sourceMappingURL=halaqas.module.js.map