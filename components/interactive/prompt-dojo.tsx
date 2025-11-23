"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Blend, Flame, Palette, RefreshCcw, Sparkles } from "lucide-react";

const sampleStyles = [
  {
    id: "structured",
    label: "Structured",
    description: "Great for instructions and reproducible workflows.",
    template:
      "You are an expert technical writer. Using markdown, explain the concept of {topic} in three bullet points, then provide a troubleshooting checklist.",
    baseTone: "Precise and clear"
  },
  {
    id: "creative",
    label: "Creative",
    description: "Useful when ideating campaign copy or story prompts.",
    template:
      "Imagine you are a creative director brainstorming ideas about {topic}. Generate a short narrative hook, a moodboard prompt, and three tagline ideas.",
    baseTone: "Playful and metaphor-rich"
  },
  {
    id: "analytical",
    label: "Analytical",
    description: "Best for competitive analysis and strategy docs.",
    template:
      "As a strategy consultant, evaluate {topic}. Provide a SWOT summary, risk analysis, and actionable recommendations with metrics.",
    baseTone: "Data-backed and concise"
  }
];

const tones = [
  { id: "confident", label: "Confident", modifier: "Use assertive, optimistic language." },
  { id: "curious", label: "Curious", modifier: "Ask probing questions that reveal unknowns." },
  { id: "empathetic", label: "Empathetic", modifier: "Acknowledge emotions and highlight support." }
];

const creativityOptions = [
  { id: "balanced", label: "Balanced", description: "Temperature 0.7 | Top-p 0.9" },
  { id: "focused", label: "Focused", description: "Temperature 0.2 | Top-p 0.85" },
  { id: "wildcard", label: "Wildcard", description: "Temperature 1.1 | Top-p 1.0" }
];

const inspirationPool = [
  "deploying a RAG system for customer support",
  "teaching diffusion models to designers",
  "automating compliance document reviews",
  "launching a multimodal brainstorming assistant",
  "coaching executives on AI literacy"
];

function buildPrompt({ styleId, topic, toneId, creativityId }: { styleId: string; topic: string; toneId: string; creativityId: string }) {
  const style = sampleStyles.find((item) => item.id === styleId) ?? sampleStyles[0];
  const tone = tones.find((item) => item.id === toneId) ?? tones[0];
  const creativity = creativityOptions.find((item) => item.id === creativityId) ?? creativityOptions[0];

  const prompt = style.template.replace("{topic}", topic || "generative AI adoption");

  const system = `System persona: ${style.baseTone}. ${tone.modifier}`;
  const parameters = creativity.description;

  return { system, prompt, parameters };
}

export function PromptDojo() {
  const [styleId, setStyle] = useState(sampleStyles[0].id);
  const [toneId, setTone] = useState(tones[0].id);
  const [creativityId, setCreativity] = useState(creativityOptions[0].id);
  const [topic, setTopic] = useState("onboarding new hires to prompt engineering");

  const kit = useMemo(() => buildPrompt({ styleId, toneId, creativityId, topic }), [styleId, toneId, creativityId, topic]);

  const randomizeTopic = () => {
    const currentIndex = inspirationPool.indexOf(topic);
    let newTopic = topic;
    while (newTopic === topic) {
      const candidate = inspirationPool[Math.floor(Math.random() * inspirationPool.length)];
      newTopic = candidate === undefined ? topic : candidate;
      if (inspirationPool.length === 1) break;
    }
    setTopic(newTopic);
  };

  return (
    <section id="playground" className="rounded-3xl border border-slate-800/60 bg-slate-950/80 p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-semibold text-slate-50">Prompt Dojo</h2>
        <span className="inline-flex items-center gap-2 rounded-full border border-primary-500/30 bg-primary-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary-100">
          <Sparkles className="h-4 w-4" />
          Practice prompt systems
        </span>
      </div>
      <p className="mt-3 text-sm text-slate-300">Mix and match personas, tones, and creativity settings to feel how prompts transform your AI&apos;s behavior.</p>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1.2fr,0.8fr]">
        <div className="space-y-5">
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-400">Scenario</label>
            <div className="flex gap-3">
              <input
                value={topic}
                onChange={(event) => setTopic(event.target.value)}
                className="flex-1 rounded-2xl border border-slate-800/70 bg-slate-900/60 px-4 py-3 text-sm text-slate-200 focus:border-primary-400 focus:outline-none"
                placeholder="Designing a genAI assistant for…"
              />
              <button
                type="button"
                onClick={randomizeTopic}
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-800 bg-slate-900/70 px-4 py-2 text-sm text-slate-100 transition hover:border-primary-400 hover:text-primary-100"
              >
                <RefreshCcw className="h-4 w-4" />
                Inspire me
              </button>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {sampleStyles.map((style) => (
              <button
                key={style.id}
                type="button"
                onClick={() => setStyle(style.id)}
                className={`flex h-full flex-col rounded-2xl border px-4 py-3 text-left transition ${
                  styleId === style.id
                    ? "border-primary-400 bg-primary-500/15 text-primary-100"
                    : "border-slate-800/70 bg-slate-900/60 text-slate-200 hover:border-slate-700"
                }`}
              >
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Blend className="h-4 w-4" />
                  {style.label}
                </div>
                <p className="mt-2 text-xs text-slate-300">{style.description}</p>
              </button>
            ))}
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {tones.map((tone) => (
              <button
                key={tone.id}
                type="button"
                onClick={() => setTone(tone.id)}
                className={`flex h-full flex-col rounded-2xl border px-4 py-3 text-left transition ${
                  toneId === tone.id
                    ? "border-primary-400 bg-primary-500/15 text-primary-100"
                    : "border-slate-800/70 bg-slate-900/60 text-slate-200 hover:border-slate-700"
                }`}
              >
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Palette className="h-4 w-4" />
                  {tone.label}
                </div>
                <p className="mt-2 text-xs text-slate-300">{tone.modifier}</p>
              </button>
            ))}
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {creativityOptions.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setCreativity(option.id)}
                className={`flex h-full flex-col rounded-2xl border px-4 py-3 text-left transition ${
                  creativityId === option.id
                    ? "border-primary-400 bg-primary-500/15 text-primary-100"
                    : "border-slate-800/70 bg-slate-900/60 text-slate-200 hover:border-slate-700"
                }`}
              >
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Flame className="h-4 w-4" />
                  {option.label}
                </div>
                <p className="mt-2 text-xs text-slate-300">{option.description}</p>
              </button>
            ))}
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          key={`${styleId}-${toneId}-${creativityId}-${topic}`}
          className="flex h-full flex-col gap-4 rounded-3xl border border-primary-500/30 bg-slate-950/70 p-5 text-sm text-slate-100"
        >
          <div>
            <span className="text-xs font-semibold uppercase tracking-wide text-primary-200">System message</span>
            <div className="mt-2 rounded-2xl bg-slate-900/80 p-3 text-primary-50">{kit.system}</div>
          </div>
          <div>
            <span className="text-xs font-semibold uppercase tracking-wide text-primary-200">Prompt</span>
            <div className="mt-2 whitespace-pre-wrap rounded-2xl bg-slate-900/80 p-3 text-slate-100">{kit.prompt}</div>
          </div>
          <div>
            <span className="text-xs font-semibold uppercase tracking-wide text-primary-200">Generation settings</span>
            <div className="mt-2 rounded-2xl bg-slate-900/80 p-3 text-slate-200">{kit.parameters}</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
