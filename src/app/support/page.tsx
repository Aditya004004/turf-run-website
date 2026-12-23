import type { Metadata } from "next";
import {
  Bug,
  ChevronDown,
  HelpCircle,
  Mail,
  Shield,
  Trash2,
} from "lucide-react";
import { AccountDeletionPortal } from "@/components/AccountDeletionPortal";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Support & Account Deletion",
  description:
    "Turf Run Help Center, gameplay & GPS FAQs, bug reporting guide, and Google Play compliant web account deletion portal.",
};

const faqCategories = [
  {
    category: "Territory & Closed-Loop Rules",
    items: [
      {
        q: "Why didn't my run claim a virtual territory?",
        a: "A run must cover at least 50 meters and last 30 seconds or longer. To capture territory, your loop perimeter must exceed 100 m, start and end within 150 m (or form a valid closed internal loop), cover between 50 m² and 2.0 km², and stay within the 15.0 m/s (54 km/h) anti-cheat speed limit.",
      },
      {
        q: "How does territory strength and 48h–72h decay work?",
        a: "Claimed territories remain at 100% strength during an initial 48-hour grace period. From hour 48 to hour 72 without defense, strength decays continuously down to 0% (or expires automatically if the remaining area falls below 50 m²).",
      },
      {
        q: "When do competitive seasons reset and how do badges unlock?",
        a: "Competitive seasons reset quarterly on January 1, April 1, July 1, and October 1 (UTC). Turf Run includes 25 core achievements across five ladders (Runs, Distance, Territory, Calories, Speed) unlocking Iron through Amethyst/Diamond shields and XP.",
      },
    ],
  },
  {
    category: "GPS Tracking, Battery & Privacy",
    items: [
      {
        q: "Why does Turf Run show an ongoing notification during runs?",
        a: "Turf Run uses an Android Foreground Service (FOREGROUND_SERVICE_LOCATION) via RunTrackingService so GPS coordinates continue recording reliably while your screen is locked. It never collects covert background location when idle or paused.",
      },
      {
        q: "How can I prevent Android from pausing GPS mid-run?",
        a: "Keep Android Location set to High Accuracy, grant 'While using the app' location permission when starting a run, and disable aggressive OEM battery optimization for Turf Run if your device suspends foreground services.",
      },
      {
        q: "How do Safe Zones and visibility toggles protect my privacy?",
        a: "Circular Safe Zones ignore active GPS coordinates around sensitive locations (such as home or work) so they never appear on public territory maps. In Settings > Privacy & Visibility, you can also toggle Public Profile and Show on Leaderboard.",
      },
    ],
  },
  {
    category: "Accounts, Guest Mode & Friends",
    items: [
      {
        q: "Why can't I start a run or add friends in Guest Mode?",
        a: "Guest Exploration Mode uses Firebase Anonymous Authentication for read-only map and leaderboard browsing. To record runs, claim territory, or connect via #TR-XXXXXX Runner Tags, create a registered account with Email/Password or Google Sign-In.",
      },
      {
        q: "How do I find and add friends with a Runner Tag?",
        a: "Every registered runner has a unique 6-character tag formatted like #TR-XXXXXX on their Profile and Friends screens. Enter a friend's Runner Tag in the Friends tab to send a request.",
      },
    ],
  },
];

export default function SupportPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-6 lg:py-14">
      {/* Header Banner */}
      <div className="rounded-3xl border border-[var(--border-subtle)] bg-gradient-to-br from-[#0F4A42] via-[#134E4A] to-[#064843] p-6 text-white shadow-sm sm:p-10">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#A7F3D0]">
          <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
          Runner Support Center
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
          Support, FAQs &amp; Account Deletion
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#E2F7EE]">
          Get answers about GPS loop validation, territory decay, bug reporting,
          privacy requests, and permanent account deletion for Turf Run on
          Android (v{siteConfig.app.version}).
        </p>

        {/* Quick Action Cards */}
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          <a
            href="#bug-report"
            className="flex min-h-12 flex-col justify-between rounded-2xl border border-white/20 bg-white/10 p-5 transition-colors hover:bg-white/15"
          >
            <div className="flex items-center gap-2.5 text-sm font-bold text-white">
              <Bug className="h-4 w-4 text-[#A7F3D0]" aria-hidden="true" />
              <span>Report a Bug</span>
            </div>
            <p className="mt-1.5 text-xs text-[#D1FAE5]">
              Diagnostic checklist &amp; issue reporting channels
            </p>
          </a>

          <a
            href="#delete-account"
            className="flex min-h-12 flex-col justify-between rounded-2xl border border-[#F87171]/50 bg-[#351A1A]/75 p-5 transition-colors hover:bg-[#492222]/85"
          >
            <div className="flex items-center gap-2.5 text-sm font-bold text-white">
              <Trash2 className="h-4 w-4 text-[#FCA5A5]" aria-hidden="true" />
              <span>Account Deletion</span>
            </div>
            <p className="mt-1.5 text-xs text-[#FECACA]">
              In-app steps &amp; web deletion request portal
            </p>
          </a>

          <a
            href={`mailto:${siteConfig.supportEmail}?subject=Privacy%20Inquiry`}
            className="flex min-h-12 flex-col justify-between rounded-2xl border border-white/20 bg-white/10 p-5 transition-colors hover:bg-white/15"
          >
            <div className="flex items-center gap-2.5 text-sm font-bold text-white">
              <Shield className="h-4 w-4 text-[#A7F3D0]" aria-hidden="true" />
              <span>Privacy &amp; Data Inquiry</span>
            </div>
            <p className="mt-1.5 text-xs text-[#D1FAE5]">
              Email {siteConfig.supportEmail}
            </p>
          </a>
        </div>
      </div>

      {/* Categorized Accordion FAQ */}
      <section aria-labelledby="faq-heading">
        <div className="max-w-2xl">
          <h2
            id="faq-heading"
            className="text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl"
          >
            Frequently Asked Questions
          </h2>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Answers reflect the exact logic running inside Turf Run v
            {siteConfig.app.version}.
          </p>
        </div>

        <div className="mt-6 space-y-8">
          {faqCategories.map((group) => (
            <div key={group.category}>
              <h3 className="font-mono-telemetry text-xs font-bold uppercase tracking-wider text-[var(--brand-primary)]">
                {group.category}
              </h3>
              <div className="mt-3 space-y-3">
                {group.items.map((faq) => (
                  <details
                    key={faq.q}
                    className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
                  >
                    <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-bold text-[var(--text-primary)] sm:text-base">
                      <span>{faq.q}</span>
                      <ChevronDown
                        className="h-5 w-5 shrink-0 text-[var(--text-secondary)] transition-transform group-open:rotate-180"
                        aria-hidden="true"
                      />
                    </summary>
                    <div className="border-t border-[var(--border-subtle)] px-5 py-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {faq.a}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bug Report Section */}
      <section
        id="bug-report"
        aria-labelledby="bug-report-heading"
        className="scroll-mt-24 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-xs sm:p-10"
      >
        <h2
          id="bug-report-heading"
          className="text-2xl font-extrabold tracking-tight text-[var(--text-primary)]"
        >
          Report a Bug or GPS Issue
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          To help us diagnose issues quickly, please include these details when
          reaching out:
        </p>
        <ul className="mt-4 grid gap-3 text-sm text-[var(--text-primary)] sm:grid-cols-2">
          <li className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-3">
            <strong>App Version:</strong> Found under Settings &gt; About
          </li>
          <li className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-3">
            <strong>Device &amp; Android OS:</strong> Model name and Android
            version (e.g. Android 15)
          </li>
          <li className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-3">
            <strong>Runner Tag:</strong> Your{" "}
            <code className="font-mono-telemetry">#TR-XXXXXX</code> ID (never
            share passwords)
          </li>
          <li className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-3">
            <strong>Steps &amp; Context:</strong> Screen name, GPS accuracy
            status, and screenshots
          </li>
        </ul>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={`mailto:${siteConfig.supportEmail}?subject=${encodeURIComponent(
              "Turf Run Bug Report"
            )}&body=${encodeURIComponent(
              "App Version (Settings > About): \nAndroid OS & Device Model: \nRunner Tag (#TR-XXXXXX): \nSteps to Reproduce:\n1. \n2. \n"
            )}`}
            className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[var(--brand-primary)] px-5 py-3 text-sm font-bold text-[var(--brand-on-primary)] transition-opacity hover:opacity-90"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Email {siteConfig.supportEmail}</span>
          </a>
          <a
            href={`${siteConfig.githubRepoUrl}/issues`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-5 py-3 text-sm font-bold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-alt)]"
          >
            <span>Open GitHub Issues</span>
          </a>
        </div>
      </section>

      {/* Account Deletion Portal */}
      <AccountDeletionPortal />
    </div>
  );
}
