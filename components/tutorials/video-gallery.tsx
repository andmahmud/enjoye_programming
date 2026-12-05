"use client";

import { CalendarDays, Eye, Play, Search, X } from "lucide-react";
import Image from "next/image";
import * as React from "react";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { YoutubeIcon } from "@/components/youtube-icon";
import { cn } from "@/lib/utils";

/** Serializable subset of YoutubeVideo passed from the server page. */
export interface GalleryVideo {
  id: string;
  title: string;
  description: string;
  publishedAt: string;
  thumbnail: string;
  url: string;
  views?: number;
  duration?: string;
  isShort: boolean;
}

type Filter = "all" | "videos" | "shorts";

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});
const viewFormatter = new Intl.NumberFormat("en-US", { notation: "compact" });

function formatViews(views: number) {
  return `${viewFormatter.format(views)} ${views === 1 ? "view" : "views"}`;
}

function VideoMeta({ video, className }: { video: GalleryVideo; className?: string }) {
  return (
    <p className={cn("flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground", className)}>
      <span className="inline-flex items-center gap-1">
        <CalendarDays className="size-3" aria-hidden="true" />
        <time dateTime={video.publishedAt}>{dateFormatter.format(new Date(video.publishedAt))}</time>
      </span>
      {video.views !== undefined && (
        <span className="inline-flex items-center gap-1">
          <Eye className="size-3" aria-hidden="true" />
          {formatViews(video.views)}
        </span>
      )}
    </p>
  );
}

function Thumbnail({
  video,
  priority = false,
  sizes,
  large = false,
}: {
  video: GalleryVideo;
  priority?: boolean;
  sizes: string;
  large?: boolean;
}) {
  return (
    <div className="relative aspect-video overflow-hidden bg-muted">
      <Image
        src={video.thumbnail}
        alt=""
        fill
        sizes={sizes}
        fetchPriority={priority ? "high" : "auto"}
        loading={priority ? "eager" : "lazy"}
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
      <span
        className={cn(
          "absolute inset-0 m-auto flex items-center justify-center rounded-full bg-red-600 text-white shadow-lg transition-transform duration-300 group-hover:scale-110",
          large ? "size-16" : "size-12",
        )}
        aria-hidden="true"
      >
        <Play className={cn("ml-0.5 fill-current", large ? "size-7" : "size-5")} />
      </span>
      {video.isShort && (
        <span className="absolute top-2.5 left-2.5 rounded-md bg-red-600 px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-white uppercase">
          Short
        </span>
      )}
      {video.duration && (
        <span className="absolute right-2.5 bottom-2.5 rounded-md bg-black/80 px-1.5 py-0.5 font-mono text-[11px] font-medium text-white">
          {video.duration}
        </span>
      )}
    </div>
  );
}

const GRID_SIZES = "(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw";

export function VideoCard({ video, onPlay }: { video: GalleryVideo; onPlay: (video: GalleryVideo) => void }) {
  return (
    <button
      type="button"
      onClick={() => onPlay(video)}
      className="group flex h-full w-full flex-col overflow-hidden rounded-xl border bg-card text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
    >
      <Thumbnail video={video} sizes={GRID_SIZES} />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="line-clamp-2 text-[0.95rem] leading-snug font-semibold">{video.title}</h3>
        <VideoMeta video={video} className="mt-auto pt-1" />
      </div>
    </button>
  );
}

/** Modal YouTube player. Pass `null` to close. */
export function VideoPlayerDialog({ video, onClose }: { video: GalleryVideo | null; onClose: () => void }) {
  return (
    <Dialog open={video !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl gap-0 overflow-hidden p-0 [&>button:last-child]:top-3 [&>button:last-child]:right-3 [&>button:last-child]:rounded-full [&>button:last-child]:bg-black/60 [&>button:last-child]:p-1.5 [&>button:last-child]:text-white">
        {video && (
          <>
            <div className="aspect-video bg-black">
              <iframe
                key={video.id}
                className="size-full"
                src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.id)}?autoplay=1&rel=0`}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
            <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <DialogTitle className="line-clamp-2 text-base leading-snug">{video.title}</DialogTitle>
                <DialogDescription asChild>
                  <div>
                    <VideoMeta video={video} className="mt-1.5" />
                  </div>
                </DialogDescription>
              </div>
              <a
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-full bg-red-600 px-4 text-sm font-medium text-white shadow-sm transition-colors hover:bg-red-700"
              >
                <YoutubeIcon className="size-4" />
                Watch on YouTube
              </a>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

/** Simple grid of video cards that play in a modal — used on the home and about pages. */
export function VideoGrid({ videos, className }: { videos: GalleryVideo[]; className?: string }) {
  const [playing, setPlaying] = React.useState<GalleryVideo | null>(null);
  return (
    <>
      <ul className={cn("grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4", className)}>
        {videos.map((video) => (
          <li key={video.id}>
            <VideoCard video={video} onPlay={setPlaying} />
          </li>
        ))}
      </ul>
      <VideoPlayerDialog video={playing} onClose={() => setPlaying(null)} />
    </>
  );
}

export function VideoGallery({ videos }: { videos: GalleryVideo[] }) {
  const [query, setQuery] = React.useState("");
  const [filter, setFilter] = React.useState<Filter>("all");
  const [playing, setPlaying] = React.useState<GalleryVideo | null>(null);

  const featured = videos[0];
  const rest = React.useMemo(() => videos.slice(1), [videos]);
  const restShorts = rest.filter((video) => video.isShort).length;

  const filtered = React.useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return rest.filter((video) => {
      if (filter === "videos" && video.isShort) return false;
      if (filter === "shorts" && !video.isShort) return false;
      const haystack = `${video.title} ${video.description}`.toLowerCase();
      return terms.every((term) => haystack.includes(term));
    });
  }, [rest, query, filter]);

  if (!featured) return null;

  const filters: { value: Filter; label: string; count: number }[] = [
    { value: "all", label: "All", count: rest.length },
    { value: "videos", label: "Videos", count: rest.length - restShorts },
    ...(restShorts > 0 ? [{ value: "shorts" as const, label: "Shorts", count: restShorts }] : []),
  ];

  return (
    <>
      {/* ---------------- Featured (latest) video ---------------- */}
      <button
        type="button"
        onClick={() => setPlaying(featured)}
        className="group grid w-full overflow-hidden rounded-2xl border bg-card text-left shadow-sm transition-colors hover:border-primary/40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none lg:grid-cols-[1.4fr_1fr]"
      >
        <Thumbnail video={featured} priority large sizes="(min-width: 1024px) 60vw, 100vw" />
        <div className="flex flex-col justify-center gap-3 p-6 lg:p-8">
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-red-600/10 px-2.5 py-1 text-xs font-semibold text-red-600 dark:text-red-400">
            <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
            Latest upload
          </span>
          <h2 className="text-xl leading-snug font-bold tracking-tight sm:text-2xl">{featured.title}</h2>
          {featured.description && (
            <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">{featured.description}</p>
          )}
          <VideoMeta video={featured} />
          <span className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm">
            <Play className="size-3.5 fill-current" aria-hidden="true" />
            Watch now
          </span>
        </div>
      </button>

      {/* ---------------- Toolbar ---------------- */}
      <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter videos">
          {filters.map((option) => (
            <button
              key={option.value}
              type="button"
              role="tab"
              aria-selected={filter === option.value}
              onClick={() => setFilter(option.value)}
              className={cn(
                "inline-flex h-9 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                filter === option.value
                  ? "border-primary bg-primary text-primary-foreground"
                  : "bg-background text-muted-foreground hover:bg-accent hover:text-foreground",
              )}
            >
              {option.label}
              <span
                className={cn(
                  "rounded-full px-1.5 text-[11px] tabular-nums",
                  filter === option.value ? "bg-white/20" : "bg-muted",
                )}
              >
                {option.count}
              </span>
            </button>
          ))}
        </div>

        <label className="relative block w-full sm:w-72">
          <span className="sr-only">Search videos</span>
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search videos..."
            className="h-10 w-full rounded-full border bg-background pr-9 pl-10 text-sm shadow-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:bg-accent"
              aria-label="Clear search"
            >
              <X className="size-3.5" />
            </button>
          )}
        </label>
      </div>

      {/* ---------------- Grid ---------------- */}
      {filtered.length === 0 ? (
        <p className="mt-10 rounded-xl border border-dashed p-10 text-center text-sm text-muted-foreground">
          No videos match “{query}”.
        </p>
      ) : (
        <ul className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((video) => (
            <li key={video.id}>
              <VideoCard video={video} onPlay={setPlaying} />
            </li>
          ))}
        </ul>
      )}

      <VideoPlayerDialog video={playing} onClose={() => setPlaying(null)} />
    </>
  );
}
