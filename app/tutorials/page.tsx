import { ArrowUpRight, BookOpen } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { VideoGallery } from "@/components/tutorials/video-gallery";
import { Button } from "@/components/ui/button";
import { YoutubeIcon } from "@/components/youtube-icon";
import { getChannelVideos, youtubeChannelUrl } from "@/lib/youtube";

export const metadata: Metadata = {
  title: "Video Tutorials",
  description:
    "Every video from the Enjoy Programming YouTube channel — Flutter, Firebase, AdMob, Google Play Console, AI and app income tutorials in Bangla.",
  alternates: { canonical: "/tutorials" },
};

/** Pick up new YouTube uploads within 10 minutes, without a redeploy. */
export const revalidate = 600;

export default async function TutorialsPage() {
  const { videos, source } = await getChannelVideos();

  return (
    <main>
      <section className="relative overflow-hidden border-b">
        <div className="hero-glow absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto flex w-full max-w-screen-2xl flex-col gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-end md:justify-between lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border bg-background/80 px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm">
              <YoutubeIcon className="size-3.5 text-red-600 dark:text-red-400" />
              Enjoy Programming on YouTube
            </span>
            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">Video Tutorials</h1>
            <p className="mt-3 text-lg text-muted-foreground">
              Watch every tutorial from the channel right here — app development, Google Play Console, AdMob,
              AI tools and earning from apps.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button size="lg" className="rounded-full bg-red-600 px-6 text-white hover:bg-red-700" asChild>
              <a href={`${youtubeChannelUrl}?sub_confirmation=1`} target="_blank" rel="noopener noreferrer">
                <YoutubeIcon className="size-4" />
                Subscribe
              </a>
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-6" asChild>
              <Link href="/docs">
                <BookOpen aria-hidden="true" />
                Read the docs
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-screen-2xl px-4 py-12 sm:px-6 lg:px-8">
        {videos.length > 0 ? (
          <>
            <VideoGallery videos={videos} />
            {source === "rss" && (
              <p className="mt-12 text-center text-sm text-muted-foreground">
                Showing the latest {videos.length} uploads.{" "}
                <a
                  href={`${youtubeChannelUrl}/videos`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 font-medium text-primary underline-offset-4 hover:underline"
                >
                  See all videos on YouTube
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </p>
            )}
          </>
        ) : (
          <div className="rounded-2xl border border-dashed p-12 text-center">
            <YoutubeIcon className="mx-auto size-10 text-red-600 dark:text-red-400" />
            <p className="mt-4 font-semibold">Videos couldn’t be loaded right now</p>
            <p className="mt-1 text-sm text-muted-foreground">Watch them directly on the channel instead.</p>
            <Button className="mt-5 rounded-full" asChild>
              <a href={`${youtubeChannelUrl}/videos`} target="_blank" rel="noopener noreferrer">
                Open YouTube channel
              </a>
            </Button>
          </div>
        )}
      </div>
    </main>
  );
}
