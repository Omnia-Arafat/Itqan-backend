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
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt = __importStar(require("bcrypt"));
const prisma = new client_1.PrismaClient();
async function main() {
    const hashedPassword = await bcrypt.hash('password123', 10);
    const admin = await prisma.user.upsert({
        where: { email: 'admin@itqan.com' },
        update: {},
        create: {
            email: 'admin@itqan.com',
            name: 'Admin User',
            password: hashedPassword,
            role: 'ADMIN',
        },
    });
    const academy = await prisma.academy.create({
        data: {
            name: 'Al-Azhar Academy',
        },
    });
    const teacher = await prisma.user.upsert({
        where: { email: 'teacher@itqan.com' },
        update: {},
        create: {
            email: 'teacher@itqan.com',
            name: 'Sheikh Ahmed',
            password: hashedPassword,
            role: 'TEACHER',
        },
    });
    const student = await prisma.user.upsert({
        where: { email: 'student@itqan.com' },
        update: {},
        create: {
            email: 'student@itqan.com',
            name: 'Ali Student',
            password: hashedPassword,
            role: 'STUDENT',
        },
    });
    const halaqa1 = await prisma.halaqa.create({
        data: {
            title: 'Surah Al-Baqarah Hifz Group',
            description: 'Complete memorization of Surah Al-Baqarah with Tajweed rules',
            teacherId: teacher.id,
            academyId: academy.id,
            type: 'GENERAL',
        },
    });
    const halaqa2 = await prisma.halaqa.create({
        data: {
            title: 'Juz Amma for Beginners',
            description: 'Learn and memorize the last Juz with proper pronunciation',
            teacherId: teacher.id,
            academyId: academy.id,
            type: 'GENERAL',
        },
    });
    const halaqa3 = await prisma.halaqa.create({
        data: {
            title: 'Tajweed Mastery',
            description: 'Advanced Tajweed rules and practice',
            teacherId: teacher.id,
            academyId: academy.id,
            type: 'PRIVATE',
        },
    });
    const halaqa4 = await prisma.halaqa.create({
        data: {
            title: 'Quran Recitation Circle',
            description: 'Weekly Quran recitation and discussion',
            teacherId: teacher.id,
            academyId: academy.id,
            type: 'GENERAL',
        },
    });
    await prisma.enrollment.create({
        data: {
            userId: student.id,
            halaqaId: halaqa1.id,
            status: 'ACTIVE',
        },
    });
    const session1 = await prisma.session.create({
        data: {
            halaqaId: halaqa1.id,
            date: new Date(Date.now() + 86400000),
            status: 'SCHEDULED',
        },
    });
    await prisma.session.create({
        data: {
            halaqaId: halaqa2.id,
            date: new Date(Date.now() + 172800000),
            status: 'SCHEDULED',
        },
    });
    await prisma.progress.create({
        data: {
            userId: student.id,
            juz: 1,
            page: 1,
            surah: 'Al-Fatiha',
            status: 'MEMORIZED',
            notes: 'Excellent recitation',
        },
    });
    await prisma.progress.create({
        data: {
            userId: student.id,
            juz: 30,
            page: 582,
            surah: 'An-Nas',
            status: 'MEMORIZED',
            notes: 'Perfect with Tajweed',
        },
    });
    console.log('✅ Seed data created successfully!');
    console.log('👤 Users:', { admin: admin.email, teacher: teacher.email, student: student.email });
    console.log('🏫 Academy:', academy.name);
    console.log('📚 Halaqas:', [halaqa1.title, halaqa2.title, halaqa3.title, halaqa4.title]);
    console.log('📅 Sessions:', session1.id);
    console.log('\n🔑 Login credentials: password123 for all users');
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map