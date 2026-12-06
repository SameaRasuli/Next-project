import Link from "next/link";

export default function HomePage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="bg-slate-900 px-6 py-24 text-center text-white">
        <div className="mx-auto max-w-4xl">
          <p className="mb-4 font-semibold text-teal-400">
            WELCOME TO AFGHAN GEEKS
          </p>

          <h1 className="text-4xl font-bold leading-tight md:text-6xl">
            Learn Today.
            <span className="text-teal-400"> Build Tomorrow.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Start your journey into the world of programming.
            Learn new skills, build projects, and create your future.
          </p>

          <Link
            href="/courses"
            className="mt-8 inline-block rounded-lg bg-teal-500 px-7 py-3 font-bold text-slate-900 transition hover:bg-teal-400"
          >
            Explore Courses →
          </Link>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="text-3xl font-bold text-slate-900">
            Why Choose Afghan Geeks?
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-600">
            Afghan Geeks helps students learn programming and web
            development through accessible courses and practical learning.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-slate-50 px-6 py-16">
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-3">
          <div className="rounded-xl bg-white p-7 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900">
              Learn Programming
            </h3>
            <p className="mt-3 leading-7 text-slate-600">
              Discover programming languages and modern technologies.
            </p>
          </div>

          <div className="rounded-xl bg-white p-7 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900">
              Build Projects
            </h3>
            <p className="mt-3 leading-7 text-slate-600">
              Practice what you learn and improve your coding skills.
            </p>
          </div>

          <div className="rounded-xl bg-white p-7 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900">
              Grow Your Future
            </h3>
            <p className="mt-3 leading-7 text-slate-600">
              Develop useful skills for your future career.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}