import type { NextConfig } from "next";

const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337";
const { hostname, protocol, port } = new URL(strapiUrl);

const remotePattern = {
  protocol: protocol.replace(":", "") as "http" | "https",
  port: port || undefined,
  pathname: "/uploads/**" as const,
};

const isDev = process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
  images: {
    // Next.js 16 blocks localhost/127.0.0.1 images by default (SSRF protection).
    // Required for local Strapi uploads during development only.
    dangerouslyAllowLocalIP: isDev,
    remotePatterns: [
      { ...remotePattern, hostname },
      // Allow 127.0.0.1 when env uses localhost (Windows dev)
      ...(hostname === "localhost"
        ? [{ ...remotePattern, hostname: "127.0.0.1" }]
        : []),
    ],
  },
};

export default nextConfig;
