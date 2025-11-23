import { modules } from "@/data/course";
import { ArrowRight, BookmarkCheck, Compass, Target } from "lucide-react";

const phaseThemes = [
  {
    id: "foundation",
    icon: Compass,
    title: "Foundation",
    description: "Build shared language, mental models, and muscle memory for prompting and transformer mechanics."
  },
  {
    id: "build",
    icon: Target,
    title: "Build",
    description: "Architect full-stack genAI systems, specialize retrieval, and stand up evaluation guardrails."
  },
  {
    id: "scale",
    icon: BookmarkCheck,
    title: "Scale",
    description: "Optimize cost and latency, orchestrate multimodal experiences, and lead responsible adoption."
  }
];

export function Roadmap() {
  return (
    <section className="rounded-3xl border border-slate-800/60 bg-slate-950/80 p-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold text-slate-50">Learning Roadmap</h2>
          <p className="mt-2 text-sm text-slate-300">
            Each phase blends lessons, labs, and projects to turn knowledge into shipped outcomes.
          </p>
        </div>
        <span className="hidden items-center gap-2 rounded-full border border-primary-400/40 bg-primary-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary-100 md:inline-flex">
          <ArrowRight className="h-4 w-4" />
          Zero → hero
        </span>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {phaseThemes.map((phase) => {
          const phaseModule = modules.find((item) => item.id === phase.id);
          const Icon = phase.icon;
          return (
            <div key={phase.id} className="rounded-2xl border border-slate-800/70 bg-slate-900/50 p-5 text-sm text-slate-200">
              <div className="flex items-center gap-3 text-slate-100">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-primary-400/40 bg-primary-500/10 text-primary-100">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-xs uppercase tracking-wide text-slate-400">Phase</div>
                  <h3 className="text-lg font-semibold text-slate-50">{phase.title}</h3>
                </div>
              </div>
              <p className="mt-3 text-slate-300">{phase.description}</p>
              {phaseModule && (
                <ul className="mt-3 space-y-2 text-xs text-slate-400">
                  {phaseModule.lessons.slice(0, 3).map((lesson) => (
                    <li key={lesson.id} className="flex items-center gap-2">
                      <ArrowRight className="h-3 w-3 text-primary-400" />
                      {lesson.title}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
