const { PrismaClient } = require ("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting seed...");

  // ---------- TEACHERS ----------
  const t1 = await prisma.teacher.create({
    data: {
      name: "Dr. Rahman",
      shortName: "RAH",
      designation: "Professor",
      department: "CSE",
      weeklyLoad: 12,
      dailyLoad: 3,
      contact: "01711111111",
    },
  });

  const t2 = await prisma.teacher.create({
    data: {
      name: "Ms. Aisha",
      shortName: "AIS",
      designation: "Lecturer",
      department: "CSE",
      weeklyLoad: 10,
      dailyLoad: 2,
      contact: "01722222222",
    },
  });

  // ---------- ROOMS ----------
  const room1 = await prisma.room.create({
    data: {
      number: "C-101",
      capacity: 40,
      type: "CLASSROOM",
    },
  });

  const room2 = await prisma.room.create({
    data: {
      number: "LAB-5",
      capacity: 30,
      type: "LAB",
    },
  });

  // ---------- COURSES ----------
  const c1 = await prisma.course.create({
    data: {
      code: "CSE101",
      title: "Introduction to Programming",
      credit: 3,
      semester: 1,
      type: "THEORY",
    },
  });

  const c2 = await prisma.course.create({
    data: {
      code: "CSE102",
      title: "Programming Lab",
      credit: 1.5,
      semester: 1,
      type: "LAB",
    },
  });

  // ---------- BATCH ----------
  const batch2023 = await prisma.batch.create({
    data: {
      name: "Batch-2023",
      size: 60,
    },
  });

  // ---------- BATCH GROUPS ----------
  const bgA = await prisma.batchGroup.create({
    data: {
      name: "A",
      size: 30,
      batchId: batch2023.id,
    },
  });

  const bgB = await prisma.batchGroup.create({
    data: {
      name: "B",
      size: 30,
      batchId: batch2023.id,
    },
  });

  // ---------- BATCH × COURSE (BatchCourse) ----------
  const bc1 = await prisma.batchCourse.create({
    data: {
      batchId: batch2023.id,
      courseId: c1.id,
      requiresLab: false,
      groupCount: 1,
    },
  });

  const bc2 = await prisma.batchCourse.create({
    data: {
      batchId: batch2023.id,
      courseId: c2.id,
      requiresLab: true,
      groupCount: 2,
    },
  });

  // ---------- LAB GROUPS ----------
  const lgA = await prisma.labGroup.create({
    data: {
      batchCourseId: bc2.id,
      name: "Group A",
      size: 30,
    },
  });

  const lgB = await prisma.labGroup.create({
    data: {
      batchCourseId: bc2.id,
      name: "Group B",
      size: 30,
    },
  });

  // ---------- COURSE ASSIGNMENTS ----------
  await prisma.courseAssignment.createMany({
    data: [
      { teacherId: t1.id, courseId: c1.id },
      { teacherId: t2.id, courseId: c2.id },
    ],
  });

  // ---------- SCHEDULE ----------
  await prisma.schedule.createMany({
    data: [
      {
        day: "SUN",
        startTime: "10:00",
        endTime: "11:00",
        teacherId: t1.id,
        roomId: room1.id,
        courseId: c1.id,
        batchId: batch2023.id,
        groupId: null,
      },
      {
        day: "MON",
        startTime: "02:00",
        endTime: "04:00",
        teacherId: t2.id,
        roomId: room2.id,
        courseId: c2.id,
        batchId: batch2023.id,
        groupId: bgA.id,
      },
    ],
  });

  console.log("🌱 Seeding done!");
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });
