export const siteConfig = {
  name: "TURF RUN",
  tagline: "Run. Capture. Dominate.",
  motto: "Run • Explore • Own More",
  description:
    "Real-world GPS territory conquest on Android. Run outdoors to close loops, claim local territories, earn 25 RPG badges, and compete with full privacy transparency.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://turf-run-website.vercel.app",
  supportEmail: "turfrun1@gmail.com",
  legalEntity: "Turf Run (Independent Developer)",
  jurisdiction: "India",
  githubRepoUrl: "https://github.com/Aditya004004/Turf_Run",
  lastUpdated: "December 22, 2026",
  app: {
    packageId: "com.aditya.turfrun",
    version: "1.4.14",
    minSdk: "Android 8.0 (API 26)",
    targetSdk: "Android 16 (API 36)",
  },
  navLinks: [
    { href: "/", label: "Overview" },
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms & Conditions" },
    { href: "/support", label: "Support" },
  ],
} as const;
