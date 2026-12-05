"use client";

import { Check, Copy } from "lucide-react";
import * as React from "react";

/** A ready-to-use prompt with a copy button. */
export function PromptCard({ title, prompt }: { title: string; prompt: string }) {
  const [copied, setCopied] = React.useState(false);

  async function copy() {
    await navigator.clipboard.writeText(prompt);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="flex flex-col rounded-2xl border bg-card p-5 shadow-sm">
      <p className="text-sm font-semibold">{title}</p>
      <p className="mt-3 flex-1 rounded-xl border bg-muted/40 p-3.5 font-mono text-[13px] leading-relaxed whitespace-pre-wrap text-foreground/90">
        {prompt}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={copy}
          className="inline-flex h-8 items-center gap-1.5 rounded-full border bg-background px-3 text-xs font-medium transition-colors hover:bg-accent"
        >
          {copied ? <Check className="size-3.5 text-emerald-600" /> : <Copy className="size-3.5" />}
          {copied ? "Copied" : "Copy prompt"}
        </button>
      </div>
    </div>
  );
}
