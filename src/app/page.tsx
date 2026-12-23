import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Lock,
  MapPin,
  ShieldCheck,
  Smartphone,
  Trash2,
  Trophy,
} from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

const rpgTiers = [
  {
    name: "Iron",
    role: "Rookie Runner",
    src: "/images/badge_iron.png",
    w: 101,
    h: 150,
  },
  {
    name: "Bronze",
    role: "Pathfinder",
    src: "/images/badge_bronze.png",
    w: 142,
    h: 150,
  },
  {
    name: "Silver",
    role: "Trail Blazer",
    src: "/images/badge_silver.png",
    w: 141,
    h: 160,
  },
  {
    name: "Gold",
    role: "Turf Explorer",
    src: "/images/badge_gold.png",
    w: 142,
    h: 171,
  },
  {
    name: "Amethyst",
    role: "Territory Commander",
    src: "/images/badge_amethyst.png",
    w: 141,
    h: 175,
  },
  {
    name: "Diamond",
    role: "Turf Warlord",
    src: "/images/badge_diamond.png",
    w: 141,
    h: 212,
  },
] as const;

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-gradient-to-b from-[#EDF6F5] via-[#F2F6FB] to-[#F4F7F9] dark:from-[#0D2120] dark:via-[#0F1718] dark:to-[#0F1718]">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:py-20">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#CBE3DF] bg-white/80 px-3.5 py-1.5 text-xs font-bold tracking-wide text-[#0F4A42] shadow-2xs dark:border-[#2D3A3C] dark:bg-[#1A2426] dark:text-[#3CB39E]">
              <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                NATIVE ANDROID · {siteConfig.app.minSdk.toUpperCase()}+
              </span>
            </div>

            <div className="mt-6 flex items-center gap-4">
              <Image
                src="/images/turf-run-brand.jpg"
                alt="Turf Run — Run, Explore, Own More mountain peaks and runner emblem"
                width={1024}
                height={492}
                className="h-24 w-auto rounded-2xl border border-[var(--border-subtle)] shadow-sm sm:h-28"
                priority
              />
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
              {siteConfig.tagline}
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-[var(--text-secondary)]">
              Turn every outdoor run into a real-world territory conquest on
              Android. Trace closed loops via foreground GPS, defend active
              turf, unlock 25 progression badges, and stay protected by
              transparent privacy controls.
            </p>
            <p className="font-mono-telemetry mt-3 text-xs font-semibold uppercase tracking-widest text-[var(--brand-primary)]">
              SMALL STEPS. BIGGER TERRITORIES. · {siteConfig.motto}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/privacy"
                className="inline-flex min-h-12 items-center gap-2 rounded-2xl bg-[var(--brand-primary)] px-6 py-3 text-sm font-bold text-[var(--brand-on-primary)] shadow-sm transition-opacity hover:opacity-90"
              >
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Privacy &amp; Data Practices</span>
              </Link>
              <Link
                href="/terms"
                className="inline-flex min-h-12 items-center gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-6 py-3 text-sm font-bold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-alt)]"
              >
                <span>Terms &amp; Fair Play</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/support#delete-account"
                className="inline-flex min-h-12 items-center gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-semibold text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-surface-alt)] hover:text-[var(--text-primary)]"
              >
                <Trash2
                  className="h-4 w-4 text-[var(--danger-text)]"
                  aria-hidden="true"
                />
                <span>Account Deletion</span>
              </Link>
            </div>

            <div className="mt-6 inline-flex flex-wrap items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-xs text-[var(--text-secondary)]">
              <span className="inline-flex items-center gap-1.5 font-bold text-[var(--text-primary)]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#00A876] dark:bg-[#00E676]" />
                Android Release v{siteConfig.app.version}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                Google Play distribution · Other platforms not yet released
              </span>
            </div>
          </div>

          {/* Tactical Territory Conquest Card (Mirrors Android HUD) */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-3xl border border-[#2D3A3C] bg-[#0F1718] p-6 text-white shadow-xl">
              <div className="pointer-events-none absolute inset-0 opacity-15">
                <Image
                  src="/images/login_bg.jpg"
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F1718] via-[#0F1718]/75 to-transparent" />
              </div>
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#162E28] px-3 py-1 text-xs font-bold text-[#00E676]">
                    <span className="h-2 w-2 rounded-full bg-[#00E676]" />
                    FOREGROUND GPS ACTIVE
                  </span>
                  <span className="font-mono-telemetry rounded-lg border border-white/15 bg-[#1A2426]/90 px-2.5 py-1 text-xs text-[#A0B2B0]">
                    #TR-8K4M2P
                  </span>
                </div>

                {/* Closed-Loop Vector Preview */}
                <div className="mt-5 rounded-2xl border border-[#2D3A3C] bg-[#162022]/90 p-4">
                  <svg
                    viewBox="0 0 320 150"
                    role="img"
                    aria-label="Illustration of a closed-loop GPS running territory polygon"
                    className="h-36 w-full"
                  >
                    <defs>
                      <linearGradient
                        id="turfFill"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="100%"
                      >
                        <stop
                          offset="0%"
                          stopColor="#00E676"
                          stopOpacity="0.32"
                        />
                        <stop
                          offset="100%"
                          stopColor="#3CB39E"
                          stopOpacity="0.12"
                        />
                      </linearGradient>
                    </defs>
                    {/* Subtle street grid */}
                    <g stroke="#2D3A3C" strokeWidth="1" opacity="0.65">
                      <line x1="20" y1="30" x2="300" y2="30" />
                      <line x1="20" y1="75" x2="300" y2="75" />
                      <line x1="20" y1="120" x2="300" y2="120" />
                      <line x1="80" y1="15" x2="80" y2="135" />
                      <line x1="160" y1="15" x2="160" y2="135" />
                      <line x1="240" y1="15" x2="240" y2="135" />
                    </g>
                    {/* Safe Zone exclusion circle */}
                    <circle
                      cx="58"
                      cy="108"
                      r="18"
                      fill="#1E282A"
                      fillOpacity="0.7"
                      stroke="#3CB39E"
                      strokeDasharray="4 3"
                      strokeWidth="1.5"
                    />
                    <text
                      x="41"
                      y="138"
                      fill="#A0B2B0"
                      fontSize="9"
                      fontFamily="monospace"
                    >
                      SAFE ZONE
                    </text>
                    {/* Claimed Territory Polygon */}
                    <polygon
                      points="95,42 185,26 262,56 244,116 142,118 102,82"
                      fill="url(#turfFill)"
                      stroke="#00E676"
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />
                    <circle cx="95" cy="42" r="5" fill="#00E676" />
                    <circle cx="102" cy="82" r="4" fill="#FFD700" />
                  </svg>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-3 text-left">
                  <div className="rounded-2xl border border-[#2D3A3C] bg-[#1A2426]/90 p-3">
                    <p className="text-[11px] font-medium text-[#A0B2B0]">
                      Territory Bounds
                    </p>
                    <p className="font-mono-telemetry mt-1 text-sm font-bold text-[#00E676]">
                      50m²–2km²
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#2D3A3C] bg-[#1A2426]/90 p-3">
                    <p className="text-[11px] font-medium text-[#A0B2B0]">
                      Grace / Decay
                    </p>
                    <p className="font-mono-telemetry mt-1 text-sm font-bold text-white">
                      48h / 72h
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#2D3A3C] bg-[#1A2426]/90 p-3">
                    <p className="text-[11px] font-medium text-[#A0B2B0]">
                      Speed Cap
                    </p>
                    <p className="font-mono-telemetry mt-1 text-sm font-bold text-[#FFD700]">
                      54 km/h
                    </p>
                  </div>
                </div>

                <p className="mt-4 rounded-xl bg-[#0F1718]/75 px-3 py-2 text-xs leading-relaxed text-[#CBD5E1]">
                  Foreground tracking runs only while a workout is active via{" "}
                  <code className="font-mono-telemetry text-white">
                    RunTrackingService
                  </code>{" "}
                  with an ongoing notification and private Safe Zone masking.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono-telemetry text-xs font-bold uppercase tracking-widest text-[var(--brand-primary)]">
            HOW TURF RUN WORKS
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
            Built for Outdoor Runners &amp; Fair Play
          </h2>
          <p className="mt-3 text-base text-[var(--text-secondary)]">
            Every rule and safeguard on this portal reflects the live
            implementation of{" "}
            <code className="font-mono-telemetry text-xs">
              {siteConfig.app.packageId}
            </code>
            .
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-2xs">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8F8F2] text-[#007A52] dark:bg-[#162E28] dark:text-[#00E676]">
              <MapPin className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-xl font-bold text-[var(--text-primary)]">
              Closed-Loop Territory Capture
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              Record at least 50 meters and 30 seconds, close a loop within 150
              meters (or an internal loop), and claim simple polygons from 50 m²
              up to 2.0 km². Territories stay at 100% for 48 hours before
              decaying continuously to zero at 72 hours.
            </p>
          </div>

          <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-2xs">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FEF7E6] text-[#B45309] dark:bg-[#2E2718] dark:text-[#FFD700]">
              <Trophy className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-xl font-bold text-[var(--text-primary)]">
              25 RPG Badges &amp; Quarterly Seasons
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              Earn XP across five progression ladders (Runs, Distance,
              Territory, Calories, Speed), climb seasonal leaderboards reset
              quarterly (Jan 1, Apr 1, Jul 1, Oct 1 UTC), and connect with
              friends using your 6-character{" "}
              <span className="font-mono-telemetry font-semibold">
                #TR-XXXXXX
              </span>{" "}
              Runner Tag.
            </p>
          </div>

          <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-2xs">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E0F2FE] text-[#0369A1] dark:bg-[#16293D] dark:text-[#38BDF8]">
              <Lock className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-xl font-bold text-[var(--text-primary)]">
              Privacy-First &amp; Anti-Cheat Verified
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              Zero ad SDKs, no covert background location tracking, AES-256-GCM
              encrypted offline route files (purged after 7 days), configurable
              Safe Zones, and automated anti-cheat guards enforcing a 15.0 m/s
              (54 km/h) speed ceiling and mock-GPS filtering.
            </p>
          </div>
        </div>
      </section>

      {/* RPG Tier Showcase using actual Android PNG shields */}
      <section className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-telemetry text-xs font-bold uppercase tracking-widest text-[var(--brand-primary)]">
                RUNNER PROGRESSION
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                Shield Tiers &amp; Runner Archetypes
              </h2>
            </div>
            <p className="text-sm text-[var(--text-secondary)]">
              Assets synced directly from Turf Run Android
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {rpgTiers.map((tier) => (
              <div
                key={tier.name}
                className="flex flex-col items-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 text-center"
              >
                <div className="flex h-20 items-center justify-center">
                  <Image
                    src={tier.src}
                    alt={`${tier.name} tier badge`}
                    width={tier.w}
                    height={tier.h}
                    className="h-16 w-auto object-contain"
                  />
                </div>
                <p className="mt-3 text-sm font-bold text-[var(--text-primary)]">
                  {tier.name}
                </p>
                <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                  {tier.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Legal & Support Routing Strip */}
      <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-6">
        <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <h2 className="text-2xl font-extrabold text-[var(--text-primary)]">
                Transparency, Policies &amp; Runner Support
              </h2>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Review how Turf Run collects GPS data, governs fair play, or
                request full account deletion.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 self-start rounded-full bg-[#EDF6F5] px-3.5 py-1.5 text-xs font-bold text-[#007A52] dark:bg-[#162E28] dark:text-[#00E676]">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              Google Play Data Safety Ready
            </span>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <Link
              href="/privacy"
              className="group flex min-h-12 flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-5 transition-colors hover:border-[var(--brand-primary)]"
            >
              <div>
                <h3 className="text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--brand-primary)]">
                  Privacy Policy
                </h3>
                <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                  Foreground GPS disclosures, Safe Zones, Firebase processors,
                  AES-256-GCM local encryption, and retention windows.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[var(--brand-primary)]">
                Read Privacy Policy{" "}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>

            <Link
              href="/terms"
              className="group flex min-h-12 flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-5 transition-colors hover:border-[var(--brand-primary)]"
            >
              <div>
                <h3 className="text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--brand-primary)]">
                  Terms &amp; Conditions
                </h3>
                <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                  Age 13+ eligibility, territory capture &amp; 48h–72h decay
                  rules, anti-cheat ban rules, and physical safety disclaimers.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[var(--brand-primary)]">
                Read Terms &amp; Conditions{" "}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>

            <Link
              href="/support#delete-account"
              className="group flex min-h-12 flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-5 transition-colors hover:border-[var(--danger-text)]"
            >
              <div>
                <h3 className="text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--danger-text)]">
                  Support &amp; Account Deletion
                </h3>
                <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                  FAQs, bug report template, direct contact at{" "}
                  {siteConfig.supportEmail}, and web account deletion portal.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[var(--danger-text)]">
                Open Support &amp; Deletion{" "}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
