"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { Brain, CheckCircle2, ListChecks } from "lucide-react";
import type { Lesson } from "@/data/course";

type LabLesson = Lesson & { labSteps: string[] };

interface LabPlaybookProps {
  lesson: LabLesson;
}

export function LabPlaybook({ lesson }: LabPlaybookProps) {
  const timeline = useMemo(
    () =>
      lesson.labSteps.map((step, index) => ({
        id: `${lesson.id}-step-${index + 1}`,
        title: `Move ${index + 1}`,
        description: step
      })),
    [lesson]
  );

  return (
    <div className="rounded-3xl border border-slate-800/60 bg-slate-950/80 p-6">
      <div className="flex items-center gap-3 text-slate-100">
        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-primary-500/40 bg-primary-500/10 text-primary-100">
          <Brain className="h-5 w-5" />
        </span>
        <div>
          <h3 className="text-xl font-semibold text-slate-50">{lesson.title} Playbook</h3>
          <p className="text-xs uppercase tracking-wide text-slate-400">Follow the guided ritual to complete the lab.</p>
        </div>
      </div>
      <div className="mt-6 space-y-4">
        {timeline.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className="flex gap-4 rounded-2xl border border-slate-800/70 bg-slate-900/50 p-4 text-sm text-slate-200"
          >
            <div className="mt-1 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-primary-400/40 bg-primary-500/10 text-primary-100">
              {index + 1}
            </div>
            <div>
              <div className="font-semibold text-slate-100">{item.title}</div>
              <p className="mt-1 text-slate-300">{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
      {lesson.checklist && (
        <div className="mt-6 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-4 text-sm text-emerald-100">
          <div className="flex items-center gap-2 font-semibold text-emerald-50">
            <ListChecks className="h-4 w-4" />
            Ship checklist
          </div>
          <ul className="mt-3 space-y-2 text-emerald-50">
            {lesson.checklist.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-emerald-300" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
