import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/privacy.html",
        destination: "/privacy",
        permanent: true,
      },
      {
        source: "/terms.html",
        destination: "/terms",
        permanent: true,
      },
      {
        source: "/delete-account",
        destination: "/support#delete-account",
        permanent: true,
      },
      {
        source: "/delete-account.html",
        destination: "/support#delete-account",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
