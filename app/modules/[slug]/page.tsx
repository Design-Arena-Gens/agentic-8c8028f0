import { notFound } from "next/navigation";
import { modules } from "@/data/course";
import { ModuleHeader } from "@/components/module-header";
import { ModuleCapstone } from "@/components/module-capstone";
import { LessonDetail } from "@/components/lesson-detail";
import { ProgressProvider } from "@/components/progress-context";
import { LessonProgress } from "@/components/lesson-progress";

interface ModulePageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return modules.map((module) => ({ slug: module.slug }));
}

export default function ModulePage({ params }: ModulePageProps) {
  const selectedModule = modules.find((item) => item.slug === params.slug);
  if (!selectedModule) return notFound();

  const lessonIds = selectedModule.lessons.map((lesson) => lesson.id);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-12">
      <ProgressProvider lessonIds={lessonIds}>
        <ModuleHeader module={selectedModule} />
        <LessonProgress />
        <section className="space-y-5">
          {selectedModule.lessons.map((lesson) => (
            <LessonDetail key={lesson.id} lesson={lesson} />
          ))}
        </section>
        <ModuleCapstone module={selectedModule} />
      </ProgressProvider>
    </main>
  );
}
