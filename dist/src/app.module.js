"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const auth_module_1 = require("./auth/auth.module");
const users_module_1 = require("./users/users.module");
const academies_module_1 = require("./academies/academies.module");
const halaqas_module_1 = require("./halaqas/halaqas.module");
const sessions_module_1 = require("./sessions/sessions.module");
const progress_module_1 = require("./progress/progress.module");
const enrollments_module_1 = require("./enrollments/enrollments.module");
const quran_module_1 = require("./quran/quran.module");
const join_requests_module_1 = require("./join-requests/join-requests.module");
const academy_applications_module_1 = require("./academy-applications/academy-applications.module");
const academy_invitations_module_1 = require("./academy-invitations/academy-invitations.module");
const academy_settings_module_1 = require("./academy-settings/academy-settings.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            auth_module_1.AuthModule,
            users_module_1.UsersModule,
            academies_module_1.AcademiesModule,
            halaqas_module_1.HalaqasModule,
            sessions_module_1.SessionsModule,
            progress_module_1.ProgressModule,
            enrollments_module_1.EnrollmentsModule,
            quran_module_1.QuranModule,
            join_requests_module_1.JoinRequestsModule,
            academy_applications_module_1.AcademyApplicationsModule,
            academy_invitations_module_1.AcademyInvitationsModule,
            academy_settings_module_1.AcademySettingsModule
        ],
        controllers: [app_controller_1.AppController],
        providers: [app_service_1.AppService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map