import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-[var(--border-subtle)] bg-[#0A2533] text-white dark:bg-[#0B1213]">
      <div className="relative overflow-hidden border-b border-white/10 bg-gradient-to-b from-[#0F4A42] to-[#0A2533] dark:from-[#103832] dark:to-[#0B1213]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center">
          <div className="max-w-xl">
            <p className="font-mono-telemetry text-xs font-semibold uppercase tracking-widest text-[#3CB39E]">
              {siteConfig.motto}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white">
              {siteConfig.tagline}
            </h2>
            <p className="mt-2 text-sm text-[#CBE3DF]">
              Built exclusively for Android ({siteConfig.app.minSdk}+). Zero ad
              SDKs, foreground-only GPS tracking, and full user data control.
            </p>
          </div>
          <div className="shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-[#064843]/70 p-2 shadow-lg">
            <Image
              src="/images/bg_guest_landscape_bottom.png"
              alt="Alpine hills and uphill runner silhouette"
              width={451}
              height={214}
              className="h-24 w-auto rounded-xl object-cover sm:h-28"
            />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#3CB39E]">
              Turf Run
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
              Real-world closed-loop territory conquest for outdoor runners.
            </p>
            <p className="font-mono-telemetry mt-3 text-xs text-[#94A3B8]">
              {siteConfig.app.packageId} · v{siteConfig.app.version}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#3CB39E]">
              Legal & Trust
            </h3>
            <ul className="mt-3 space-y-1 text-sm">
              <li>
                <Link
                  href="/privacy"
                  className="inline-flex min-h-12 items-center text-[#E2E8F0] hover:text-[#00E676]"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="inline-flex min-h-12 items-center text-[#E2E8F0] hover:text-[#00E676]"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#3CB39E]">
              Support &amp; Data Rights
            </h3>
            <ul className="mt-3 space-y-1 text-sm">
              <li>
                <Link
                  href="/support"
                  className="inline-flex min-h-12 items-center text-[#E2E8F0] hover:text-[#00E676]"
                >
                  Help Center &amp; FAQs
                </Link>
              </li>
              <li>
                <Link
                  href="/support#delete-account"
                  className="inline-flex min-h-12 items-center text-[#F87171] hover:underline"
                >
                  Web Account Deletion Portal
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#3CB39E]">
              Contact
            </h3>
            <ul className="mt-3 space-y-1 text-sm">
              <li>
                <a
                  href={`mailto:${siteConfig.supportEmail}`}
                  className="inline-flex min-h-12 items-center text-[#E2E8F0] hover:text-[#00E676]"
                >
                  {siteConfig.supportEmail}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.githubRepoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center text-[#E2E8F0] hover:text-[#00E676]"
                >
                  GitHub Repository
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#94A3B8] sm:flex-row sm:items-center">
          <p>
            &copy; 2026 {siteConfig.legalEntity} · {siteConfig.jurisdiction}.
            All rights reserved.
          </p>
          <p>
            Map tiles &amp; imagery in-app powered by{" "}
            <a
              href="https://www.openstreetmap.org/copyright"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white"
            >
              OpenStreetMap contributors
            </a>{" "}
            and USGS.
          </p>
        </div>
      </div>
    </footer>
  );
}
