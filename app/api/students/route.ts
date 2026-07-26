import { prisma } from "@/lib/prisma";
import { Prisma } from "@/generated/prisma/client";
import { NextResponse } from "next/server";

export async function GET() {
  const students = await prisma.student.findMany({ orderBy: { id: "asc" } });

  return NextResponse.json(students);
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const { studentId, firstName, lastName, email } = body ?? {};

  if (!studentId || !firstName || !lastName || !email) {
    return NextResponse.json(
      { error: "studentId, firstName, lastName and email are required" },
      { status: 400 }
    );
  }

  try {
    const student = await prisma.student.create({
      data: { studentId, firstName, lastName, email },
    });
    return NextResponse.json(student, { status: 201 });
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002") {
      return NextResponse.json(
        { error: "A student with that studentId or email already exists" },
        { status: 409 }
      );
    }
    throw e;
  }
}
