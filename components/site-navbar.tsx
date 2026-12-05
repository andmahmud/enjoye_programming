"use client";

import {
  ArrowRight,
  BookOpen,
  BrainCircuit,
  Calculator,
  ChevronDown,
  CirclePlay,
  CircleDollarSign,
  Menu,
  Search,
  Share2,
  Sparkles,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";

import { Logo } from "@/components/logo";
import { SearchCommand } from "@/components/search-command";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { YoutubeIcon } from "@/components/youtube-icon";
import { categories } from "@/lib/categories";
import { siteConfig } from "@/lib/site";
import type { SearchDoc } from "@/lib/types";
import { cn } from "@/lib/utils";

interface NavLink {
  label: string;
  href: string;
  icon: LucideIcon;
}

const NAV_LINKS: NavLink[] = [
  { label: "Docs", href: "/docs", icon: BookOpen },
  { label: "Tutorials", href: "/tutorials", icon: CirclePlay },
  { label: "Tools", href: "/tools", icon: Calculator },
  { label: "Monetization", href: "/app-monetization", icon: CircleDollarSign },
  { label: "About", href: "/about", icon: UserRound },
];

const LEARN_TRACKS = [
  {
    label: "Artificial Intelligence",
    href: "/ai",
    description: "ChatGPT, prompting, generative AI, automation and AI apps.",
    icon: BrainCircuit,
    accent: "from-indigo-500 to-violet-500",
  },
  {
    label: "Digital Marketing",
    href: "/digital-marketing",
    description: "SEO, social media, ads, analytics and freelancing.",
    icon: Share2,
    accent: "from-pink-500 to-orange-400",
  },
] as const;

const LEARN_PATHS = LEARN_TRACKS.map((track) => track.href);

export function SiteNavbar({ searchIndex }: { searchIndex: SearchDoc[] }) {
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function isActive(href: string) {
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  const learnActive = LEARN_PATHS.some(isActive);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-[background-color,border-color,box-shadow] duration-300",
        scrolled
          ? "border-border/70 bg-background/80 shadow-[0_1px_12px_-6px_rgb(0_0_0/0.12)] backdrop-blur-xl supports-[backdrop-filter]:bg-background/70"
          : "border-transparent bg-background",
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-screen-2xl items-center gap-3 px-4 sm:px-6 lg:px-8">
        <Logo />

        {/* ---------------- Desktop navigation ---------------- */}
        <nav aria-label="Main navigation" className="ml-6 hidden items-center gap-0.5 lg:flex">
          <DropdownMenu modal={false}>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className={cn(
                  "group flex h-9 items-center gap-1 rounded-full px-3.5 text-sm font-medium transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring data-[state=open]:bg-accent data-[state=open]:text-foreground",
                  learnActive ? "bg-accent text-foreground" : "text-muted-foreground",
                )}
              >
                Learn
                <ChevronDown
                  className="size-3.5 transition-transform duration-200 group-data-[state=open]:rotate-180"
                  aria-hidden="true"
                />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" sideOffset={10} className="w-[min(92vw,680px)] p-0">
              <div className="grid grid-cols-[1.05fr_1fr]">
                {/* Learning tracks */}
                <div className="space-y-1 border-r bg-muted/40 p-3">
                  <p className="px-2 pt-1 pb-2 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                    Learning tracks
                  </p>
                  {LEARN_TRACKS.map((track) => (
                    <DropdownMenuItem key={track.href} asChild className="cursor-pointer p-0">
                      <Link
                        href={track.href}
                        className="flex items-start gap-3 rounded-lg p-2.5 focus:bg-background"
                      >
                        <span
                          className={cn(
                            "flex size-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br text-white shadow-sm",
                            track.accent,
                          )}
                        >
                          <track.icon className="size-5!" aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm font-semibold">{track.label}</span>
                          <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">
                            {track.description}
                          </span>
                        </span>
                      </Link>
                    </DropdownMenuItem>
                  ))}

                  <DropdownMenuItem asChild className="cursor-pointer p-0">
                    <Link
                      href="/docs/flutter/getting-started"
                      className="bg-brand-gradient mt-2 flex items-center justify-between rounded-lg px-3 py-3 text-white focus:text-white"
                    >
                      <span>
                        <span className="block text-xs font-medium text-white/80">New here?</span>
                        <span className="block text-sm font-semibold">Start with Flutter basics</span>
                      </span>
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </DropdownMenuItem>
                </div>

                {/* Programming docs */}
                <div className="p-3">
                  <p className="px-2 pt-1 pb-2 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                    Programming docs
                  </p>
                  <div className="grid grid-cols-1 gap-0.5">
                    {categories.map((category) => (
                      <DropdownMenuItem key={category.slug} asChild className="cursor-pointer p-0">
                        <Link
                          href={`/docs/${category.slug}`}
                          className="flex items-center gap-2.5 rounded-md px-2 py-1.5"
                        >
                          <span
                            className={cn(
                              "flex size-7 shrink-0 items-center justify-center rounded-md",
                              category.accentClass,
                            )}
                          >
                            <category.icon className="size-3.5!" aria-hidden="true" />
                          </span>
                          <span className="min-w-0">
                            <span className="block text-sm font-medium leading-tight">{category.name}</span>
                            <span className="block truncate text-[11px] text-muted-foreground">
                              {category.tagline}
                            </span>
                          </span>
                        </Link>
                      </DropdownMenuItem>
                    ))}
                  </div>
                </div>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          <Link
            href="/study-ai"
            aria-current={isActive("/study-ai") ? "page" : undefined}
            className={cn(
              "group mx-1 flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-sm font-semibold transition-all hover:border-primary/50 hover:shadow-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
              isActive("/study-ai") ? "border-primary/50 bg-primary/10" : "border-primary/25 bg-primary/5",
            )}
          >
            <Sparkles className="size-3.5 text-primary transition-transform group-hover:rotate-12" aria-hidden="true" />
            <span className="text-brand-gradient">Study AI</span>
            <span className="bg-brand-gradient rounded-full px-1.5 py-px text-[9px] font-bold tracking-wide text-white uppercase">
              New
            </span>
          </Link>

          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-9 items-center rounded-full px-3.5 text-sm font-medium transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                  active ? "bg-accent text-foreground" : "text-muted-foreground",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* ---------------- Right-side actions ---------------- */}
        <div className="ml-auto flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="hidden h-9 w-52 items-center gap-2 rounded-full border bg-muted/50 pr-1.5 pl-3.5 text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:bg-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none xl:flex"
            aria-label="Search"
          >
            <Search className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="flex-1 truncate text-left">Search...</span>
            <kbd className="rounded-full border bg-background px-2 py-0.5 font-mono text-[10px] font-medium">
              Ctrl K
            </kbd>
          </button>
          <Button
            variant="ghost"
            size="icon"
            className="size-9 rounded-full xl:hidden"
            onClick={() => setSearchOpen(true)}
            aria-label="Search"
          >
            <Search className="size-4" aria-hidden="true" />
          </Button>

          <ThemeToggle />

          <Button size="sm" className="hidden h-9 rounded-full px-4 shadow-sm sm:inline-flex" asChild>
            <a href={siteConfig.youtubeUrl} target="_blank" rel="noopener noreferrer">
              <YoutubeIcon className="size-4" />
              Subscribe
            </a>
          </Button>

          {/* ---------------- Mobile menu ---------------- */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="size-9 rounded-full lg:hidden" aria-label="Open menu">
                <Menu className="size-5" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex flex-col overflow-y-auto p-0">
              <SheetHeader className="border-b">
                <SheetTitle asChild>
                  <div>
                    <Logo />
                  </div>
                </SheetTitle>
              </SheetHeader>

              <nav aria-label="Mobile navigation" className="flex-1 space-y-6 p-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setSearchOpen(true);
                  }}
                  className="flex h-10 w-full items-center gap-2 rounded-full border bg-muted/50 px-4 text-sm text-muted-foreground"
                >
                  <Search className="size-4" aria-hidden="true" />
                  Search docs, AI, marketing...
                </button>

                <Link
                  href="/study-ai"
                  onClick={() => setMobileOpen(false)}
                  className="bg-brand-gradient flex items-center gap-3 rounded-xl p-3.5 text-white shadow-md"
                >
                  <span className="flex size-9 items-center justify-center rounded-lg bg-white/20">
                    <Sparkles className="size-4.5" aria-hidden="true" />
                  </span>
                  <span className="flex-1">
                    <span className="block text-sm font-semibold">Study AI</span>
                    <span className="block text-xs text-white/80">Learn to use the top AI tools</span>
                  </span>
                  <span className="rounded-full bg-white/25 px-1.5 py-px text-[9px] font-bold uppercase">New</span>
                </Link>

                <div className="space-y-1">
                  {NAV_LINKS.map((link) => {
                    const active = isActive(link.href);
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex items-center gap-3 rounded-lg px-3 py-2.5 text-[0.95rem] font-medium transition-colors hover:bg-accent",
                          active ? "bg-accent text-foreground" : "text-muted-foreground",
                        )}
                      >
                        <link.icon className="size-4" aria-hidden="true" />
                        {link.label}
                      </Link>
                    );
                  })}
                </div>

                <div>
                  <p className="px-3 pb-2 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                    Learning tracks
                  </p>
                  <div className="space-y-2">
                    {LEARN_TRACKS.map((track) => (
                      <Link
                        key={track.href}
                        href={track.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "flex items-center gap-3 rounded-xl border p-3 transition-colors hover:bg-accent",
                          isActive(track.href) && "border-primary/40 bg-accent",
                        )}
                      >
                        <span
                          className={cn(
                            "flex size-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br text-white",
                            track.accent,
                          )}
                        >
                          <track.icon className="size-4.5" aria-hidden="true" />
                        </span>
                        <span className="text-sm font-semibold">{track.label}</span>
                      </Link>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="px-3 pb-2 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                    Programming docs
                  </p>
                  <div className="grid grid-cols-2 gap-1">
                    {categories.map((category) => (
                      <Link
                        key={category.slug}
                        href={`/docs/${category.slug}`}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                      >
                        <category.icon className="size-3.5" aria-hidden="true" />
                        {category.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </nav>

              <div className="border-t p-4">
                <Button className="w-full rounded-full" asChild>
                  <a href={siteConfig.youtubeUrl} target="_blank" rel="noopener noreferrer">
                    <YoutubeIcon className="size-4" />
                    Subscribe on YouTube
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      <SearchCommand items={searchIndex} open={searchOpen} onOpenChange={setSearchOpen} />
    </header>
  );
}

export function DocsCategoryDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="gap-1.5">
          Categories
          <ChevronDown className="size-3.5" aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        {categories.map((category) => (
          <DropdownMenuItem key={category.slug} asChild>
            <Link href={`/docs/${category.slug}`}>{category.name}</Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
