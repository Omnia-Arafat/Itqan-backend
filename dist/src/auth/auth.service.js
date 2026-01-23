"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const users_service_1 = require("../users/users.service");
const jwt_1 = require("@nestjs/jwt");
const prisma_service_1 = require("../prisma.service");
const bcrypt = __importStar(require("bcrypt"));
let AuthService = class AuthService {
    usersService;
    jwtService;
    prisma;
    constructor(usersService, jwtService, prisma) {
        this.usersService = usersService;
        this.jwtService = jwtService;
        this.prisma = prisma;
    }
    async validateUser(email, pass) {
        const user = await this.usersService.findOne(email);
        if (user && await bcrypt.compare(pass, user.password)) {
            const { password, ...result } = user;
            return result;
        }
        return null;
    }
    async login(user) {
        const payload = { email: user.email, sub: user.id, role: user.role };
        return {
            access_token: this.jwtService.sign(payload),
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        };
    }
    async register(userData) {
        const { academyId, invitationCode, ...userCreateData } = userData;
        const existingUser = await this.usersService.findOne(userData.email);
        if (existingUser) {
            throw new common_1.BadRequestException('User with this email already exists');
        }
        let invitation = null;
        if (invitationCode) {
            invitation = await this.prisma.academyInvitation.findUnique({
                where: { invitationCode },
                include: { academy: true }
            });
            if (!invitation) {
                throw new common_1.BadRequestException('Invalid invitation code');
            }
            if (invitation.status !== 'PENDING') {
                throw new common_1.BadRequestException('Invitation has already been used or expired');
            }
            if (invitation.expiresAt < new Date()) {
                throw new common_1.BadRequestException('Invitation has expired');
            }
            if (invitation.email !== userData.email) {
                throw new common_1.BadRequestException('Invitation email does not match registration email');
            }
            userCreateData.role = invitation.role;
        }
        const newUser = await this.usersService.create({
            ...userCreateData,
            academyId: invitation?.academyId || academyId || null
        });
        const targetAcademyId = invitation?.academyId || academyId;
        if (targetAcademyId) {
            const academy = await this.prisma.academy.findUnique({
                where: { id: targetAcademyId },
                include: { settings: true }
            });
            if (!academy) {
                throw new common_1.BadRequestException('Academy not found');
            }
            if (academy.status !== 'ACTIVE') {
                throw new common_1.BadRequestException('Academy is not active');
            }
            const settings = academy.settings;
            let roleStatus = 'ACTIVE';
            if (!invitation && settings?.enrollmentPolicy === 'INVITATION_ONLY') {
                throw new common_1.BadRequestException('This academy requires an invitation to join');
            }
            if (!invitation && settings?.enrollmentPolicy === 'APPROVAL_REQUIRED') {
                roleStatus = 'PENDING';
            }
            if (userCreateData.role === 'STUDENT' && settings?.maxStudents) {
                const studentCount = await this.prisma.userAcademyRole.count({
                    where: {
                        academyId: targetAcademyId,
                        role: 'STUDENT',
                        status: 'ACTIVE'
                    }
                });
                if (studentCount >= settings.maxStudents) {
                    throw new common_1.BadRequestException('Academy has reached maximum student capacity');
                }
            }
            if (userCreateData.role === 'TEACHER' && settings?.maxTeachers) {
                const teacherCount = await this.prisma.userAcademyRole.count({
                    where: {
                        academyId: targetAcademyId,
                        role: 'TEACHER',
                        status: 'ACTIVE'
                    }
                });
                if (teacherCount >= settings.maxTeachers) {
                    throw new common_1.BadRequestException('Academy has reached maximum teacher capacity');
                }
            }
            await this.prisma.userAcademyRole.create({
                data: {
                    userId: newUser.id,
                    academyId: targetAcademyId,
                    role: userCreateData.role,
                    status: roleStatus,
                    invitedBy: invitation?.invitedBy,
                    invitationCode: invitation?.invitationCode
                }
            });
            if (invitation) {
                await this.prisma.academyInvitation.update({
                    where: { id: invitation.id },
                    data: {
                        status: 'ACCEPTED',
                        acceptedAt: new Date()
                    }
                });
            }
        }
        return this.login(newUser);
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [users_service_1.UsersService,
        jwt_1.JwtService,
        prisma_service_1.PrismaService])
], AuthService);
//# sourceMappingURL=auth.service.js.map