"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ProgressMap } from "@/lib/progress";
import { loadProgress, toggleProgress } from "@/lib/progress";

interface ProgressContextValue {
  progress: ProgressMap;
  toggle: (lessonId: string) => void;
  completionRate: number;
}

const ProgressContext = createContext<ProgressContextValue | undefined>(undefined);

interface ProviderProps {
  lessonIds: string[];
  children: React.ReactNode;
}

export function ProgressProvider({ lessonIds, children }: ProviderProps) {
  const [progress, setProgress] = useState<ProgressMap>({});

  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  const completedCount = useMemo(
    () => lessonIds.filter((lessonId) => progress[lessonId]).length,
    [lessonIds, progress]
  );

  const completionRate = lessonIds.length ? Math.round((completedCount / lessonIds.length) * 100) : 0;

  const value = useMemo<ProgressContextValue>(
    () => ({
      progress,
      completionRate,
      toggle: (lessonId: string) => {
        setProgress((current) => toggleProgress(current, lessonId));
      }
    }),
    [progress, completionRate]
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error("useProgress must be used within a ProgressProvider");
  }
  return context;
}
