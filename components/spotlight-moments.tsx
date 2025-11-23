import { Framer, Globe2, LifeBuoy, Workflow } from "lucide-react";

const upgrades = [
  {
    icon: Workflow,
    title: "Prompt systems > Single prompts",
    description: "Architect reusable prompt routings, evaluate them, and build prompt libraries that act like living design systems."
  },
  {
    icon: LifeBuoy,
    title: "Guardrails that scale",
    description: "Instrument observation systems that catch hallucinations, toxicity, and regressions before they hit production."
  },
  {
    icon: Framer,
    title: "Multimodal prototyping",
    description: "Storyboards, UX flows, and evaluation grids connect vision, language, and audio for cohesive experiences."
  },
  {
    icon: Globe2,
    title: "AI leadership confidence",
    description: "Ship adoption roadmaps, policy frameworks, and stakeholder comms to guide org-wide change."
  }
];

export function SpotlightMoments() {
  return (
    <section className="rounded-3xl border border-slate-800/60 bg-slate-950/80 p-6">
      <div className="grid gap-4 md:grid-cols-[1.2fr,0.8fr]">
        <div>
          <h2 className="text-2xl font-semibold text-slate-50">What you&apos;ll unlock</h2>
          <p className="mt-2 text-sm text-slate-300">
            Moments designed to build confidence, not confusion. Each unlock blends conceptual mastery with applied decision-making.
          </p>
        </div>
        <p className="text-sm text-slate-400">
          These moments appear across the modules. Expect interactive visualizations, strategy templates, and battle-tested frameworks you can reuse inside your organization.
        </p>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {upgrades.map((upgrade) => {
          const Icon = upgrade.icon;
          return (
            <div key={upgrade.title} className="rounded-2xl border border-slate-800/70 bg-slate-900/60 p-5 text-sm text-slate-200">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-primary-400/40 bg-primary-500/10 text-primary-100">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-3 text-lg font-semibold text-slate-100">{upgrade.title}</h3>
              <p className="mt-2 text-slate-300">{upgrade.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
