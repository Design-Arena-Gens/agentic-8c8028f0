import type { Module } from "@/data/course";
import { Award, ClipboardList, GaugeCircle, Rocket } from "lucide-react";

interface ModuleCapstoneProps {
  module: Module;
}

export function ModuleCapstone({ module }: ModuleCapstoneProps) {
  if (!module.capstone) return null;
  return (
    <section className="rounded-3xl border border-primary-400/40 bg-primary-500/10 p-6 text-sm text-primary-50">
      <div className="flex items-start gap-4">
        <span className="mt-1 flex h-12 w-12 items-center justify-center rounded-2xl border border-primary-200/40 bg-primary-500/15 text-primary-50">
          <Rocket className="h-6 w-6" />
        </span>
        <div className="space-y-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide text-primary-200">Capstone mission</div>
            <h2 className="text-2xl font-semibold text-primary-50">{module.capstone.title}</h2>
            <p className="mt-2 text-primary-100">{module.capstone.description}</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-primary-300/40 bg-primary-500/5 p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-primary-50">
                <ClipboardList className="h-4 w-4" />
                Deliverables
              </div>
              <ul className="mt-3 space-y-2 text-xs text-primary-100">
                {module.capstone.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Award className="mt-1 h-4 w-4 text-primary-200" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-primary-300/40 bg-primary-500/5 p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-primary-50">
                <GaugeCircle className="h-4 w-4" />
                Evaluation
              </div>
              <ul className="mt-3 space-y-2 text-xs text-primary-100">
                {module.capstone.evaluationCriteria.map((criterion) => (
                  <li key={criterion} className="flex items-start gap-2">
                    <Award className="mt-1 h-4 w-4 text-primary-200" />
                    {criterion}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
