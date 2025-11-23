import { ExternalLink, FileText, Film, LibraryBig, Radar, ScrollText } from "lucide-react";
import type { LessonResource } from "@/data/course";

const iconMap: Record<LessonResource["type"], React.ElementType> = {
  article: FileText,
  video: Film,
  paper: ScrollText,
  tool: Radar,
  dataset: LibraryBig
};

interface ResourceStackProps {
  resources?: LessonResource[];
}

export function ResourceStack({ resources }: ResourceStackProps) {
  if (!resources || resources.length === 0) return null;
  return (
    <div className="rounded-2xl border border-slate-800/70 bg-slate-900/50 p-4 text-sm text-slate-200">
      <div className="text-xs font-semibold uppercase tracking-wide text-slate-400">Deepen the skill</div>
      <ul className="mt-4 space-y-3">
        {resources.map((resource) => {
          const Icon = iconMap[resource.type];
          return (
            <li key={`${resource.type}-${resource.href}`} className="flex items-start gap-4">
              <span className="mt-1 flex h-8 w-8 items-center justify-center rounded-full border border-primary-400/40 bg-primary-500/10 text-primary-200">
                <Icon className="h-4 w-4" />
              </span>
              <div className="flex-1">
                <a href={resource.href} target="_blank" className="inline-flex items-center gap-2 text-slate-100 transition hover:text-primary-100">
                  {resource.title}
                  <ExternalLink className="h-3 w-3" />
                </a>
                <p className="text-xs text-slate-400">{resource.description}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
