import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-16">
      <div className="mx-auto max-w-5xl">

        {/* Introduction */}
        <section className="rounded-2xl bg-slate-900 px-8 py-16 text-center text-white">
          <p className="mb-4 font-semibold text-teal-400">
            GET TO KNOW US
          </p>

          <h1 className="text-4xl font-bold md:text-5xl">
            About Afghan Geeks
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            Afghan Geeks is a learning platform focused on programming
            and web development. We aim to help learners develop
            useful technology skills and explore new opportunities.
          </p>
        </section>

        {/* Mission */}
        <section className="mt-12 rounded-2xl bg-white p-8 shadow-sm md:p-12">
          <h2 className="text-3xl font-bold text-slate-900">
            Our Mission
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            Our mission is to make technology education more accessible
            and encourage learners to improve their skills through
            continuous learning and practical experience.
          </p>
        </section>

        {/* What We Offer */}
        <section className="mt-12">
          <h2 className="mb-8 text-center text-3xl font-bold text-slate-900">
            What We Offer
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-7">
              <h3 className="text-xl font-bold text-teal-800">
                Programming Courses
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                Explore courses in JavaScript, React, CSS, and TypeScript.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-7">
              <h3 className="text-xl font-bold text-teal-800">
                Practical Learning
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                Develop your knowledge by learning programming concepts
                and practicing useful skills.
              </p>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="mt-12 rounded-2xl bg-teal-800 px-8 py-12 text-center text-white">
          <h2 className="text-2xl font-bold">
            Start Your Learning Journey
          </h2>

          <p className="mt-3 text-teal-100">
            Explore our courses and take your first step into technology.
          </p>

          <Link
            href="/courses"
            className="mt-6 inline-block rounded-lg bg-white px-6 py-3 font-bold text-teal-800 transition hover:bg-teal-100"
          >
            Explore Courses
          </Link>
        </section>

      </div>
    </main>
  );
}