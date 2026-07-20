interface Student {
  params: Promise<{ id: string; name: string }>;
}

export default async function StudentPage({ params }: Student) {
  const { id, name } = await params;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-4xl font-bold mb-4">Student Information Portal</h1>
      <p className="text-lg text-gray-600 mb-8">
        Welcome to the Student Information Portal. Here you can find information
        about students, their grades, and more.
      </p>
      <div className="bg-white shadow-md rounded-lg p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">Student Details</h2>
        <p className="text-lg text-gray-700 mb-2">
          <span className="font-semibold">Student ID:</span> {id}
        </p>
        <p className="text-lg text-gray-700 mb-2">
          <span className="font-semibold">Student Name:</span> {name}
        </p>
      </div>
    </div>
  );
}
