/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  images: { unoptimized: true },
  async redirects() {
    return [
      { source: "/page/1", destination: "/", permanent: true },
      { source: "/comments/feed", destination: "/feed/", permanent: true },
      { source: "/author/seek-wisdom/page/1", destination: "/author/seek-wisdom/", permanent: true },
      { source: "/goods", destination: "/practice/", permanent: false },
      { source: "/goods/", destination: "/practice/", permanent: false },
      { source: "/merch", destination: "/practice/", permanent: false },
      { source: "/merch/", destination: "/practice/", permanent: false },
      { source: "/youtube", destination: "/watch/", permanent: false },
      { source: "/youtube/", destination: "/watch/", permanent: false },
      { source: "/videos", destination: "/watch/", permanent: false },
      { source: "/videos/", destination: "/watch/", permanent: false },
      { source: "/quotes", destination: "/read/", permanent: false },
      { source: "/quotes/", destination: "/read/", permanent: false },
      { source: "/shop", destination: "/practice/", permanent: false },
      { source: "/shop/", destination: "/practice/", permanent: false },
    ];
  },
};

export default nextConfig;
