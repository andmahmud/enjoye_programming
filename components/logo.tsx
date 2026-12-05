import Link from "next/link";

import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Brand mark: code brackets around a play button — "learn programming by watching and building".
 * The gradient tile uses the theme's brand colors; the glyph is drawn in white on top.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "bg-brand-gradient relative flex size-9 shrink-0 items-center justify-center rounded-[10px] shadow-sm ring-1 ring-black/5 ring-inset dark:ring-white/10",
        className,
      )}
      aria-hidden="true"
    >
      <svg viewBox="0 0 32 32" className="size-[78%]" fill="none">
        <path
          d="M10.5 10 5.5 16l5 6M21.5 10l5 6-5 6"
          stroke="white"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M13.6 11.9c0-.8.9-1.3 1.6-.9l5.6 4.1c.6.4.6 1.3 0 1.8l-5.6 4.1c-.7.5-1.6 0-1.6-.9v-8.2Z"
          fill="white"
        />
      </svg>
    </span>
  );
}

export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <Link
      href="/"
      className={cn(
        "group flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
      aria-label={`${siteConfig.name} — home`}
    >
      <LogoMark className="transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105" />
      <span className={cn("flex flex-col leading-none", compact && "sr-only sm:not-sr-only")}>
        <span className="text-[1.05rem] font-extrabold tracking-tight">
          Enjoye<span className="text-brand-gradient">.</span>
        </span>
        <span className="mt-1 text-[0.62rem] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
          Programming
        </span>
      </span>
    </Link>
  );
}
