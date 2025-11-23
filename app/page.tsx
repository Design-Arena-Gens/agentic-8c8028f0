import { HeroSection } from "@/components/hero-section";
import { ModuleGrid } from "@/components/module-grid";
import { PromptDojo } from "@/components/interactive/prompt-dojo";
import { modules } from "@/data/course";
import { ProgressProvider } from "@/components/progress-context";
import { LessonProgress } from "@/components/lesson-progress";
import { Roadmap } from "@/components/roadmap";
import { SpotlightMoments } from "@/components/spotlight-moments";

const lessonIds = modules.flatMap((module) => module.lessons.map((lesson) => lesson.id));

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-12">
      <ProgressProvider lessonIds={lessonIds}>
        <HeroSection />
        <LessonProgress />
        <SpotlightMoments />
        <ModuleGrid modules={modules} />
        <PromptDojo />
        <Roadmap />
      </ProgressProvider>
    </main>
  );
}
