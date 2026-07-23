import { studentData } from "../../studentData/students";
import Image from "next/image";

interface StudentID {
  params: Promise<{ id: string }>;
}

interface Student {
  id: number;
  name: string;
  studentPhotoURL?: string;
}

export default async function StudentPage({ params }: StudentID) {
  const { id } = await params;

  return (
    <main className="flex-1 flex  flex-col items-center justify-center py-2">
      <h1 className="text-4xl font-bold mb-4">Student Information</h1>

      {studentData
        .filter((student: Student) => student.id.toString() === id)
        .map((student: Student) => (
          <div
            key={student.id}
            className="flex flex-row bg-white shadow-md rounded-lg p-6 w-full max-w-lg gap-4 items-center justify-center"
          >
            <p className="text-lg text-gray-700 justify-center items-center">
              <p className="font-semibold">Student ID:</p> {id}
            </p>
            <p className="text-lg text-gray-700 ">
              <p className="font-semibold">Student Name:</p> {student.name}
            </p>

            {student.studentPhotoURL && (
              <div className="">
                <Image
                  src={student.studentPhotoURL}
                  alt={student.name}
                  width={200}
                  height={200}
                  className="rounded-full object-cover"
                />
              </div>
            )}
          </div>
        ))}
    </main>
  );
}
