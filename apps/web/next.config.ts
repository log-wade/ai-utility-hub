import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  transpilePackages: ["@nextgen/ui", "@nextgen/config"],
  outputFileTracingRoot: path.join(__dirname, "../.."),
  async redirects() {
    return [{ source: "/portal", destination: "/portal/", permanent: true }];
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/portal", destination: "/portal/index.html" },
        { source: "/portal/", destination: "/portal/index.html" },
      ],
    };
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
