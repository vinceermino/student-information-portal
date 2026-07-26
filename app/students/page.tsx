import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { createStudent, deleteStudent } from "@/lib/actions";

interface StudentsPageProps {
  searchParams: Promise<{ error?: string }>;
}

const inputStyles =
  "border border-gray-300 dark:border-neutral-600 rounded px-2 py-1 bg-white dark:bg-neutral-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-neutral-500";

export default async function StudentPage({ searchParams }: StudentsPageProps) {
  const { error } = await searchParams;
  const students = await prisma.student.findMany({ orderBy: { id: "asc" } });

  return (
    <main className="flex-1 flex flex-col items-center py-8 overflow-hidden">
      <h1 className="text-4xl font-bold mb-2">Student Information Portal</h1>
      <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
        Find information about your students here.
      </p>

      <form
        action={createStudent}
        className="flex flex-wrap gap-2 items-end mb-4 bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-700 shadow-md rounded-lg p-4"
      >
        <input
          name="studentId"
          placeholder="Student ID (e.g. 2026-0021)"
          required
          className={inputStyles}
        />
        <input
          name="firstName"
          placeholder="First name"
          required
          className={inputStyles}
        />
        <input
          name="lastName"
          placeholder="Last name"
          required
          className={inputStyles}
        />
        <input
          name="email"
          type="email"
          placeholder="Email"
          required
          className={inputStyles}
        />
        <button
          type="submit"
          className="bg-blue-600 text-white rounded px-4 py-1 hover:bg-blue-700"
        >
          Add student
        </button>
      </form>

      {error === "duplicate" && (
        <p className="text-red-600 dark:text-red-400 mb-2">
          A student with that student ID or email already exists.
        </p>
      )}
      {error === "missing" && (
        <p className="text-red-600 dark:text-red-400 mb-2">
          All fields are required.
        </p>
      )}

      <ol className="overflow-y-auto w-full max-w-2xl divide-y divide-gray-200 dark:divide-neutral-800">
        {students.map((student) => (
          <li
            key={student.id}
            className="flex items-center justify-between gap-4 px-4 py-2"
          >
            <Link
              href={`/students/profile/${student.id}`}
              className="hover:underline"
            >
              <span className="text-gray-500 dark:text-gray-400 mr-2">
                {student.studentId}
              </span>
              {student.firstName} {student.lastName}
            </Link>
            <form action={deleteStudent.bind(null, student.id)}>
              <button
                type="submit"
                className="text-red-600 dark:text-red-400 hover:underline text-sm"
              >
                Delete
              </button>
            </form>
          </li>
        ))}
      </ol>
    </main>
  );
}
