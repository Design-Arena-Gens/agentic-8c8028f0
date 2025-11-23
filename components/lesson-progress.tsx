"use client";

import { motion } from "framer-motion";
import { useProgress } from "@/components/progress-context";

export function LessonProgress() {
  const { completionRate } = useProgress();
  return (
    <div className="flex flex-col gap-2 rounded-2xl border border-primary-500/40 bg-primary-500/10 p-5 text-sm text-primary-50">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wide text-primary-200">Your progress</span>
        <span className="text-lg font-semibold text-primary-100">{completionRate}%</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-900/70">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${completionRate}%` }}
          transition={{ type: "spring", stiffness: 120, damping: 22 }}
          className="h-full bg-gradient-to-r from-primary-400 via-primary-300 to-rose-300"
        />
      </div>
      <p className="text-xs text-primary-100">
        Complete lessons, labs, and quizzes to level up. Your progress is tracked locally in your browser.
      </p>
    </div>
  );
}
