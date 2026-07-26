import { prisma } from "@/lib/prisma";
import { Prisma } from "@/generated/prisma/client";
import { NextResponse } from "next/server";

interface RouteParams {
  params: Promise<{ id: string }>;
}

async function parseId(params: RouteParams["params"]) {
  const { id } = await params;
  const numericId = Number(id);
  return Number.isInteger(numericId) ? numericId : null;
}

export async function GET(_request: Request, { params }: RouteParams) {
  const id = await parseId(params);
  if (id === null) {
    return NextResponse.json({ error: "id must be an integer" }, { status: 400 });
  }

  const student = await prisma.student.findUnique({ where: { id } });
  if (!student) {
    return NextResponse.json({ error: "Student not found" }, { status: 404 });
  }

  return NextResponse.json(student);
}

export async function PATCH(request: Request, { params }: RouteParams) {
  const id = await parseId(params);
  if (id === null) {
    return NextResponse.json({ error: "id must be an integer" }, { status: 400 });
  }

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Request body must be JSON" }, { status: 400 });
  }

  const { studentId, firstName, lastName, email } = body;
  const data = Object.fromEntries(
    Object.entries({ studentId, firstName, lastName, email }).filter(
      ([, value]) => typeof value === "string" && value.length > 0
    )
  );

  if (Object.keys(data).length === 0) {
    return NextResponse.json(
      { error: "Provide at least one of studentId, firstName, lastName, email" },
      { status: 400 }
    );
  }

  try {
    const student = await prisma.student.update({ where: { id }, data });
    return NextResponse.json(student);
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError) {
      if (e.code === "P2025") {
        return NextResponse.json({ error: "Student not found" }, { status: 404 });
      }
      if (e.code === "P2002") {
        return NextResponse.json(
          { error: "A student with that studentId or email already exists" },
          { status: 409 }
        );
      }
    }
    throw e;
  }
}

export async function DELETE(_request: Request, { params }: RouteParams) {
  const id = await parseId(params);
  if (id === null) {
    return NextResponse.json({ error: "id must be an integer" }, { status: 400 });
  }

  try {
    await prisma.student.delete({ where: { id } });
    return new NextResponse(null, { status: 204 });
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2025") {
      return NextResponse.json({ error: "Student not found" }, { status: 404 });
    }
    throw e;
  }
}
