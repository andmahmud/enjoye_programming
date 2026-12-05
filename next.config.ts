import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typedRoutes: false,
  allowedDevOrigins: ["10.2.0.2"],
  async redirects() {
    return [{ source: "/study-ai/tools", destination: "/study-ai", permanent: true }];
  },
  images: {
    // YouTube video thumbnails on /tutorials
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" }],
  },
};

export default nextConfig;
