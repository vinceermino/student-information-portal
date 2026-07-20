import Link from "next/link";

export default function StudentPage() {
  const students = [
    { id: 1, name: "Juan Perez" },
    { id: 2, name: "Maria Garcia" },
    { id: 3, name: "Luis Rodriguez" },
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-4xl font-bold mb-4">Student Information Portal</h1>
      <p className="text-lg text-gray-600 mb-8">
        Welcome to the Student Information Portal. Here you can find information
        about students, their grades, and more.
      </p>

      <ol>
        <li>
          <Link href={`/students/profile/${students[0].id}`}>
            {students[0].name}
          </Link>
        </li>
        <li>
          <Link href={`/students/profile/${students[1].id}`}>
            {students[1].name}
          </Link>
        </li>
        <li>
          <Link href={`/students/profile/${students[2].id}`}>
            {students[2].name}
          </Link>
        </li>
      </ol>
    </div>
  );
}
