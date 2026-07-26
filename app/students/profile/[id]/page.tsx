import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { deleteStudent, updateStudent } from "@/lib/actions";

interface StudentProfileProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string; saved?: string }>;
}

const inputStyles =
  "border border-gray-300 dark:border-neutral-600 rounded px-2 py-1 bg-white dark:bg-neutral-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-neutral-500";

export default async function StudentPage({
  params,
  searchParams,
}: StudentProfileProps) {
  const { id } = await params;
  const { error, saved } = await searchParams;

  const numericId = Number(id);
  if (!Number.isInteger(numericId)) notFound();

  const student = await prisma.student.findUnique({
    where: { id: numericId },
  });
  if (!student) notFound();

  return (
    <main className="flex-1 flex flex-col items-center justify-center py-2 gap-4">
      <h1 className="text-4xl font-bold">Student Information</h1>

      {saved && (
        <p className="text-green-600 dark:text-green-400">Changes saved.</p>
      )}
      {error === "duplicate" && (
        <p className="text-red-600 dark:text-red-400">
          A student with that student ID or email already exists.
        </p>
      )}
      {error === "missing" && (
        <p className="text-red-600 dark:text-red-400">
          All fields are required.
        </p>
      )}

      <div className="bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-700 shadow-md rounded-lg p-6 w-full max-w-lg">
        <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-gray-700 dark:text-gray-200 mb-6">
          <dt className="font-semibold">Student ID</dt>
          <dd>{student.studentId}</dd>
          <dt className="font-semibold">Name</dt>
          <dd>
            {student.firstName} {student.lastName}
          </dd>
          <dt className="font-semibold">Email</dt>
          <dd>{student.email}</dd>
          <dt className="font-semibold">Enrolled</dt>
          <dd>{student.createdAt.toLocaleDateString()}</dd>
        </dl>

        <h2 className="font-semibold text-gray-800 dark:text-gray-100 mb-2">
          Edit student
        </h2>
        <form
          action={updateStudent.bind(null, student.id)}
          className="grid grid-cols-2 gap-2"
        >
          <input
            name="studentId"
            defaultValue={student.studentId}
            required
            className={inputStyles}
          />
          <input
            name="email"
            type="email"
            defaultValue={student.email}
            required
            className={inputStyles}
          />
          <input
            name="firstName"
            defaultValue={student.firstName}
            required
            className={inputStyles}
          />
          <input
            name="lastName"
            defaultValue={student.lastName}
            required
            className={inputStyles}
          />
          <button
            type="submit"
            className="col-span-2 bg-blue-600 text-white rounded px-4 py-1 hover:bg-blue-700"
          >
            Save changes
          </button>
        </form>

        <form action={deleteStudent.bind(null, student.id)} className="mt-2">
          <button
            type="submit"
            className="w-full border border-red-600 dark:border-red-400 text-red-600 dark:text-red-400 rounded px-4 py-1 hover:bg-red-50 dark:hover:bg-red-950"
          >
            Delete student
          </button>
        </form>
      </div>

      <Link
        href="/students"
        className="text-blue-600 dark:text-blue-400 hover:underline"
      >
        ← Back to students
      </Link>
    </main>
  );
}
