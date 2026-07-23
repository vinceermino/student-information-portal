import Link from "next/link";
import { studentData } from "../students/studentData/students";

export default function StudentPage() {
  return (
    <main className="flex-1 flex flex-col items-center justify-center py-2">
      <h1 className="text-4xl font-bold mb-4">Student Information Portal</h1>
      <p className="text-lg text-gray-600 mb-8">
        Find information about your students here.
      </p>

      <ol>
        {studentData.map((student) => (
          <li key={student.id}>
            <Link href={`/students/profile/${student.id}`}>{student.name}</Link>
          </li>
        ))}
      </ol>
    </main>
  );
}
