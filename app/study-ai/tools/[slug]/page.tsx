import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CircleCheck,
  Lightbulb,
  ListChecks,
  Monitor,
  Sparkles,
  Tag,
  TriangleAlert,
  Wand2,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AiToolLogo } from "@/components/study-ai/ai-tool-logo";
import { PromptCard } from "@/components/study-ai/prompt-card";
import { Button } from "@/components/ui/button";
import { AI_TOOLS_REVIEWED, aiTools, getAiTool, getRelatedAiTools } from "@/lib/ai-tools";
import { siteConfig } from "@/lib/site";

interface ToolPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return aiTools.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({ params }: ToolPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = getAiTool(slug);
  if (!tool) return {};
  const title = `How to Use ${tool.name} — Step-by-Step Guide`;
  return {
    title,
    description: `${tool.tagline} Learn how to get started with ${tool.name}, its key features, ready-to-use prompts, tips and limitations.`,
    alternates: { canonical: `/study-ai/tools/${tool.slug}` },
    openGraph: {
      type: "article",
      title: `${title} | ${siteConfig.name}`,
      description: tool.tagline,
      url: `${siteConfig.url}/study-ai/tools/${tool.slug}`,
      siteName: siteConfig.name,
    },
  };
}

const SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "getting-started", label: "Getting started" },
  { id: "features", label: "Key features" },
  { id: "prompts", label: "Ready-to-use prompts" },
  { id: "tips", label: "Pro tips" },
  { id: "limitations", label: "Limitations & safety" },
];

function SectionTitle({ icon: Icon, children }: { icon: React.ComponentType<{ className?: string }>; children: React.ReactNode }) {
  return (
    <h2 className="flex items-center gap-2.5 text-2xl font-bold tracking-tight">
      <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <Icon className="size-4.5" />
      </span>
      {children}
    </h2>
  );
}

export default async function AiToolPage({ params }: ToolPageProps) {
  const { slug } = await params;
  const tool = getAiTool(slug);
  if (!tool) notFound();

  const related = getRelatedAiTools(tool);

  return (
    <main>
      {/* ---------------- Hero ---------------- */}
      <section className="relative overflow-hidden border-b">
        <div className="hero-glow absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-screen-xl px-4 pt-8 pb-12 sm:px-6 lg:px-8">
          <Link
            href="/study-ai"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            All AI tools
          </Link>

          <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-center">
            <AiToolLogo tool={tool} size="lg" className="shadow-lg" />
            <div>
              <p className="text-sm font-semibold tracking-wide text-primary uppercase">
                {tool.category} · by {tool.maker}
              </p>
              <h1 className="mt-1 text-4xl font-extrabold tracking-tight sm:text-5xl">How to use {tool.name}</h1>
              <p className="mt-3 max-w-2xl text-lg text-muted-foreground">{tool.tagline}</p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" className="rounded-full px-6 shadow-md shadow-primary/20" asChild>
              <a href={tool.url} target="_blank" rel="noopener noreferrer">
                Open {tool.name}
                <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
            <Button size="lg" variant="outline" className="rounded-full bg-background/70 px-6" asChild>
              <a href="#prompts">
                <Sparkles aria-hidden="true" />
                Jump to ready-made prompts
              </a>
            </Button>
          </div>
        </div>
      </section>

      <div className="mx-auto grid w-full max-w-screen-xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_300px] lg:px-8">
        {/* ---------------- Main content ---------------- */}
        <article className="min-w-0 space-y-14">
          <section id="overview" className="scroll-mt-24">
            <SectionTitle icon={Sparkles}>What is {tool.name}?</SectionTitle>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{tool.overview}</p>
            <div className="mt-6 rounded-2xl border bg-card p-6 shadow-sm">
              <p className="text-sm font-semibold">Best for</p>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {tool.bestFor.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm">
                    <CircleCheck className="mt-0.5 size-4 shrink-0 text-emerald-500" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section id="getting-started" className="scroll-mt-24">
            <SectionTitle icon={ListChecks}>Getting started, step by step</SectionTitle>
            <ol className="relative mt-6 space-y-6 border-l-2 border-dashed border-primary/25 pl-8">
              {tool.gettingStarted.map((step, index) => (
                <li key={step.title} className="relative">
                  <span className="bg-brand-gradient absolute top-0 -left-[3.05rem] flex size-9 items-center justify-center rounded-full text-sm font-bold text-white shadow-md ring-4 ring-background">
                    {index + 1}
                  </span>
                  <h3 className="font-semibold">{step.title}</h3>
                  <p className="mt-1 leading-relaxed text-muted-foreground">{step.detail}</p>
                </li>
              ))}
            </ol>
          </section>

          <section id="features" className="scroll-mt-24">
            <SectionTitle icon={Wand2}>Key features</SectionTitle>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {tool.features.map((feature) => (
                <div key={feature.title} className="rounded-2xl border bg-card p-5 shadow-sm">
                  <h3 className="font-semibold">{feature.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{feature.detail}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="prompts" className="scroll-mt-24">
            <SectionTitle icon={Sparkles}>Ready-to-use prompts</SectionTitle>
            <p className="mt-3 text-muted-foreground">
              Copy these into {tool.name} and replace the parts in [brackets] with your own details.
            </p>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {tool.prompts.map((prompt) => (
                <PromptCard key={prompt.title} title={prompt.title} prompt={prompt.prompt} />
              ))}
            </div>
          </section>

          <section id="tips" className="scroll-mt-24">
            <SectionTitle icon={Lightbulb}>Pro tips</SectionTitle>
            <ul className="mt-6 space-y-3">
              {tool.tips.map((tip) => (
                <li key={tip} className="flex gap-3 rounded-xl border bg-card p-4 text-sm leading-relaxed shadow-sm">
                  <Lightbulb className="mt-0.5 size-4 shrink-0 text-amber-500" aria-hidden="true" />
                  {tip}
                </li>
              ))}
            </ul>
          </section>

          <section id="limitations" className="scroll-mt-24">
            <SectionTitle icon={TriangleAlert}>Limitations & safety</SectionTitle>
            <ul className="mt-6 space-y-3 rounded-2xl border border-amber-500/30 bg-amber-500/5 p-6">
              {tool.limitations.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed">
                  <TriangleAlert className="mt-0.5 size-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          {related.length > 0 && (
            <section>
              <h2 className="text-xl font-bold tracking-tight">Similar tools to explore</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {related.map((entry) => (
                  <Link
                    key={entry.slug}
                    href={`/study-ai/tools/${entry.slug}`}
                    className="group flex items-center gap-3 rounded-2xl border bg-card p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/40"
                  >
                    <AiToolLogo tool={entry} size="sm" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold">{entry.name}</span>
                      <span className="block truncate text-xs text-muted-foreground">{entry.category}</span>
                    </span>
                    <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </section>
          )}

          <p className="text-xs text-muted-foreground">
            Last reviewed {AI_TOOLS_REVIEWED}. {tool.name} is a product of {tool.maker}; features and plans change, so
            check the official site for the latest details. This guide is independent and not affiliated with{" "}
            {tool.maker}.
          </p>
        </article>

        {/* ---------------- Sidebar ---------------- */}
        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border bg-card p-5 shadow-sm">
            <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">Quick facts</p>
            <dl className="mt-4 space-y-4 text-sm">
              <div>
                <dt className="flex items-center gap-1.5 font-medium">
                  <Tag className="size-3.5 text-primary" aria-hidden="true" />
                  Plans
                </dt>
                <dd className="mt-1 leading-relaxed text-muted-foreground">{tool.pricing}</dd>
              </div>
              <div>
                <dt className="flex items-center gap-1.5 font-medium">
                  <Monitor className="size-3.5 text-primary" aria-hidden="true" />
                  Available on
                </dt>
                <dd className="mt-2 flex flex-wrap gap-1.5">
                  {tool.platforms.map((platform) => (
                    <span key={platform} className="rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                      {platform}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </div>

          <nav aria-label="On this page" className="hidden rounded-2xl border bg-card p-5 shadow-sm lg:block">
            <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">On this page</p>
            <ul className="mt-3 space-y-1">
              {SECTIONS.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="block rounded-md px-2 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                  >
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-brand-gradient block rounded-2xl p-5 text-white shadow-md transition-transform hover:-translate-y-0.5"
          >
            <ArrowUpRight className="size-5" aria-hidden="true" />
            <p className="mt-3 font-semibold">Ready to try it?</p>
            <p className="mt-1 text-sm text-white/85">Open {tool.name} in a new tab and follow the steps on this page.</p>
          </a>
        </aside>
      </div>
    </main>
  );
}
