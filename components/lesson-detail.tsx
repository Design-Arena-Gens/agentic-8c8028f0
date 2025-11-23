"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpenCheck,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  FlaskConical,
  ListChecks,
  PlayCircle,
  Puzzle,
  Sparkles
} from "lucide-react";
import type { Lesson } from "@/data/course";
import { useProgress } from "@/components/progress-context";
import { QuizEngine } from "@/components/interactive/quiz-engine";
import { LabPlaybook } from "@/components/interactive/lab-playbook";
import { ResourceStack } from "@/components/resource-stack";

interface LessonDetailProps {
  lesson: Lesson;
}

const typeIconMap: Record<Lesson["type"], React.ElementType> = {
  lesson: BookOpenCheck,
  lab: FlaskConical,
  quiz: Puzzle,
  project: Sparkles,
  "case-study": PlayCircle
};

export function LessonDetail({ lesson }: LessonDetailProps) {
  const { progress, toggle } = useProgress();
  const [open, setOpen] = useState(false);
  const Icon = typeIconMap[lesson.type];
  const completed = Boolean(progress[lesson.id]);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-3xl border p-6 transition ${
        completed
          ? "border-emerald-400/40 bg-emerald-500/10"
          : "border-slate-800/60 bg-slate-950/70 hover:border-primary-400/40"
      }`}
    >
      <div className="flex flex-wrap items-center gap-4">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-primary-500/40 bg-primary-500/10 text-primary-100">
          <Icon className="h-6 w-6" />
        </span>
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-slate-50">{lesson.title}</h3>
          <div className="mt-1 flex flex-wrap items-center gap-3 text-xs uppercase tracking-wide text-slate-400">
            <span className="inline-flex items-center gap-2 text-slate-300">
              <Clock className="h-4 w-4" />
              {lesson.duration}
            </span>
            <span className="inline-flex items-center gap-2 text-slate-300">
              <Icon className="h-4 w-4" />
              {lesson.type.replace("-", " ")}
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => toggle(lesson.id)}
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-wide transition ${
            completed
              ? "border-emerald-400 bg-emerald-500/15 text-emerald-50"
              : "border-slate-700 bg-slate-900/60 text-slate-200 hover:border-primary-400 hover:text-primary-100"
          }`}
        >
          <CheckCircle2 className="h-4 w-4" />
          {completed ? "Completed" : "Mark complete"}
        </button>
        <button
          type="button"
          onClick={() => setOpen((state) => !state)}
          className="ml-auto flex items-center gap-2 text-sm text-primary-100"
        >
          {open ? (
            <>
              Collapse
              <ChevronDown className="h-4 w-4" />
            </>
          ) : (
            <>
              Explore
              <ChevronRight className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="details"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="mt-6 space-y-5 border-t border-slate-800/60 pt-6 text-sm text-slate-200">
              <p className="text-slate-100">{lesson.summary}</p>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-400">Objectives</div>
                <ul className="mt-3 space-y-2 text-slate-300">
                  {lesson.objectives.map((objective) => (
                    <li key={objective} className="flex items-start gap-2">
                      <ListChecks className="mt-1 h-4 w-4 text-primary-400" />
                      {objective}
                    </li>
                  ))}
                </ul>
              </div>
              {lesson.checklist && (
                <div className="rounded-2xl border border-slate-800/70 bg-slate-900/60 p-4">
                  <div className="text-xs font-semibold uppercase tracking-wide text-slate-400">Milestones</div>
                  <ul className="mt-3 space-y-2 text-slate-300">
                    {lesson.checklist.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-1 h-4 w-4 text-emerald-300" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {lesson.quiz && <QuizEngine title="Knowledge check" questions={lesson.quiz} />}
              {lesson.labSteps && <LabPlaybook lesson={lesson as Lesson & { labSteps: string[] }} />}
              <ResourceStack resources={lesson.resources} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}
