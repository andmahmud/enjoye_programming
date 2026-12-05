import { ArrowRight, CircleCheck, Lightbulb, ShieldAlert, Sparkles } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { AiToolLogo } from "@/components/study-ai/ai-tool-logo";
import { Button } from "@/components/ui/button";
import { AI_TOOL_CATEGORIES, AI_TOOLS_REVIEWED, PROMPT_FRAMEWORK, aiTools } from "@/lib/ai-tools";

export const metadata: Metadata = {
  title: "Study AI — How to Use ChatGPT, Claude, Gemini & More",
  description:
    "Step-by-step guides to the top AI tools: ChatGPT, Claude, Gemini, Copilot, Perplexity, NotebookLM, GitHub Copilot, Cursor, Midjourney, Canva AI, Gamma and n8n — with ready-to-use prompts in Bangla and English.",
  alternates: { canonical: "/study-ai" },
};

const GOLDEN_RULES = [
  "Give context: your level, your goal and what you've already tried.",
  "Ask follow-up questions — the first answer is a draft, not the final one.",
  "Verify important facts, numbers and policies from official sources.",
  "Never paste passwords, API keys, bank details or private client data.",
  "Use AI to learn and check your work, not to skip learning.",
];

export default function AiToolsGuidePage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden border-b">
        <div className="hero-glow absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-screen-xl px-4 pt-8 pb-14 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border bg-background/80 px-3 py-1 text-xs font-semibold text-primary shadow-sm">
            <Sparkles className="size-3.5" aria-hidden="true" />
            Study AI · AI Tools Guide
          </span>
          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">
            Learn to use the <span className="text-brand-gradient">top AI tools</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Practical, step-by-step guides for {aiTools.length} popular AI tools — what each one is best at, how to
            get started, key features, and ready-to-use prompts in Bangla and English.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {AI_TOOL_CATEGORIES.map((category) => (
              <a
                key={category.name}
                href={`#${category.name.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                className="rounded-full border bg-background/80 px-4 py-1.5 text-sm font-medium text-muted-foreground shadow-sm transition-colors hover:border-primary/40 hover:text-foreground"
              >
                {category.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Prompt framework */}
      <section className="border-b bg-muted/30 py-14">
        <div className="mx-auto w-full max-w-screen-xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-primary uppercase">
                <Lightbulb className="size-4" aria-hidden="true" />
                Works with every tool
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight">Write better prompts with <span className="whitespace-nowrap">R-T-C-F</span></h2>
              <p className="mt-3 text-muted-foreground">
                Most bad AI answers come from vague prompts. Include these four parts and every tool below will
                give you clearer, more useful results.
              </p>
              <p className="mt-5 rounded-xl border bg-card p-4 text-sm leading-relaxed shadow-sm">
                <span className="font-semibold">Example: </span>
                {PROMPT_FRAMEWORK.map((part) => part.example.replace(/^…|…$/g, "")).join(" ")}
              </p>
            </div>
            <ol className="grid gap-4 sm:grid-cols-2">
              {PROMPT_FRAMEWORK.map((part) => (
                <li key={part.letter} className="flex gap-4 rounded-2xl border bg-card p-5 shadow-sm">
                  <span className="bg-brand-gradient flex size-11 shrink-0 items-center justify-center rounded-xl text-lg font-extrabold text-white">
                    {part.letter}
                  </span>
                  <div>
                    <p className="font-semibold">{part.title}</p>
                    <p className="mt-0.5 text-sm text-muted-foreground">{part.detail}</p>
                    <p className="mt-2 text-xs text-primary italic">“{part.example}”</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Tools by category */}
      <div className="mx-auto w-full max-w-screen-xl space-y-16 px-4 py-16 sm:px-6 lg:px-8">
        {AI_TOOL_CATEGORIES.map((category) => {
          const tools = aiTools.filter((tool) => tool.category === category.name);
          if (tools.length === 0) return null;
          return (
            <section
              key={category.name}
              id={category.name.toLowerCase().replace(/[^a-z]+/g, "-")}
              className="scroll-mt-24"
            >
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{category.name}</h2>
              <p className="mt-1.5 text-muted-foreground">{category.description}</p>
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {tools.map((tool) => (
                  <Link
                    key={tool.slug}
                    href={`/study-ai/tools/${tool.slug}`}
                    className="group flex flex-col rounded-2xl border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-md"
                  >
                    <div className="flex items-center gap-3">
                      <AiToolLogo tool={tool} />
                      <div className="min-w-0">
                        <h3 className="truncate text-lg font-bold tracking-tight">{tool.name}</h3>
                        <p className="text-xs text-muted-foreground">by {tool.maker}</p>
                      </div>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{tool.tagline}</p>
                    <ul className="mt-4 flex-1 space-y-1.5">
                      {tool.bestFor.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm">
                          <CircleCheck className="mt-0.5 size-4 shrink-0 text-emerald-500" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                      Read the full guide
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}

        {/* Golden rules + CTA */}
        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border bg-card p-7 shadow-sm">
            <h2 className="flex items-center gap-2 text-xl font-bold tracking-tight">
              <ShieldAlert className="size-5 text-amber-500" aria-hidden="true" />
              5 golden rules for using any AI
            </h2>
            <ol className="mt-5 space-y-3">
              {GOLDEN_RULES.map((rule, index) => (
                <li key={rule} className="flex gap-3 text-sm leading-relaxed">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                    {index + 1}
                  </span>
                  {rule}
                </li>
              ))}
            </ol>
          </div>
          <div className="bg-brand-gradient relative flex flex-col justify-center overflow-hidden rounded-2xl p-8 text-white shadow-lg">
            <div className="absolute -top-16 -right-16 size-48 rounded-full bg-white/10 blur-2xl" aria-hidden="true" />
            <h2 className="relative text-2xl font-bold tracking-tight">Prefer learning by watching?</h2>
            <p className="relative mt-2 text-white/85">
              Watch step-by-step video tutorials in Bangla on AI tools, app development and earning online.
            </p>
            <Button size="lg" className="relative mt-6 w-fit rounded-full bg-white text-indigo-700 hover:bg-white/90" asChild>
              <Link href="/tutorials">
                Watch video tutorials
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </section>

        <p className="text-center text-xs text-muted-foreground">
          Guides last reviewed {AI_TOOLS_REVIEWED}. AI products change quickly — check each tool&apos;s official site for
          current features and plans. Tool names are trademarks of their respective owners; this site is not affiliated
          with them.
        </p>
      </div>
    </main>
  );
}
