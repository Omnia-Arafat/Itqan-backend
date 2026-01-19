import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash('password123', 10);

  // Create Admin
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

  // Create Academy
  const academy = await prisma.academy.create({
    data: {
      name: 'Al-Azhar Academy',
    },
  });

  // Create Teacher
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

  // Create Students
  const student = await prisma.user.upsert({
    where: { email: 'student@itqan.com' },
    update: {},
    create: {
      email: 'student@itqan.com',
      name: 'Ali Student',
      password: hashedPassword,
      role: 'STUDENT',
      academyId: academy.id,
    },
  });

  const student2 = await prisma.user.upsert({
    where: { email: 'ahmed@itqan.com' },
    update: {},
    create: {
      email: 'ahmed@itqan.com',
      name: 'Ahmed Mohamed',
      password: hashedPassword,
      role: 'STUDENT',
      academyId: academy.id,
    },
  });

  const student3 = await prisma.user.upsert({
    where: { email: 'omar@itqan.com' },
    update: {},
    create: {
      email: 'omar@itqan.com',
      name: 'Omar Ali',
      password: hashedPassword,
      role: 'STUDENT',
      academyId: academy.id,
    },
  });

  // Create multiple Halaqas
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

  // Enroll students in halaqas
  await prisma.enrollment.create({
    data: {
      userId: student.id,
      halaqaId: halaqa1.id,
      status: 'ACTIVE',
    },
  });

  await prisma.enrollment.create({
    data: {
      userId: student2.id,
      halaqaId: halaqa1.id,
      status: 'ACTIVE',
    },
  });

  await prisma.enrollment.create({
    data: {
      userId: student3.id,
      halaqaId: halaqa2.id,
      status: 'ACTIVE',
    },
  });

  // Create Sessions for halaqas
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  
  // Today's sessions
  const session1 = await prisma.session.create({
    data: {
      halaqaId: halaqa1.id,
      date: new Date(today.getTime() + 14 * 60 * 60 * 1000), // Today 2 PM
      status: 'SCHEDULED',
    },
  });

  const session2 = await prisma.session.create({
    data: {
      halaqaId: halaqa2.id,
      date: new Date(today.getTime() + 16 * 60 * 60 * 1000), // Today 4 PM
      status: 'SCHEDULED',
    },
  });

  // Tomorrow's session
  await prisma.session.create({
    data: {
      halaqaId: halaqa3.id,
      date: new Date(today.getTime() + 86400000 + 10 * 60 * 60 * 1000), // Tomorrow 10 AM
      status: 'SCHEDULED',
    },
  });

  // Upcoming sessions
  await prisma.session.create({
    data: {
      halaqaId: halaqa4.id,
      date: new Date(today.getTime() + 172800000 + 15 * 60 * 60 * 1000), // 2 days from now 3 PM
      status: 'SCHEDULED',
    },
  });

  // Past completed session
  await prisma.session.create({
    data: {
      halaqaId: halaqa1.id,
      date: new Date(today.getTime() - 86400000), // Yesterday
      status: 'COMPLETED',
    },
  });

  // Create Progress records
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
      userId: student2.id,
      juz: 30,
      page: 582,
      surah: 'Al-Mulk',
      status: 'MEMORIZED',
      notes: 'Perfect with Tajweed',
    },
  });

  await prisma.progress.create({
    data: {
      userId: student3.id,
      juz: 29,
      page: 550,
      surah: 'Al-Qalam',
      status: 'REVIEWING',
      notes: 'Needs more practice with Tajweed',
    },
  });

  // Create Join Requests
  await prisma.joinRequest.create({
    data: {
      studentId: student3.id,
      teacherId: teacher.id,
      halaqaId: halaqa3.id,
      type: 'SPECIFIC_HALAQA',
      message: 'I would like to improve my Tajweed skills',
      status: 'PENDING',
    },
  });

  console.log('✅ Seed data created successfully!');
  console.log('👤 Users:', { admin: admin.email, teacher: teacher.email, students: [student.email, student2.email, student3.email] });
  console.log('🏫 Academy:', academy.name);
  console.log('📚 Halaqas:', [halaqa1.title, halaqa2.title, halaqa3.title, halaqa4.title]);
  console.log('📅 Sessions: 5 sessions created (2 today, 3 upcoming)');
  console.log('📊 Progress: 3 progress records');
  console.log('📝 Join Requests: 1 pending request');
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
