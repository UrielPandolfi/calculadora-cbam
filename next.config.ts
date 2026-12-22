import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Vinext serves public/index.html at / directly. Use the same document in Next.js.
  async rewrites() {
    return [{ source: "/", destination: "/index.html" }];
  },
  async redirects() {
    // Keep links to existing exercises working after moving the original home.
    return ["plan", "session"].map((key) => ({
      source: "/",
      has: [{ type: "query" as const, key, value: "1" }],
      destination: "/emprendedores",
      permanent: false,
    }));
  },
};

export default nextConfig;
