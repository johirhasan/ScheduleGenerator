import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const { teacher, batch, course, room } = await req.json();

    // Teacher
    const createdTeacher = await prisma.teacher.create({
      data: {
        name: teacher.name,
        shortName: teacher.shortName,
        designation: teacher.designation,
        department: teacher.department,
        contact: teacher.contact,
        weeklyLoad: teacher.weeklyLoad ? Number(teacher.weeklyLoad) : null,
        dailyLoad: teacher.dailyLoad ? Number(teacher.dailyLoad) : null,
      },
    });

    // Batch
    const createdBatch = await prisma.batch.create({
      data: {
        name: batch.name,
        size: Number(batch.size),
      },
    });

    // Course
    const createdCourse = await prisma.course.create({
      data: {
        code: course.code,
        title: course.title,
        credit: Number(course.credit),
        semester: Number(course.semester),
        type: course.type,
      },
    });

    // Room
    const createdRoom = await prisma.room.create({
      data: {
        number: room.number,
        capacity: Number(room.capacity),
        type: room.type,
      },
    });

    return NextResponse.json({
      message: "All data created successfully",
      teacher: createdTeacher,
      batch: createdBatch,
      course: createdCourse,
      room: createdRoom,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
