"use server";

import { prisma } from "@/lib/prisma";
import { Prisma } from "@/generated/prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

function isDuplicateError(e: unknown) {
  return e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002";
}

export async function createStudent(formData: FormData) {
  const data = {
    studentId: String(formData.get("studentId") ?? "").trim(),
    firstName: String(formData.get("firstName") ?? "").trim(),
    lastName: String(formData.get("lastName") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
  };

  if (!data.studentId || !data.firstName || !data.lastName || !data.email) {
    redirect("/students?error=missing");
  }

  let failed = false;
  try {
    await prisma.student.create({ data });
  } catch (e) {
    if (!isDuplicateError(e)) throw e;
    failed = true;
  }

  if (failed) redirect("/students?error=duplicate");

  revalidatePath("/students");
  redirect("/students");
}

export async function updateStudent(id: number, formData: FormData) {
  const data = {
    studentId: String(formData.get("studentId") ?? "").trim(),
    firstName: String(formData.get("firstName") ?? "").trim(),
    lastName: String(formData.get("lastName") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
  };

  if (!data.studentId || !data.firstName || !data.lastName || !data.email) {
    redirect(`/students/profile/${id}?error=missing`);
  }

  let failed = false;
  try {
    await prisma.student.update({ where: { id }, data });
  } catch (e) {
    if (!isDuplicateError(e)) throw e;
    failed = true;
  }

  if (failed) redirect(`/students/profile/${id}?error=duplicate`);

  revalidatePath("/students");
  revalidatePath(`/students/profile/${id}`);
  redirect(`/students/profile/${id}?saved=1`);
}

export async function deleteStudent(id: number) {
  await prisma.student.delete({ where: { id } });

  revalidatePath("/students");
  redirect("/students");
}
