import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  cacheComponents: true,
  partialPrefetching: true,
  // These were separate pages before the site became one page; keep old links working.
  async redirects() {
    return ["work", "about", "contact"].map((id) => ({
      source: `/${id}`,
      destination: `/#${id}`,
      permanent: false,
    }));
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
