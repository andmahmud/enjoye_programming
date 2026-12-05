import "server-only";

import { siteConfig } from "@/lib/site";

/** Enjoy Programming channel — resolved from https://www.youtube.com/@EnjoyProgramming-1 */
export const YOUTUBE_CHANNEL_ID = "UCbVez5HP8PUYib-1cK9yhLg";

/** Re-fetch the video list at most every 10 minutes (must match `revalidate` in app/tutorials/page.tsx). */
const REVALIDATE_SECONDS = 600;

/**
 * Videos that should never appear on the site (tutorials, home, about).
 * Add a video id here to hide it — the id is the part after "v=" or "/shorts/" in its URL.
 */
const HIDDEN_VIDEO_IDS = new Set<string>([
  "_D54C7wbDy4", // Uddomi promo short
]);

export interface YoutubeVideo {
  id: string;
  title: string;
  description: string;
  /** ISO timestamp */
  publishedAt: string;
  thumbnail: string;
  url: string;
  views?: number;
  /** Formatted duration, e.g. "12:34" (only available through the Data API) */
  duration?: string;
  isShort: boolean;
}

export interface YoutubeVideoList {
  videos: YoutubeVideo[];
  /** "api" = every upload via the YouTube Data API; "rss" = latest 15 from the public feed */
  source: "api" | "rss" | "none";
}

function thumbnailFor(id: string) {
  // hqdefault exists for every video (maxresdefault does not).
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

function watchUrl(id: string, isShort: boolean) {
  return isShort ? `https://www.youtube.com/shorts/${id}` : `https://www.youtube.com/watch?v=${id}`;
}

/* -------------------------------------------------------------------------- */
/*  YouTube Data API v3 (all uploads) — used when YOUTUBE_API_KEY is set       */
/* -------------------------------------------------------------------------- */

/** "PT1H2M3S" → "1:02:03" */
function formatIsoDuration(iso: string): { label: string; seconds: number } | undefined {
  const match = /^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/.exec(iso);
  if (!match) return undefined;
  const [h, m, s] = match.slice(1).map((part) => Number(part ?? 0));
  const pad = (value: number) => String(value).padStart(2, "0");
  return {
    label: h ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`,
    seconds: h * 3600 + m * 60 + s,
  };
}

interface PlaylistItemsResponse {
  nextPageToken?: string;
  items: {
    snippet: {
      title: string;
      description: string;
      publishedAt: string;
      resourceId: { videoId: string };
    };
    contentDetails?: { videoPublishedAt?: string };
  }[];
}

interface VideosResponse {
  items: {
    id: string;
    contentDetails: { duration: string };
    statistics?: { viewCount?: string };
  }[];
}

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url, { next: { revalidate: REVALIDATE_SECONDS, tags: ["youtube"] } });
  if (!response.ok) throw new Error(`YouTube API ${response.status}: ${await response.text()}`);
  return (await response.json()) as T;
}

async function fetchFromApi(apiKey: string): Promise<YoutubeVideo[]> {
  // Every channel's uploads live in a playlist whose id is the channel id with "UC" → "UU".
  const uploadsPlaylist = `UU${YOUTUBE_CHANNEL_ID.slice(2)}`;
  const items: PlaylistItemsResponse["items"] = [];
  let pageToken: string | undefined;

  do {
    const params = new URLSearchParams({
      part: "snippet,contentDetails",
      playlistId: uploadsPlaylist,
      maxResults: "50",
      key: apiKey,
    });
    if (pageToken) params.set("pageToken", pageToken);
    const page = await fetchJson<PlaylistItemsResponse>(
      `https://www.googleapis.com/youtube/v3/playlistItems?${params}`,
    );
    items.push(...page.items);
    pageToken = page.nextPageToken;
  } while (pageToken && items.length < 1000);

  // Durations and view counts come from the videos endpoint, 50 ids at a time.
  const details = new Map<string, VideosResponse["items"][number]>();
  for (let index = 0; index < items.length; index += 50) {
    const ids = items.slice(index, index + 50).map((item) => item.snippet.resourceId.videoId);
    const params = new URLSearchParams({
      part: "contentDetails,statistics",
      id: ids.join(","),
      key: apiKey,
    });
    const page = await fetchJson<VideosResponse>(`https://www.googleapis.com/youtube/v3/videos?${params}`);
    for (const video of page.items) details.set(video.id, video);
  }

  return items
    .filter((item) => details.has(item.snippet.resourceId.videoId)) // drops private / deleted uploads
    .map((item) => {
      const id = item.snippet.resourceId.videoId;
      const detail = details.get(id);
      const duration = detail ? formatIsoDuration(detail.contentDetails.duration) : undefined;
      const isShort = duration ? duration.seconds <= 60 : false;
      const views = detail?.statistics?.viewCount;
      return {
        id,
        title: item.snippet.title,
        description: item.snippet.description,
        publishedAt: item.contentDetails?.videoPublishedAt ?? item.snippet.publishedAt,
        thumbnail: thumbnailFor(id),
        url: watchUrl(id, isShort),
        views: views === undefined ? undefined : Number(views),
        duration: duration?.label,
        isShort,
      };
    });
}

/* -------------------------------------------------------------------------- */
/*  Public RSS feed (no key, latest 15 uploads)                                */
/* -------------------------------------------------------------------------- */

function decodeXml(value: string) {
  return value
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, code: string) => String.fromCodePoint(Number(code)))
    .replace(/&amp;/g, "&");
}

function tag(entry: string, name: string): string | undefined {
  const match = new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`).exec(entry);
  return match ? decodeXml(match[1].trim()) : undefined;
}

async function fetchFromRss(): Promise<YoutubeVideo[]> {
  const response = await fetch(
    `https://www.youtube.com/feeds/videos.xml?channel_id=${YOUTUBE_CHANNEL_ID}`,
    { next: { revalidate: REVALIDATE_SECONDS, tags: ["youtube"] } },
  );
  if (!response.ok) throw new Error(`YouTube RSS ${response.status}`);
  const xml = await response.text();

  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].flatMap(([, entry]) => {
    const id = tag(entry, "yt:videoId");
    if (!id) return [];
    const link = /<link rel="alternate" href="([^"]+)"/.exec(entry)?.[1] ?? "";
    const isShort = link.includes("/shorts/");
    const views = /<media:statistics views="(\d+)"/.exec(entry)?.[1];
    return [
      {
        id,
        title: tag(entry, "title") ?? "Untitled video",
        description: tag(entry, "media:description") ?? "",
        publishedAt: tag(entry, "published") ?? new Date().toISOString(),
        thumbnail: thumbnailFor(id),
        url: watchUrl(id, isShort),
        views: views === undefined ? undefined : Number(views),
        isShort,
      },
    ];
  });
}

/* -------------------------------------------------------------------------- */

/** All channel videos, newest first. Never throws — an empty list means YouTube was unreachable. */
export async function getChannelVideos(): Promise<YoutubeVideoList> {
  const apiKey = process.env.YOUTUBE_API_KEY;
  const sort = (videos: YoutubeVideo[]) =>
    videos
      .filter((video) => !HIDDEN_VIDEO_IDS.has(video.id))
      .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));

  if (apiKey) {
    try {
      return { videos: sort(await fetchFromApi(apiKey)), source: "api" };
    } catch (error) {
      console.error("[youtube] Data API failed, falling back to RSS:", error);
    }
  }

  try {
    return { videos: sort(await fetchFromRss()), source: "rss" };
  } catch (error) {
    console.error("[youtube] RSS feed failed:", error);
    return { videos: [], source: "none" };
  }
}

export const youtubeChannelUrl = siteConfig.youtubeUrl;
