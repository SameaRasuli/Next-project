import { notFound } from "next/navigation";
import Link from "next/link";
import { courses } from "@/src/data/courses";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function CoursePage({ params }: Props) {
  const { slug } = await params;

  const course = courses.find((course) => course.slug === slug);

  if (!course) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-16">
      <div className="mx-auto max-w-3xl rounded-2xl bg-white p-8 shadow-sm md:p-12">
        <Link
          href="/courses"
          className="font-medium text-teal-700 hover:text-teal-900"
        >
          ← Back to Courses
        </Link>

        <div className="mt-10">
          <span className="rounded-full bg-teal-100 px-4 py-2 text-sm font-semibold text-teal-800">
            Afghan Geeks Course
          </span>

          <h1 className="mt-6 text-4xl font-bold text-slate-900">
            {course.title}
          </h1>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            Start learning {course.title} and develop your programming
            and web development skills.
          </p>

          <div className="mt-8 rounded-xl bg-slate-50 p-6">
            <p className="font-semibold text-slate-800">
              Course Duration
            </p>

            <p className="mt-2 text-slate-600">
              {course.duration}
            </p>
          </div>

          <Link
            href="/courses"
            className="mt-8 inline-block rounded-lg bg-teal-800 px-6 py-3 font-semibold text-white transition hover:bg-teal-700"
          >
            Explore Other Courses
          </Link>
        </div>
      </div>
    </main>
  );
}