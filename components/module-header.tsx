import type { Module } from "@/data/course";
import { BadgeCheck, BookOpen, Timer } from "lucide-react";

interface ModuleHeaderProps {
  module: Module;
}

export function ModuleHeader({ module }: ModuleHeaderProps) {
  return (
    <header className="gradient-border">
      <div className="rounded-[22px] bg-slate-950/95 p-8">
        <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-wide text-slate-400">
          <span className="inline-flex items-center gap-2 text-slate-300">
            <BadgeCheck className="h-4 w-4 text-primary-300" />
            {module.skillLevel} level
          </span>
          <span className="inline-flex items-center gap-2 text-slate-300">
            <Timer className="h-4 w-4 text-primary-300" />
            {module.estimatedTime}
          </span>
          <span className="inline-flex items-center gap-2 text-slate-300">
            <BookOpen className="h-4 w-4 text-primary-300" />
            {module.lessons.length} lessons
          </span>
        </div>
        <div className="mt-5 space-y-4">
          <h1 className="text-4xl font-semibold text-slate-50">{module.title}</h1>
          <p className="max-w-3xl text-base text-slate-300">{module.description}</p>
          <ul className="grid gap-3 text-sm text-slate-200 md:grid-cols-3">
            {module.highlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-2 rounded-2xl border border-slate-800/60 bg-slate-900/60 p-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-primary-400" />
                {highlight}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}
