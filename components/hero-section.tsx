import Link from "next/link";
import { Rocket, Sparkles, Zap } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-10 shadow-2xl">
      <div className="absolute inset-0 opacity-40" style={{ backgroundImage: "radial-gradient(circle at top, rgba(76, 100, 255, 0.25), transparent 60%)" }} />
      <div className="relative z-10 grid gap-10 lg:grid-cols-[1.5fr,1fr]">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-700/60 bg-slate-900/50 px-4 py-1 text-sm text-slate-300">
            <Sparkles className="h-4 w-4 text-primary-400" />
            Zero-to-hero generative AI curriculum
          </div>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl lg:text-6xl">
            Build, ship, and lead with Generative AI
          </h1>
          <p className="max-w-2xl text-lg text-slate-300">
            Master prompting, product design, evaluation, and leadership through immersive labs, interactive simulators, and a capstone project that is ready for stakeholders.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="#modules"
              className="group inline-flex items-center gap-2 rounded-full bg-primary-500 px-5 py-3 text-base font-medium text-white shadow-lg shadow-primary-500/30 transition hover:bg-primary-400"
            >
              <Rocket className="h-5 w-5 transition group-hover:translate-x-0.5" />
              Start the journey
            </Link>
            <Link
              href="#playground"
              className="inline-flex items-center gap-2 rounded-full border border-slate-700 px-5 py-3 text-base font-medium text-slate-200 transition hover:border-primary-400 hover:text-primary-100"
            >
              <Zap className="h-5 w-5" />
              Try the prompt dojo
            </Link>
          </div>
        </div>
        <div className="flex flex-col gap-4 rounded-2xl border border-slate-800/60 bg-slate-950/70 p-6 text-sm text-slate-300">
          <div className="rounded-xl border border-slate-800/80 bg-slate-900/70 p-4">
            <div className="text-xs uppercase tracking-wide text-slate-400">What you&apos;ll master</div>
            <ul className="mt-3 space-y-2">
              <li className="flex items-center gap-3 text-slate-200">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary-500/20 text-primary-300">1</span>
                Prompt craftsmanship and evaluation rigor
              </li>
              <li className="flex items-center gap-3 text-slate-200">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary-500/20 text-primary-300">2</span>
                Systems thinking for RAG, guardrails, and deployment
              </li>
              <li className="flex items-center gap-3 text-slate-200">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary-500/20 text-primary-300">3</span>
                Leadership playbooks for org-wide adoption
              </li>
            </ul>
          </div>
          <div className="rounded-xl border border-slate-800/80 bg-slate-900/70 p-4">
            <div className="text-xs uppercase tracking-wide text-slate-400">Course format</div>
            <ul className="mt-3 space-y-1 text-slate-200">
              <li>⚡ Interactive labs &amp; quizzes</li>
              <li>🧭 Modular roadmap with progress tracking</li>
              <li>🚀 Capstone with stakeholder-ready collateral</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
