import Link from "next/link";

export default function HomePage() {
  return (
    <section className="bg-teal-800 px-6 py-24 text-center text-white">
      <h1 className="text-4xl font-bold md:text-6xl">
        Learn Today: Build Tomorrow
      </h1>

      <p className="mt-4 text-lg">
        Start your journey to becoming a skilled developer today.
      </p>

      <Link
        href="/courses"
        className="rounded-lg bg-white px-4 py-2 font-bold text-teal-800 hover:bg-teal-200"
      >
        Explore Courses
      </Link>
    </section>
  );
}