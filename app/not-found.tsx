import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col items-center justify-center gap-6 px-6 text-center">
      <div className="rounded-3xl border border-slate-800/60 bg-slate-950/80 p-10">
        <p className="text-xs uppercase tracking-[0.4em] text-slate-500">404</p>
        <h1 className="mt-4 text-4xl font-semibold text-slate-50">Module not in this universe</h1>
        <p className="mt-3 text-sm text-slate-300">
          The module you&apos;re searching for doesn&apos;t exist yet. Explore the main curriculum to continue your journey.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-400"
        >
          Return to course overview
        </Link>
      </div>
    </main>
  );
}
