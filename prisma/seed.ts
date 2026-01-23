import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash('password123', 10);

  console.log('🌱 Starting seed process...');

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

  console.log('👤 Admin created');

  // Create 3 Academies
  const academy1 = await prisma.academy.create({
    data: {
      name: 'Al-Azhar Academy',
      description: 'Premier Islamic academy focusing on Quran memorization and Islamic studies',
      status: 'ACTIVE',
      visibility: 'PUBLIC',
      contactEmail: 'info@alazhar.edu',
      contactPhone: '+1-555-0101',
      websiteUrl: 'https://alazhar.edu',
    },
  });

  const academy2 = await prisma.academy.create({
    data: {
      name: 'Madinah Institute',
      description: 'Traditional Islamic education with modern teaching methods',
      status: 'ACTIVE',
      visibility: 'PUBLIC',
      contactEmail: 'contact@madinah.org',
      contactPhone: '+1-555-0202',
      websiteUrl: 'https://madinah.org',
    },
  });

  const academy3 = await prisma.academy.create({
    data: {
      name: 'Noor Academy',
      description: 'Specialized in Tajweed and Quranic sciences for all ages',
      status: 'ACTIVE',
      visibility: 'PUBLIC',
      contactEmail: 'admin@nooracademy.com',
      contactPhone: '+1-555-0303',
      websiteUrl: 'https://nooracademy.com',
    },
  });

  console.log('🏫 3 Academies created');

  // Create Academy Settings
  await prisma.academySettings.upsert({
    where: { academyId: academy1.id },
    update: {},
    create: {
      academyId: academy1.id,
      enrollmentPolicy: 'OPEN',
      maxStudents: 500,
      maxTeachers: 50,
      allowPublicHalaqas: true,
      requireApprovalForHalaqas: false,
    },
  });

  await prisma.academySettings.upsert({
    where: { academyId: academy2.id },
    update: {},
    create: {
      academyId: academy2.id,
      enrollmentPolicy: 'APPROVAL_REQUIRED',
      maxStudents: 300,
      maxTeachers: 30,
      allowPublicHalaqas: true,
      requireApprovalForHalaqas: true,
    },
  });

  await prisma.academySettings.upsert({
    where: { academyId: academy3.id },
    update: {},
    create: {
      academyId: academy3.id,
      enrollmentPolicy: 'OPEN',
      maxStudents: 200,
      maxTeachers: 20,
      allowPublicHalaqas: true,
      requireApprovalForHalaqas: false,
    },
  });

  // Create Teachers for each academy
  const teachers: any[] = [];
  
  // Academy 1 Teachers
  const teacher1 = await prisma.user.upsert({
    where: { email: 'sheikh.ahmed@alazhar.edu' },
    update: {},
    create: {
      email: 'sheikh.ahmed@alazhar.edu',
      name: 'Sheikh Ahmed Al-Masri',
      password: hashedPassword,
      role: 'TEACHER',
    },
  });
  teachers.push(teacher1);

  const teacher2 = await prisma.user.upsert({
    where: { email: 'ustadh.omar@alazhar.edu' },
    update: {},
    create: {
      email: 'ustadh.omar@alazhar.edu',
      name: 'Ustadh Omar Hassan',
      password: hashedPassword,
      role: 'TEACHER',
    },
  });
  teachers.push(teacher2);

  // Academy 2 Teachers
  const teacher3 = await prisma.user.upsert({
    where: { email: 'dr.fatima@madinah.org' },
    update: {},
    create: {
      email: 'dr.fatima@madinah.org',
      name: 'Dr. Fatima Al-Zahra',
      password: hashedPassword,
      role: 'TEACHER',
    },
  });
  teachers.push(teacher3);

  const teacher4 = await prisma.user.upsert({
    where: { email: 'qari.yusuf@madinah.org' },
    update: {},
    create: {
      email: 'qari.yusuf@madinah.org',
      name: 'Qari Yusuf Al-Baghdadi',
      password: hashedPassword,
      role: 'TEACHER',
    },
  });
  teachers.push(teacher4);

  // Academy 3 Teachers
  const teacher5 = await prisma.user.upsert({
    where: { email: 'hafiz.ibrahim@nooracademy.com' },
    update: {},
    create: {
      email: 'hafiz.ibrahim@nooracademy.com',
      name: 'Hafiz Ibrahim Al-Shami',
      password: hashedPassword,
      role: 'TEACHER',
    },
  });
  teachers.push(teacher5);

  const teacher6 = await prisma.user.upsert({
    where: { email: 'ustadha.aisha@nooracademy.com' },
    update: {},
    create: {
      email: 'ustadha.aisha@nooracademy.com',
      name: 'Ustadha Aisha Al-Andalusi',
      password: hashedPassword,
      role: 'TEACHER',
    },
  });
  teachers.push(teacher6);

  console.log('👨‍🏫 6 Teachers created');

  // Create User Academy Roles for Teachers
  await prisma.userAcademyRole.create({
    data: { userId: teacher1.id, academyId: academy1.id, role: 'TEACHER', status: 'ACTIVE' }
  });
  await prisma.userAcademyRole.create({
    data: { userId: teacher2.id, academyId: academy1.id, role: 'TEACHER', status: 'ACTIVE' }
  });
  await prisma.userAcademyRole.create({
    data: { userId: teacher3.id, academyId: academy2.id, role: 'TEACHER', status: 'ACTIVE' }
  });
  await prisma.userAcademyRole.create({
    data: { userId: teacher4.id, academyId: academy2.id, role: 'TEACHER', status: 'ACTIVE' }
  });
  await prisma.userAcademyRole.create({
    data: { userId: teacher5.id, academyId: academy3.id, role: 'TEACHER', status: 'ACTIVE' }
  });
  await prisma.userAcademyRole.create({
    data: { userId: teacher6.id, academyId: academy3.id, role: 'TEACHER', status: 'ACTIVE' }
  });

  // Create Students for each academy
  const students: any[] = [];
  
  // Academy 1 Students
  for (let i = 1; i <= 8; i++) {
    const student = await prisma.user.upsert({
      where: { email: `student${i}@alazhar.edu` },
      update: {},
      create: {
        email: `student${i}@alazhar.edu`,
        name: `Student ${i} Al-Azhar`,
        password: hashedPassword,
        role: 'STUDENT',
      },
    });
    students.push({ user: student, academyId: academy1.id });
    
    await prisma.userAcademyRole.create({
      data: { userId: student.id, academyId: academy1.id, role: 'STUDENT', status: 'ACTIVE' }
    });
  }

  // Academy 2 Students
  for (let i = 1; i <= 6; i++) {
    const student = await prisma.user.upsert({
      where: { email: `learner${i}@madinah.org` },
      update: {},
      create: {
        email: `learner${i}@madinah.org`,
        name: `Learner ${i} Madinah`,
        password: hashedPassword,
        role: 'STUDENT',
      },
    });
    students.push({ user: student, academyId: academy2.id });
    
    await prisma.userAcademyRole.create({
      data: { userId: student.id, academyId: academy2.id, role: 'STUDENT', status: 'ACTIVE' }
    });
  }

  // Academy 3 Students
  for (let i = 1; i <= 5; i++) {
    const student = await prisma.user.upsert({
      where: { email: `pupil${i}@nooracademy.com` },
      update: {},
      create: {
        email: `pupil${i}@nooracademy.com`,
        name: `Pupil ${i} Noor`,
        password: hashedPassword,
        role: 'STUDENT',
      },
    });
    students.push({ user: student, academyId: academy3.id });
    
    await prisma.userAcademyRole.create({
      data: { userId: student.id, academyId: academy3.id, role: 'STUDENT', status: 'ACTIVE' }
    });
  }

  console.log('👨‍🎓 19 Students created');

  // Create Halaqas for each academy
  const halaqas: any[] = [];

  // Academy 1 Halaqas
  const halaqa1 = await prisma.halaqa.create({
    data: {
      title: 'Surah Al-Baqarah Hifz Group',
      description: 'Complete memorization of Surah Al-Baqarah with Tajweed rules',
      teacherId: teacher1.id,
      academyId: academy1.id,
      type: 'GENERAL',
    },
  });
  halaqas.push(halaqa1);

  const halaqa2 = await prisma.halaqa.create({
    data: {
      title: 'Juz Amma for Beginners',
      description: 'Learn and memorize the last Juz with proper pronunciation',
      teacherId: teacher2.id,
      academyId: academy1.id,
      type: 'GENERAL',
    },
  });
  halaqas.push(halaqa2);

  // Academy 2 Halaqas
  const halaqa3 = await prisma.halaqa.create({
    data: {
      title: 'Advanced Tajweed Mastery',
      description: 'Master the art of Quranic recitation with perfect Tajweed',
      teacherId: teacher3.id,
      academyId: academy2.id,
      type: 'GENERAL',
    },
  });
  halaqas.push(halaqa3);

  const halaqa4 = await prisma.halaqa.create({
    data: {
      title: 'Quranic Arabic Grammar',
      description: 'Understanding Quran through Arabic grammar and syntax',
      teacherId: teacher4.id,
      academyId: academy2.id,
      type: 'GENERAL',
    },
  });
  halaqas.push(halaqa4);

  // Academy 3 Halaqas
  const halaqa5 = await prisma.halaqa.create({
    data: {
      title: 'Complete Quran Memorization',
      description: 'Full Hifz program with systematic approach',
      teacherId: teacher5.id,
      academyId: academy3.id,
      type: 'GENERAL',
    },
  });
  halaqas.push(halaqa5);

  const halaqa6 = await prisma.halaqa.create({
    data: {
      title: 'Women\'s Quran Circle',
      description: 'Exclusive circle for sisters to learn Quran and Islamic studies',
      teacherId: teacher6.id,
      academyId: academy3.id,
      type: 'GENERAL',
    },
  });
  halaqas.push(halaqa6);

  console.log('📚 6 Halaqas created');

  // Enroll students in halaqas
  let enrollmentCount = 0;
  
  // Academy 1 enrollments
  const academy1Students = students.filter(s => s.academyId === academy1.id);
  for (let i = 0; i < 4; i++) {
    await prisma.enrollment.create({
      data: {
        userId: academy1Students[i].user.id,
        halaqaId: halaqa1.id,
        status: 'ACTIVE',
      },
    });
    enrollmentCount++;
  }
  
  for (let i = 4; i < 8; i++) {
    await prisma.enrollment.create({
      data: {
        userId: academy1Students[i].user.id,
        halaqaId: halaqa2.id,
        status: 'ACTIVE',
      },
    });
    enrollmentCount++;
  }

  // Academy 2 enrollments
  const academy2Students = students.filter(s => s.academyId === academy2.id);
  for (let i = 0; i < 3; i++) {
    await prisma.enrollment.create({
      data: {
        userId: academy2Students[i].user.id,
        halaqaId: halaqa3.id,
        status: 'ACTIVE',
      },
    });
    enrollmentCount++;
  }
  
  for (let i = 3; i < 6; i++) {
    await prisma.enrollment.create({
      data: {
        userId: academy2Students[i].user.id,
        halaqaId: halaqa4.id,
        status: 'ACTIVE',
      },
    });
    enrollmentCount++;
  }

  // Academy 3 enrollments
  const academy3Students = students.filter(s => s.academyId === academy3.id);
  for (let i = 0; i < 3; i++) {
    await prisma.enrollment.create({
      data: {
        userId: academy3Students[i].user.id,
        halaqaId: halaqa5.id,
        status: 'ACTIVE',
      },
    });
    enrollmentCount++;
  }
  
  for (let i = 2; i < 5; i++) {
    await prisma.enrollment.create({
      data: {
        userId: academy3Students[i].user.id,
        halaqaId: halaqa6.id,
        status: 'ACTIVE',
      },
    });
    enrollmentCount++;
  }

  console.log(`📝 ${enrollmentCount} Enrollments created`);

  // Create Sessions for halaqas
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let sessionCount = 0;
  
  // Create sessions for each halaqa
  for (const halaqa of halaqas) {
    // Today's session
    await prisma.session.create({
      data: {
        halaqaId: halaqa.id,
        date: new Date(today.getTime() + (14 + sessionCount) * 60 * 60 * 1000), // Staggered times
        status: 'SCHEDULED',
      },
    });
    
    // Tomorrow's session
    await prisma.session.create({
      data: {
        halaqaId: halaqa.id,
        date: new Date(today.getTime() + 86400000 + (10 + sessionCount) * 60 * 60 * 1000),
        status: 'SCHEDULED',
      },
    });
    
    // Past session
    await prisma.session.create({
      data: {
        halaqaId: halaqa.id,
        date: new Date(today.getTime() - 86400000 - sessionCount * 60 * 60 * 1000),
        status: 'COMPLETED',
      },
    });
    
    sessionCount++;
  }

  console.log(`📅 ${sessionCount * 3} Sessions created`);

  // Create some live sessions for demonstration
  await prisma.session.create({
    data: {
      halaqaId: halaqa1.id,
      date: new Date(now.getTime() - 30 * 60 * 1000), // Started 30 minutes ago
      status: 'LIVE',
    },
  });

  await prisma.session.create({
    data: {
      halaqaId: halaqa3.id,
      date: new Date(now.getTime() - 15 * 60 * 1000), // Started 15 minutes ago
      status: 'LIVE',
    },
  });

  console.log('🔴 2 Live sessions created');

  // Create Progress records
  let progressCount = 0;
  for (const studentData of students.slice(0, 10)) { // First 10 students
    await prisma.progress.create({
      data: {
        userId: studentData.user.id,
        juz: Math.floor(Math.random() * 30) + 1,
        page: Math.floor(Math.random() * 604) + 1,
        surah: ['Al-Fatiha', 'Al-Baqarah', 'Al-Mulk', 'Al-Qalam', 'Yasin'][Math.floor(Math.random() * 5)],
        status: ['MEMORIZED', 'REVIEWING', 'IN_PROGRESS'][Math.floor(Math.random() * 3)],
        notes: 'Good progress with consistent practice',
      },
    });
    progressCount++;
  }

  console.log(`📊 ${progressCount} Progress records created`);

  // Create Join Requests
  await prisma.joinRequest.create({
    data: {
      studentId: students[15].user.id,
      teacherId: teacher1.id,
      halaqaId: halaqa1.id,
      type: 'SPECIFIC_HALAQA',
      message: 'I would like to join the Al-Baqarah memorization group',
      status: 'PENDING',
    },
  });

  await prisma.joinRequest.create({
    data: {
      studentId: students[16].user.id,
      teacherId: teacher3.id,
      halaqaId: halaqa3.id,
      type: 'SPECIFIC_HALAQA',
      message: 'Please accept me in the advanced Tajweed class',
      status: 'PENDING',
    },
  });

  console.log('📝 2 Join requests created');

  console.log('\n✅ Comprehensive seed data created successfully!');
  console.log('\n📊 Summary:');
  console.log(`👤 Users: 1 Admin + 6 Teachers + 19 Students = 26 total`);
  console.log(`🏫 Academies: 3 (Al-Azhar Academy, Madinah Institute, Noor Academy)`);
  console.log(`📚 Halaqas: 6 (2 per academy)`);
  console.log(`📅 Sessions: ${sessionCount * 3 + 2} (including 2 live sessions)`);
  console.log(`📝 Enrollments: ${enrollmentCount}`);
  console.log(`📊 Progress Records: ${progressCount}`);
  console.log(`📝 Join Requests: 2 pending`);
  console.log('\n🔑 Login credentials: password123 for all users');
  console.log('\n📧 Sample login emails:');
  console.log('  Admin: admin@itqan.com');
  console.log('  Teachers: sheikh.ahmed@alazhar.edu, dr.fatima@madinah.org, hafiz.ibrahim@nooracademy.com');
  console.log('  Students: student1@alazhar.edu, learner1@madinah.org, pupil1@nooracademy.com');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
