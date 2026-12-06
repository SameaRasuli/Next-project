
import Link from "next/link";
import { courses } from "@/src/data/courses";
import FavoriteButton from "@/src/components/FavoriteButton";
import InstructorList from "@/src/components/instructorList";

export default function CoursePage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <InstructorList />

      <h1 className="mb-8 mt-10 text-3xl font-bold">
        Explore Our Courses
      </h1>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => (
          <article
            key={course.id}
            className="rounded-lg border p-6 transition duration-200 hover:-translate-y-1 hover:shadow-lg"
          >
            <h2 className="text-xl font-bold">
              {course.title}
            </h2>

            <p className="mt-3 text-gray-600">
              Duration: {course.duration}
            </p>

            <div className="mt-5 flex items-center justify-between">
              <Link
                href={`/courses/${course.slug}`}
                className="rounded-lg bg-teal-800 px-4 py-2 font-semibold text-white transition hover:bg-teal-700"
              >
                View Course
              </Link>

              <FavoriteButton courseId={course.id} />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
