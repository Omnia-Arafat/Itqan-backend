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

  // Create Student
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

  // Enroll student in first halaqa
  await prisma.enrollment.create({
    data: {
      userId: student.id,
      halaqaId: halaqa1.id,
      status: 'ACTIVE',
    },
  });

  // Create Sessions for halaqas
  const session1 = await prisma.session.create({
    data: {
      halaqaId: halaqa1.id,
      date: new Date(Date.now() + 86400000), // Tomorrow
      status: 'SCHEDULED',
    },
  });

  await prisma.session.create({
    data: {
      halaqaId: halaqa2.id,
      date: new Date(Date.now() + 172800000), // 2 days from now
      status: 'SCHEDULED',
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
