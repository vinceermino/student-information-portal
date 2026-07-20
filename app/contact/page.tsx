export default function ContactPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
      <p className="text-lg text-gray-600 mb-8">
        If you have any questions or need assistance, please feel free to reach
        out to us.
      </p>
      <div className="bg-white shadow-md rounded-lg p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">Contact Information</h2>
        <p className="text-lg text-gray-700 mb-2">
          <span className="font-semibold">Email:</span> contact@university.edu
        </p>
        <p className="text-lg text-gray-700 mb-2">
          <span className="font-semibold">Phone:</span> (123) 456-7890
        </p>
      </div>
    </div>
  );
}
