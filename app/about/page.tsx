import {
  ArrowRight,
  ArrowUpRight,
  Banknote,
  BookOpen,
  BrainCircuit,
  Briefcase,
  Building2,
  Cloud,
  Code2,
  Crown,
  Database,
  FileText,
  Flame,
  GitBranch,
  Globe,
  Layers,
  Mail,
  MapPin,
  Megaphone,
  Network,
  Paintbrush,
  Phone,
  Rocket,
  Server,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Target,
  TrendingUp,
  Webhook,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import {
  FacebookIcon,
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  WhatsAppIcon,
} from "@/components/social-icons";
import { VideoGrid } from "@/components/tutorials/video-gallery";
import { Button } from "@/components/ui/button";
import { YoutubeIcon } from "@/components/youtube-icon";
import { companyContact, personalContact } from "@/lib/contact";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";
import { getChannelVideos } from "@/lib/youtube";

export const metadata: Metadata = {
  title: "MD MAHMUDUL HASAN — App Developer & Software Engineer",
  description:
    "Personal profile of MD MAHMUDUL HASAN — App Developer & Software Engineer specializing in Flutter, Dart, Firebase, Laravel, Next.js, TypeScript, REST APIs, app monetization and software development.",
  alternates: { canonical: "/about" },
};

/** The page shows the latest YouTube uploads, so refresh it like the tutorials page. */
export const revalidate = 600;

/* -------------------------------------------------------------------------- */
/*  Data                                                                      */
/* -------------------------------------------------------------------------- */

const TECH_STACK: Record<string, { name: string; icon: LucideIcon }[]> = {
  Mobile: [
    { name: "Flutter", icon: Smartphone },
    { name: "Dart", icon: Code2 },
    { name: "Android", icon: Phone },
  ],
  Frontend: [
    { name: "Next.js", icon: Layers },
    { name: "React", icon: Code2 },
    { name: "TypeScript", icon: FileText },
    { name: "Tailwind CSS", icon: Paintbrush },
  ],
  Backend: [
    { name: "Laravel", icon: Building2 },
    { name: "PHP", icon: Code2 },
    { name: "Node.js", icon: Server },
    { name: "REST API", icon: Webhook },
  ],
  Database: [
    { name: "Firebase Firestore", icon: Flame },
    { name: "MongoDB", icon: Database },
    { name: "MySQL", icon: Database },
  ],
  "Cloud & Tools": [
    { name: "Firebase", icon: Flame },
    { name: "Vercel", icon: Cloud },
    { name: "GitHub", icon: GitBranch },
    { name: "Git", icon: GitBranch },
    { name: "Play Store", icon: Smartphone },
    { name: "AdMob", icon: Megaphone },
  ],
  "AI / Automation": [
    { name: "AI APIs", icon: BrainCircuit },
    { name: "OpenRouter", icon: Network },
    { name: "n8n", icon: Zap },
    { name: "AI Automation", icon: Sparkles },
  ],
};

const TECH_COUNT = new Set(Object.values(TECH_STACK).flatMap((items) => items.map((item) => item.name))).size;

const SERVICES = [
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description: "Flutter/Dart based Android and cross-platform applications.",
    accent: "from-sky-500 to-blue-600",
  },
  {
    icon: Layers,
    title: "Web Development",
    description: "Modern web applications using Next.js, TypeScript and Tailwind CSS.",
    accent: "from-indigo-500 to-violet-600",
  },
  {
    icon: Server,
    title: "Backend & APIs",
    description: "REST APIs, Laravel, Node.js, authentication, databases and backend architecture.",
    accent: "from-slate-500 to-slate-700",
  },
  {
    icon: Flame,
    title: "Firebase",
    description: "Authentication, Firestore, Cloud Functions and Firebase-based application infrastructure.",
    accent: "from-amber-500 to-orange-600",
  },
  {
    icon: Banknote,
    title: "App Monetization",
    description: "AdMob, subscriptions, in-app purchases, premium features and revenue strategies.",
    accent: "from-emerald-500 to-green-600",
  },
  {
    icon: Rocket,
    title: "App Publishing",
    description: "Google Play Console, store listing, app releases, testing and publishing workflows.",
    accent: "from-rose-500 to-pink-600",
  },
  {
    icon: BrainCircuit,
    title: "AI & Automation",
    description: "AI-powered applications, automation systems, AI APIs and intelligent workflows.",
    accent: "from-violet-500 to-fuchsia-600",
  },
  {
    icon: Building2,
    title: "Business Software",
    description: "ERP, HR, payroll, employee management, attendance, leave management and business systems.",
    accent: "from-cyan-500 to-teal-600",
  },
];

const JOURNEY_STEPS = [
  {
    phase: "Learning",
    title: "Start with Fundamentals",
    description: "Learning programming languages, frameworks and development fundamentals.",
    icon: BookOpen,
  },
  {
    phase: "Building",
    title: "Build Real Projects",
    description: "Applying knowledge to build actual applications, tools and systems.",
    icon: Code2,
  },
  {
    phase: "Publishing",
    title: "Ship to Production",
    description: "Publishing apps on Google Play Store and deploying web applications live.",
    icon: Rocket,
  },
  {
    phase: "Monetizing",
    title: "Turn Apps Into Income",
    description: "Integrating AdMob, subscriptions and monetization strategies into published products.",
    icon: Banknote,
  },
  {
    phase: "Products",
    title: "Build Products & Systems",
    description: "Developing larger software products, business systems and SaaS applications.",
    icon: Crown,
  },
];

const PROJECTS = [
  {
    title: "Biology Study & Quiz",
    description: "Educational quiz application with chapter-based learning, flashcards and difficulty levels.",
    technologies: ["Flutter", "Dart", "Firebase"],
    status: "Published",
    category: "Education",
  },
  {
    title: "n8n Workflow Manager",
    description: "A mobile-focused application for managing and automating n8n workflows on the go.",
    technologies: ["Flutter", "REST API", "n8n"],
    status: "In Development",
    category: "Automation",
  },
  {
    title: "PDF Scanner & Tools",
    description: "PDF and document utility application with scanning, editing and management features.",
    technologies: ["Flutter", "Dart"],
    status: "In Development",
    category: "Utility",
  },
  {
    title: "ERP / Payroll System",
    description: "Business management system including employees, attendance, leave, payroll and administration.",
    technologies: ["Laravel", "MySQL", "Next.js"],
    status: "In Development",
    category: "Business",
  },
  {
    title: "Developer Control Center",
    description: "Developer-focused platform for managing and monitoring services like GitHub, Vercel and Supabase.",
    technologies: ["Next.js", "TypeScript", "REST API"],
    status: "In Development",
    category: "Developer Tools",
  },
  {
    title: "AI Social Media Manager",
    description: "AI-powered social media and business management tool for content scheduling and analytics.",
    technologies: ["Next.js", "AI APIs", "TypeScript"],
    status: "In Development",
    category: "AI / Social",
  },
  {
    title: "Facebook Auto Reply System",
    description: "Facebook Page comment and reply automation with webhook, queue, AI and reply-engine architecture.",
    technologies: ["Node.js", "REST API", "AI"],
    status: "In Development",
    category: "Automation",
  },
];

const MONETIZATION = [
  {
    icon: Megaphone,
    title: "AdMob",
    items: ["Banner ads", "Interstitial ads", "Rewarded ads", "App open ads"],
  },
  {
    icon: Crown,
    title: "Premium Features",
    items: ["Free vs Premium versions", "Feature unlocking"],
  },
  {
    icon: Target,
    title: "Subscriptions",
    items: ["Monthly subscriptions", "Premium plans", "Subscription management"],
  },
  {
    icon: ShoppingCart,
    title: "In-App Purchases",
    items: ["Google Play Billing", "Premium products"],
  },
];

const PRINCIPLES = [
  {
    title: "Build Real Things",
    description: "I focus on practical products that solve actual problems.",
    icon: Rocket,
  },
  {
    title: "Learn by Building",
    description: "I prefer learning technologies by applying them to real applications.",
    icon: BookOpen,
  },
  {
    title: "Production First",
    description: "Code should eventually work reliably in a real product environment.",
    icon: ShieldCheck,
  },
  {
    title: "Keep Improving",
    description: "Every project is an opportunity to improve architecture, UX and development practices.",
    icon: TrendingUp,
  },
];

const CURRENT_FOCUS = [
  "Flutter development",
  "Advanced app architecture",
  "Firebase",
  "Laravel APIs",
  "Next.js",
  "AI integrations",
  "App monetization",
  "Developer tools",
  "Automation",
  "SaaS/product development",
];

const WORK_WITH = [
  "Educational Apps",
  "Utility Apps",
  "Developer Tools",
  "Monetization Apps",
  "ERP Systems",
  "Payroll Systems",
  "Business Management Systems",
  "AI Applications",
  "Automation Systems",
  "Social Media Tools",
  "API-based Applications",
];

const VENTURES = [
  {
    name: "Orivix Devs",
    description:
      "Software, app and digital product development company. Building mobile apps, web platforms, backend systems and AI-powered tools for real-world clients and products.",
    website: companyContact.website,
    type: "Company",
    services: ["App Development", "Web Development", "Backend Systems", "AI Products"],
    icon: Building2,
    accent: "from-indigo-500 to-violet-600",
  },
  {
    name: "Kathergolpo",
    description: "Digital storytelling and content platform. Creating engaging digital experiences and products.",
    website: "http://kathergolpo.com",
    type: "Business",
    services: ["Digital Products", "Content Platform", "Storytelling"],
    icon: BookOpen,
    accent: "from-rose-500 to-pink-600",
  },
  {
    name: "Enjoye Programming",
    description:
      "Developer learning platform and YouTube channel. Practical tutorials, documentation and monetization guides for app developers.",
    website: siteConfig.youtubeUrl,
    type: "Platform",
    services: ["YouTube Tutorials", "Documentation", "Developer Tools", "Monetization Guides"],
    icon: YoutubeIcon,
    accent: "from-red-500 to-red-700",
  },
];

const SECTION_LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Tech Stack", href: "#tech-stack" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#journey" },
  { label: "Ventures", href: "#ventures" },
  { label: "Videos", href: "#videos" },
  { label: "Contact", href: "#contact" },
];

const whatsappUrl = `https://wa.me/${personalContact.whatsapp.replace(/[^0-9]/g, "")}`;
const stripProtocol = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");
/** "https://github.com/andmahmud/" → "andmahmud" */
const handle = (url: string) => new URL(url).pathname.split("/").filter(Boolean).pop() ?? stripProtocol(url);

const SOCIALS = [
  { label: "GitHub", href: personalContact.github, icon: GithubIcon, hover: "hover:text-foreground" },
  { label: "LinkedIn", href: personalContact.linkedin, icon: LinkedinIcon, hover: "hover:text-[#0077b5]" },
  { label: "Facebook", href: personalContact.facebook, icon: FacebookIcon, hover: "hover:text-[#1877f2]" },
  { label: "Instagram", href: personalContact.instagram, icon: InstagramIcon, hover: "hover:text-[#e4405f]" },
  { label: "YouTube", href: siteConfig.youtubeUrl, icon: YoutubeIcon, hover: "hover:text-red-600" },
  { label: "WhatsApp", href: whatsappUrl, icon: WhatsAppIcon, hover: "hover:text-emerald-600" },
];

interface ContactItem {
  label: string;
  value: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  tint: string;
  external: boolean;
}

const PERSONAL_CONTACTS: ContactItem[] = [
  ...personalContact.phones.map((phone) => ({
    label: "Phone",
    value: phone,
    href: `tel:${phone}`,
    icon: Phone,
    tint: "bg-primary/10 text-primary",
    external: false,
  })),
  {
    label: "WhatsApp",
    value: personalContact.whatsapp,
    href: whatsappUrl,
    icon: WhatsAppIcon,
    tint: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    external: true,
  },
  {
    label: "Email",
    value: personalContact.email,
    href: `mailto:${personalContact.email}`,
    icon: Mail,
    tint: "bg-primary/10 text-primary",
    external: false,
  },
  {
    label: "GitHub",
    value: handle(personalContact.github),
    href: personalContact.github,
    icon: GithubIcon,
    tint: "bg-foreground/10 text-foreground",
    external: true,
  },
  {
    label: "LinkedIn",
    value: handle(personalContact.linkedin),
    href: personalContact.linkedin,
    icon: LinkedinIcon,
    tint: "bg-[#0077b5]/10 text-[#0077b5]",
    external: true,
  },
  {
    label: "Facebook",
    value: handle(personalContact.facebook),
    href: personalContact.facebook,
    icon: FacebookIcon,
    tint: "bg-[#1877f2]/10 text-[#1877f2]",
    external: true,
  },
  {
    label: "Instagram",
    value: `@${handle(personalContact.instagram)}`,
    href: personalContact.instagram,
    icon: InstagramIcon,
    tint: "bg-[#e4405f]/10 text-[#e4405f]",
    external: true,
  },
];

const COMPANY_CONTACTS: ContactItem[] = [
  {
    label: "Company Email",
    value: companyContact.email,
    href: `mailto:${companyContact.email}`,
    icon: Mail,
    tint: "bg-primary/10 text-primary",
    external: false,
  },
  {
    label: "Website",
    value: stripProtocol(companyContact.website),
    href: companyContact.website,
    icon: Globe,
    tint: "bg-primary/10 text-primary",
    external: true,
  },
  {
    label: "LinkedIn",
    value: handle(companyContact.linkedin),
    href: companyContact.linkedin,
    icon: LinkedinIcon,
    tint: "bg-[#0077b5]/10 text-[#0077b5]",
    external: true,
  },
  {
    label: "Facebook",
    value: "Orivix Devs on Facebook",
    href: companyContact.facebook,
    icon: FacebookIcon,
    tint: "bg-[#1877f2]/10 text-[#1877f2]",
    external: true,
  },
];

/* -------------------------------------------------------------------------- */
/*  Building blocks                                                           */
/* -------------------------------------------------------------------------- */

function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      <p className="text-sm font-semibold tracking-wide text-primary uppercase">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-balance sm:text-4xl">{title}</h2>
      {description && <p className="mt-3 text-lg text-muted-foreground">{description}</p>}
    </div>
  );
}

function Section({
  id,
  muted = false,
  children,
}: {
  id?: string;
  muted?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={cn("scroll-mt-28 py-20 sm:py-24", muted && "border-y bg-muted/30")}>
      <div className="mx-auto w-full max-w-screen-xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}

function ContactRow({ item }: { item: ContactItem }) {
  return (
    <a
      href={item.href}
      target={item.external ? "_blank" : undefined}
      rel={item.external ? "noopener noreferrer" : undefined}
      className="group flex items-center gap-3 rounded-xl border bg-background p-3 transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-sm"
    >
      <span className={cn("flex size-10 shrink-0 items-center justify-center rounded-lg", item.tint)}>
        <item.icon className="size-4" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-xs font-medium text-muted-foreground">{item.label}</span>
        <span className="block truncate text-sm font-medium">{item.value}</span>
      </span>
      <ArrowUpRight
        className="size-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100"
        aria-hidden="true"
      />
    </a>
  );
}

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

export default async function AboutPage() {
  const { videos, source } = await getChannelVideos();
  const publishedCount = PROJECTS.filter((project) => project.status === "Published").length;

  const stats = [
    {
      value: videos.length > 0 ? `${videos.length}${source === "rss" ? "+" : ""}` : "—",
      label: "YouTube tutorials",
    },
    { value: `${PROJECTS.length}`, label: `Projects (${publishedCount} published)` },
    { value: `${TECH_COUNT}+`, label: "Technologies" },
    { value: `${VENTURES.length}`, label: "Ventures" },
  ];

  return (
    <main>
      {/* ================================================================== */}
      {/*  Hero                                                              */}
      {/* ================================================================== */}
      <section className="relative overflow-hidden border-b">
        <div className="hero-glow absolute inset-0" aria-hidden="true" />
        <div className="hero-grid absolute inset-0" aria-hidden="true" />

        <div className="relative mx-auto grid w-full max-w-screen-xl items-center gap-14 px-4 pt-16 pb-14 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-8 lg:pt-24 lg:pb-20">
          <div className="order-2 text-center lg:order-1 lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border bg-background/80 px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur">
              <span className="relative flex size-2" aria-hidden="true">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              Available for new projects
            </span>

            <p className="mt-6 text-lg font-medium text-muted-foreground">Hi, I&apos;m</p>
            <h1 className="mt-1 text-4xl font-extrabold tracking-tight text-balance sm:text-5xl xl:text-6xl">
              MD MAHMUDUL <span className="text-brand-gradient">HASAN</span>
            </h1>
            <p className="mt-3 text-xl font-semibold sm:text-2xl">App Developer &amp; Software Engineer</p>

            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground lg:mx-0">
              I build mobile apps, web applications, backend systems, developer tools and
              monetization-focused products — from concept to production, I design, develop, publish
              and monetize real-world software.
            </p>

            <p className="mt-5 flex items-center justify-center gap-1.5 text-sm text-muted-foreground lg:justify-start">
              <MapPin className="size-4" aria-hidden="true" />
              Bangladesh · Working with clients worldwide
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <Button size="lg" className="rounded-full px-6 shadow-md shadow-primary/20" asChild>
                <a href="#contact">
                  <Briefcase aria-hidden="true" />
                  Hire Me
                </a>
              </Button>
              <Button size="lg" variant="outline" className="rounded-full bg-background/70 px-6" asChild>
                <a href="#projects">
                  View Projects
                  <ArrowRight aria-hidden="true" />
                </a>
              </Button>
            </div>

            <ul className="mt-8 flex items-center justify-center gap-2 lg:justify-start" aria-label="Social profiles">
              {SOCIALS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className={cn(
                      "flex size-10 items-center justify-center rounded-full border bg-background text-muted-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/30",
                      social.hover,
                    )}
                  >
                    <social.icon className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Portrait */}
          <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
            <div className="relative">
              <div className="bg-brand-gradient absolute -inset-6 rounded-[2.5rem] opacity-25 blur-3xl" aria-hidden="true" />
              <div className="bg-brand-gradient relative rounded-[2rem] p-1 shadow-2xl">
                <div className="relative size-64 overflow-hidden rounded-[1.75rem] bg-muted sm:size-72 lg:size-80">
                  <Image
                    src="/profile_image.jpg"
                    alt="Portrait of MD MAHMUDUL HASAN"
                    fill
                    sizes="320px"
                    loading="eager"
                    fetchPriority="high"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="absolute -bottom-5 -left-6 flex items-center gap-3 rounded-2xl border bg-background/95 px-4 py-3 shadow-lg backdrop-blur sm:-left-10">
                <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white">
                  <Building2 className="size-4" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm font-bold">{companyContact.name}</span>
                  <span className="block text-xs text-muted-foreground">Software company</span>
                </span>
              </div>

              <div className="absolute -top-4 -right-4 flex items-center gap-2 rounded-2xl border bg-background/95 px-3.5 py-2.5 shadow-lg backdrop-blur sm:-right-8">
                <span className="flex size-8 items-center justify-center rounded-lg bg-red-600 text-white">
                  <YoutubeIcon className="size-4" />
                </span>
                <span className="text-xs leading-tight">
                  <span className="block font-bold">Enjoy Programming</span>
                  <span className="block text-muted-foreground">YouTube creator</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="relative mx-auto w-full max-w-screen-xl px-4 pb-14 sm:px-6 lg:px-8">
          <dl className="grid grid-cols-2 overflow-hidden rounded-2xl border bg-background/80 shadow-sm backdrop-blur sm:grid-cols-4">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={cn(
                  "p-5 text-center sm:p-6",
                  index % 2 === 1 && "border-l",
                  index >= 2 && "border-t sm:border-t-0",
                  index === 2 && "sm:border-l",
                )}
              >
                <dt className="sr-only">{stat.label}</dt>
                <dd className="text-brand-gradient text-3xl font-extrabold tracking-tight sm:text-4xl">
                  {stat.value}
                </dd>
                <dd className="mt-1 text-sm text-muted-foreground">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Section jump links */}
      <nav
        aria-label="On this page"
        className="sticky top-16 z-30 border-b bg-background/85 backdrop-blur-xl supports-[backdrop-filter]:bg-background/70"
      >
        <ul className="mx-auto flex w-full max-w-screen-xl gap-1 overflow-x-auto px-4 py-2 [scrollbar-width:none] sm:px-6 lg:px-8">
          {SECTION_LINKS.map((link) => (
            <li key={link.href} className="shrink-0">
              <a
                href={link.href}
                className="block rounded-full px-3.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* ================================================================== */}
      {/*  About + principles                                                */}
      {/* ================================================================== */}
      <Section id="about">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading eyebrow="About me" title="I build real products, not just code" align="left" />
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted-foreground">
              <p>
                I am a software and app developer focused on building real-world products rather than only
                experimenting with code. My work spans mobile app development, web development, backend/API
                development and everything in between — from Firebase authentication to full business
                management systems.
              </p>
              <p>
                I build with <strong className="text-foreground">Flutter and Dart</strong> for cross-platform
                mobile apps, <strong className="text-foreground">Next.js and TypeScript</strong> for modern web
                applications, and <strong className="text-foreground">Laravel and Node.js</strong> for backend
                APIs and server-side systems.
              </p>
              <p>
                Beyond writing code, I focus on the complete product lifecycle: monetization with AdMob and
                subscriptions, Google Play publishing, developer tools, AI-powered applications and
                business/ERP software. Every project is designed to solve a real problem and work reliably in
                production.
              </p>
            </div>

            <div className="mt-8 inline-flex items-center gap-3 rounded-2xl border bg-card px-5 py-4 shadow-sm">
              <span className="text-xl font-extrabold tracking-tight sm:text-2xl">
                Learn <span className="text-brand-gradient">→</span> Build{" "}
                <span className="text-brand-gradient">→</span> Earn
              </span>
            </div>
          </div>

          <div className="grid content-start gap-4 sm:grid-cols-2">
            {PRINCIPLES.map((item, index) => (
              <div
                key={item.title}
                className={cn(
                  "rounded-2xl border bg-card p-6 shadow-sm transition-colors hover:border-primary/30",
                  index % 2 === 1 && "sm:translate-y-6",
                )}
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <item.icon className="size-5" aria-hidden="true" />
                </span>
                <p className="mt-4 font-semibold">{item.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ================================================================== */}
      {/*  Services                                                          */}
      {/* ================================================================== */}
      <Section id="services" muted>
        <SectionHeading
          eyebrow="Services"
          title="What I do"
          description="The areas of software development I work in every day."
        />
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => (
            <div
              key={service.title}
              className="group rounded-2xl border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
            >
              <span
                className={cn(
                  "flex size-12 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm transition-transform group-hover:scale-110",
                  service.accent,
                )}
              >
                <service.icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-semibold">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ================================================================== */}
      {/*  Tech stack                                                        */}
      {/* ================================================================== */}
      <Section id="tech-stack">
        <SectionHeading
          eyebrow="Tech stack"
          title="Tools I build with"
          description="Technologies and platforms I use to ship products."
        />
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(TECH_STACK).map(([group, items]) => (
            <div key={group} className="rounded-2xl border bg-card p-6 shadow-sm">
              <h3 className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">{group}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {items.map((tech) => (
                  <span
                    key={tech.name}
                    className="inline-flex items-center gap-1.5 rounded-lg border bg-muted/40 px-3 py-1.5 text-sm font-medium transition-colors hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
                  >
                    <tech.icon className="size-3.5" aria-hidden="true" />
                    {tech.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ================================================================== */}
      {/*  Projects                                                          */}
      {/* ================================================================== */}
      <Section id="projects" muted>
        <SectionHeading
          eyebrow="Portfolio"
          title="Featured projects"
          description="A selection of products I have built or am currently developing."
        />
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => {
            const published = project.status === "Published";
            return (
              <article
                key={project.title}
                className={cn(
                  "relative flex flex-col overflow-hidden rounded-2xl border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md",
                  published && "border-primary/30",
                )}
              >
                {published && <div className="bg-brand-gradient absolute inset-x-0 top-0 h-1" aria-hidden="true" />}
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold tracking-wide text-primary uppercase">
                    {project.category}
                  </span>
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium",
                      published
                        ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                        : "bg-amber-500/10 text-amber-600 dark:text-amber-400",
                    )}
                  >
                    <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
                    {project.status}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold tracking-tight">{project.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      {/* ================================================================== */}
      {/*  Journey                                                           */}
      {/* ================================================================== */}
      <Section id="journey">
        <SectionHeading
          eyebrow="Journey"
          title="From fundamentals to products"
          description="How I grow — every step builds on the one before it."
        />
        <div className="relative mt-14">
          <div
            className="bg-brand-gradient absolute top-6 right-[10%] left-[10%] hidden h-0.5 opacity-40 lg:block"
            aria-hidden="true"
          />
          <ol className="grid gap-8 lg:grid-cols-5 lg:gap-6">
          {JOURNEY_STEPS.map((step, index) => (
            <li key={step.phase} className="relative flex gap-4 lg:flex-col lg:items-center lg:text-center">
              <span className="bg-brand-gradient relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full text-white shadow-md ring-4 ring-background">
                <step.icon className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-semibold tracking-wide text-primary uppercase">
                  {String(index + 1).padStart(2, "0")} · {step.phase}
                </p>
                <h3 className="mt-1 font-bold tracking-tight">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
              </div>
            </li>
          ))}
          </ol>
        </div>
      </Section>

      {/* ================================================================== */}
      {/*  Monetization                                                      */}
      {/* ================================================================== */}
      <Section id="monetization" muted>
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <SectionHeading
              eyebrow="Monetization"
              title="Turning apps into revenue"
              description="Strategies and tools I use to make apps sustainable — from ads to subscriptions to publishing on Google Play."
              align="left"
            />
            <Button variant="outline" className="mt-6 rounded-full" asChild>
              <Link href="/app-monetization">
                Read my monetization guides
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {MONETIZATION.map((model) => (
              <div key={model.title} className="rounded-2xl border bg-card p-5 shadow-sm">
                <div className="flex items-center gap-3">
                  <span className="flex size-9 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    <model.icon className="size-4" aria-hidden="true" />
                  </span>
                  <h3 className="font-semibold">{model.title}</h3>
                </div>
                <ul className="mt-3 space-y-1.5">
                  {model.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="size-1 shrink-0 rounded-full bg-emerald-500" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ================================================================== */}
      {/*  Ventures                                                          */}
      {/* ================================================================== */}
      <Section id="ventures">
        <SectionHeading
          eyebrow="Ventures"
          title="Businesses & platforms"
          description="The companies and platforms I am building and running."
        />
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {VENTURES.map((venture) => (
            <a
              key={venture.name}
              href={venture.website}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col rounded-2xl border bg-card p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span
                  className={cn(
                    "flex size-12 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm",
                    venture.accent,
                  )}
                >
                  <venture.icon className="size-5" />
                </span>
                <span className="rounded-full border px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                  {venture.type}
                </span>
              </div>
              <h3 className="mt-5 text-xl font-bold tracking-tight">{venture.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{venture.description}</p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {venture.services.map((service) => (
                  <span key={service} className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
                    {service}
                  </span>
                ))}
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                Visit {venture.type === "Platform" ? "channel" : "website"}
                <ArrowUpRight
                  className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </a>
          ))}
        </div>
      </Section>

      {/* ================================================================== */}
      {/*  Latest videos                                                     */}
      {/* ================================================================== */}
      {videos.length > 0 && (
        <Section id="videos" muted>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="On YouTube"
              title="Latest from my channel"
              description="I teach what I build — app development, Play Console, AdMob and AI, in Bangla."
              align="left"
            />
            <Button variant="outline" className="shrink-0 rounded-full" asChild>
              <Link href="/tutorials">
                All videos
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <VideoGrid videos={videos.slice(0, 4)} className="mt-10" />
        </Section>
      )}

      {/* ================================================================== */}
      {/*  Focus & domains                                                   */}
      {/* ================================================================== */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Right now" title="Currently building & learning" align="left" />
            <div className="mt-6 flex flex-wrap gap-2.5">
              {CURRENT_FOCUS.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-2 rounded-full border bg-card px-4 py-2 text-sm font-medium shadow-sm"
                >
                  <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="Domains" title="Types of software I build" align="left" />
            <div className="mt-6 flex flex-wrap gap-2.5">
              {WORK_WITH.map((item) => (
                <span
                  key={item}
                  className="rounded-full border bg-card px-4 py-2 text-sm font-medium text-muted-foreground shadow-sm"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* ================================================================== */}
      {/*  Contact                                                           */}
      {/* ================================================================== */}
      <Section id="contact" muted>
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something together"
          description="Have a project, idea or collaboration in mind? Reach me directly or through my company."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border bg-card p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-3">
              <span className="relative size-12 overflow-hidden rounded-full bg-muted">
                <Image src="/profile_image.jpg" alt="" fill sizes="48px" className="object-cover" />
              </span>
              <div>
                <h3 className="font-bold tracking-tight">{personalContact.name}</h3>
                <p className="text-sm text-muted-foreground">Personal contact</p>
              </div>
            </div>
            <div className="mt-6 grid gap-2 sm:grid-cols-2">
              {PERSONAL_CONTACTS.map((item) => (
                <ContactRow key={`${item.label}-${item.value}`} item={item} />
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="rounded-2xl border bg-card p-6 shadow-sm sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-sm">
                  <Building2 className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-bold tracking-tight">{companyContact.name}</h3>
                  <p className="text-sm text-muted-foreground">{companyContact.tagline}</p>
                </div>
              </div>
              <div className="mt-6 grid gap-2 sm:grid-cols-2">
                {COMPANY_CONTACTS.map((item) => (
                  <ContactRow key={item.label} item={item} />
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="bg-brand-gradient relative flex flex-1 flex-col justify-center overflow-hidden rounded-2xl p-8 text-white shadow-lg">
              <div
                className="absolute -top-16 -right-16 size-48 rounded-full bg-white/10 blur-2xl"
                aria-hidden="true"
              />
              <h3 className="relative text-2xl font-bold tracking-tight">Ready to start a project?</h3>
              <p className="relative mt-2 text-white/85">
                Let&apos;s turn your idea into a real product — app, website, backend or automation.
              </p>
              <div className="relative mt-6 flex flex-wrap gap-3">
                <Button size="lg" className="rounded-full bg-white text-indigo-700 hover:bg-white/90" asChild>
                  <a href={`mailto:${personalContact.email}`}>
                    <Mail aria-hidden="true" />
                    Email me
                  </a>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white"
                  asChild
                >
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon className="size-4" />
                    WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </main>
  );
}
