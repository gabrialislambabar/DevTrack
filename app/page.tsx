export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6 py-24">
      <section className="mx-auto max-w-2xl text-center">
        {/* Heading */}
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Track everything that matters in one dashboard
        </h1>

        {/* Paragraph */}
        <p className="mt-6 text-lg leading-8 text-slate-600">
          Monitor live metrics, manage daily workflows, and spot key trends at a
          glance—all from a single, distraction-free workspace built to keep you
          moving forward.
        </p>

        {/* Question before action */}
        <div className="mt-10 flex flex-col items-center gap-4">
          <p className="text-sm font-medium text-slate-700">
            Ready to take control of your data?
          </p>

          {/* Action button */}
          <a
            href="/dashboard"
            className="rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            Open Dashboard
          </a>
        </div>
      </section>
    </main>
  );
}
