import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Student Information Portal",
  description:
    "A student information portal built with Next.js 13, TypeScript, Tailwind CSS, and Prisma.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="h-16 bg-blue-600 text-white w-full py-4 px-8 ">
          <nav className="flex items-center justify-between">
            <h1 className="text-3xl font-bold">Student Information Portal</h1>
            <Link href="/" className="text-white hover:underline mt-2 block">
              HOME
            </Link>
            <Link
              href="/about"
              className="text-white hover:underline mt-2 block"
            >
              ABOUT
            </Link>
            <Link
              href="/students"
              className="text-white hover:underline mt-2 block"
            >
              STUDENTS
            </Link>
            <Link
              href="/contact"
              className="text-white hover:underline mt-2 block"
            >
              CONTACT
            </Link>
          </nav>
        </header>

        {children}
      </body>
    </html>
  );
}
