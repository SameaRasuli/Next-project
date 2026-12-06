import "./globals.css";
import type { ReactNode } from "react";
import Link from "next/link";
import Navbar from "@/src/components/Navbar";
import { courses } from "@/src/data/courses";

type LayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: LayoutProps) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col" suppressHydrationWarning>
        <Navbar />

        <main className="flex-1">
          {children}
        </main>

        <footer className="mt-auto bg-slate-900 px-6 py-10 text-white">
          <div className="mx-auto max-w-6xl">
            <h2 className="mb-3 text-2xl font-bold">
              Afghan Geeks
            </h2>

            <p className="mb-6 text-slate-300">
              Learn Today: Build Tomorrow.
            </p>

            <nav className="flex flex-wrap gap-5">
              <Link href="/" className="transition hover:text-teal-400">
                Home
              </Link>

              <Link href="/courses" className="transition hover:text-teal-400">
                Courses
              </Link>

              <Link href="/about" className="transition hover:text-teal-400">
                About
              </Link>

              {courses.map((course) => (
                <Link
                  key={course.id}
                  href={`/courses/${course.slug}`}
                  className="transition hover:text-teal-400"
                >
                  {course.title}
                </Link>
              ))}
            </nav>

            <hr className="my-6 border-slate-700" />

            <p className="text-center text-sm text-slate-400">
              © 2026 Afghan Geeks. All rights reserved.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}