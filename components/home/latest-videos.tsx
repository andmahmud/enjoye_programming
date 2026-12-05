import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { VideoGrid } from "@/components/tutorials/video-gallery";
import { Button } from "@/components/ui/button";
import { YoutubeIcon } from "@/components/youtube-icon";
import { getChannelVideos, youtubeChannelUrl } from "@/lib/youtube";

/** Latest uploads from the YouTube channel. Renders nothing if YouTube is unreachable. */
export async function LatestVideos({ limit = 4 }: { limit?: number }) {
  const { videos } = await getChannelVideos();
  if (videos.length === 0) return null;

  return (
    <section className="border-t py-16 sm:py-20">
      <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-red-600 dark:text-red-400">
              <YoutubeIcon className="size-4" />
              Fresh on YouTube
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">Latest Video Tutorials</h2>
            <p className="mt-2 text-muted-foreground">
              New uploads from the channel — click any video to watch it right here.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <Button variant="outline" className="rounded-full" asChild>
              <Link href="/tutorials">
                View all videos
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button className="rounded-full bg-red-600 text-white hover:bg-red-700" asChild>
              <a href={`${youtubeChannelUrl}?sub_confirmation=1`} target="_blank" rel="noopener noreferrer">
                <YoutubeIcon className="size-4" />
                Subscribe
              </a>
            </Button>
          </div>
        </div>

        <VideoGrid videos={videos.slice(0, limit)} className="mt-8" />
      </div>
    </section>
  );
}
