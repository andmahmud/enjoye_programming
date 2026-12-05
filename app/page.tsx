import { Hero } from "@/components/home/hero";
import { LatestVideos } from "@/components/home/latest-videos";
import { LearnDevelopment } from "@/components/home/learn-development";
import { MonetizationSection } from "@/components/home/monetization-section";
import { PopularTopics } from "@/components/home/popular-topics";
import { ToolsSection } from "@/components/home/tools-section";

/** Refresh the "Latest Video Tutorials" row within 10 minutes of a new upload. */
export const revalidate = 600;

export default function HomePage() {
  return (
    <main>
      <Hero />
      <LatestVideos />
      <PopularTopics />
      <LearnDevelopment />
      <MonetizationSection />
      <ToolsSection />
    </main>
  );
}
