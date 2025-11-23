"use client";

import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Clock } from "lucide-react";
import type { Module } from "@/data/course";
import { useProgress } from "@/components/progress-context";

interface ModuleGridProps {
  modules: Module[];
}

function SkillBadge({ level }: { level: Module["skillLevel"] }) {
  const label = level.charAt(0).toUpperCase() + level.slice(1);
  const palette = {
    beginner: "bg-emerald-500/15 text-emerald-200 border border-emerald-400/40",
    intermediate: "bg-amber-500/15 text-amber-200 border border-amber-400/40",
    advanced: "bg-rose-500/15 text-rose-200 border border-rose-400/40"
  } as const;
  return <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${palette[level]}`}>{label}</span>;
}

export function ModuleGrid({ modules }: ModuleGridProps) {
  const { progress } = useProgress();

  return (
    <div id="modules" className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {modules.map((module) => {
        const lessonsCompleted = module.lessons.filter((lesson) => progress[lesson.id]).length;
        const completion = Math.round((lessonsCompleted / module.lessons.length) * 100);
        return (
          <article key={module.id} className="group relative flex flex-col rounded-3xl border border-slate-800/60 bg-slate-950/70 p-6 transition hover:border-primary-400/60 hover:bg-slate-900/80">
            <div className="flex items-start justify-between gap-4">
              <SkillBadge level={module.skillLevel} />
              <span className="flex items-center gap-2 text-xs text-slate-400">
                <Clock className="h-4 w-4" />
                {module.estimatedTime}
              </span>
            </div>
            <h3 className="mt-4 text-2xl font-semibold text-slate-50">{module.title}</h3>
            <p className="mt-2 text-sm text-slate-300">{module.description}</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-200">
              {module.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-1 h-4 w-4 text-primary-400" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex items-center justify-between border-t border-slate-800/70 pt-4 text-sm text-slate-300">
              <div className="flex flex-col">
                <span className="font-medium text-slate-200">{lessonsCompleted}/{module.lessons.length} lessons</span>
                <span className="text-xs text-slate-400">{isNaN(completion) ? 0 : completion}% complete</span>
              </div>
              <Link
                href={`/modules/${module.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-slate-700 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-200 transition group-hover:border-primary-400 group-hover:text-primary-100"
              >
                View path
                <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
            {module.capstone && (
              <div className="mt-4 rounded-2xl border border-primary-500/30 bg-primary-500/10 p-4 text-xs text-primary-100">
                <div className="font-semibold uppercase tracking-wide text-primary-200">Capstone</div>
                <p className="mt-2 text-primary-50">{module.capstone.title}</p>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
