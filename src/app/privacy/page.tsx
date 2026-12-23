import type { Metadata } from "next";
import Link from "next/link";
import { LegalShell, type TocSection } from "@/components/LegalShell";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Turf Run handles foreground GPS tracking, Firebase processing, Safe Zones, AES-256-GCM local encryption, retention windows, and account deletion.",
};

const sections: TocSection[] = [
  { id: "scope", label: "1. Scope & Definitions" },
  { id: "data-collected", label: "2. Information We Collect" },
  { id: "foreground-location", label: "3. Foreground GPS Guarantee" },
  { id: "safe-zones-controls", label: "4. Safe Zones & Controls" },
  { id: "data-usage", label: "5. Usage & Anti-Cheat" },
  { id: "third-party-services", label: "6. Third-Party Processors" },
  { id: "security-retention", label: "7. Security & Retention" },
  { id: "deletion-rights", label: "8. Deletion & User Rights" },
  { id: "childrens-privacy", label: "9. Children’s Privacy" },
  { id: "updates-contact", label: "10. Updates & Contact" },
];

export default function PrivacyPage() {
  return (
    <LegalShell
      badge="Privacy Policy"
      title="Turf Run Privacy Policy"
      subtitle="Turf Run is committed to transparent, privacy-respecting outdoor fitness gameplay. Every disclosure below reflects the exact permissions, Firebase collections, and on-device protections built into the Android application."
      highlights={[
        "Foreground GPS Only (No Background Tracking)",
        "AES-256-GCM Encrypted Local Route Cache",
        "Zero Ads · Never Sell Personal Data",
        "Instant In-App & Web Account Deletion",
      ]}
      sections={sections}
    >
      <div className="space-y-10 text-sm leading-7 text-[var(--text-secondary)] sm:text-base">
        <div className="rounded-2xl border border-[#CBE3DF] bg-[#EDF6F5] p-5 text-[#0A2533] dark:border-[#234B45] dark:bg-[#122624] dark:text-[#E4EAE9]">
          <p className="font-bold">At-a-Glance Summary</p>
          <p className="mt-1.5 text-sm leading-relaxed">
            Turf Run (
            <code className="font-mono-telemetry">
              {siteConfig.app.packageId}
            </code>
            ) does <strong>not</strong> declare{" "}
            <code className="font-mono-telemetry">
              ACCESS_BACKGROUND_LOCATION
            </code>{" "}
            and never tracks your movements silently when a run is paused or
            stopped. Location is recorded solely while an active workout session
            is running with a persistent Android notification visible in your
            status bar.
          </p>
        </div>

        <section id="scope">
          <h2 className="border-b border-[var(--border-subtle)] pb-2 text-xl font-bold text-[var(--text-primary)]">
            1. Scope &amp; Definitions
          </h2>
          <p className="mt-3">
            This Privacy Policy applies to the <strong>Turf Run</strong> native
            Android mobile application (operated by{" "}
            <strong>{siteConfig.legalEntity}</strong>) and this public companion
            website.
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              <strong>Registered Runners:</strong> Users who sign up with Email
              &amp; Password or Google Sign-In. Registered accounts can record
              runs, claim virtual territories, earn XP and badges, and add
              friends.
            </li>
            <li>
              <strong>Guest Exploration Mode:</strong> Users browsing via
              Firebase Anonymous Authentication. Guests can view public maps and
              leaderboards only; security rules prevent guest sessions from
              uploading workouts, claiming territory, or initiating friend
              requests.
            </li>
          </ul>
        </section>

        <section id="data-collected">
          <h2 className="border-b border-[var(--border-subtle)] pb-2 text-xl font-bold text-[var(--text-primary)]">
            2. Information We Collect
          </h2>

          <h3 className="mt-5 text-base font-bold text-[var(--text-primary)]">
            A. Active Workout Location Telemetry
          </h3>
          <p className="mt-2">
            When you explicitly start an outdoor run, Turf Run collects precise
            and coarse geographic coordinates (
            <code className="font-mono-telemetry">ACCESS_FINE_LOCATION</code>{" "}
            and{" "}
            <code className="font-mono-telemetry">ACCESS_COARSE_LOCATION</code>
            ), timestamps, and speed estimates to trace your path, validate
            closed loops, and calculate territory polygons. Before cloud upload,
            route coordinates are simplified using the Douglas-Peucker algorithm
            (3.3 m tolerance).
          </p>

          <h3 className="mt-5 text-base font-bold text-[var(--text-primary)]">
            B. Fitness, Activity &amp; Optional Biometric Metrics
          </h3>
          <ul className="mt-2 list-disc space-y-2 pl-5">
            <li>
              Workout summaries including distance, duration, average/maximum
              pace and speed, estimated calories burned, XP earned, and claimed
              territory geometries.
            </li>
            <li>
              Optional height and weight inputs provided by you for Body Mass
              Index (BMI) calculation and MET-based calorie estimation.
            </li>
          </ul>

          <h3 className="mt-5 text-base font-bold text-[var(--text-primary)]">
            C. Account &amp; Profile Records (Private vs. Public Separation)
          </h3>
          <ul className="mt-2 list-disc space-y-2 pl-5">
            <li>
              <strong>
                Private Profile (
                <code className="font-mono-telemetry">
                  users/&#123;uid&#125;/private/profile
                </code>
                ):
              </strong>{" "}
              Strictly restricted to your authenticated user ID. Stores email
              address, date of birth, gender selection, optional height/weight,
              bio, Firebase Cloud Messaging token (
              <code className="font-mono-telemetry">fcmToken</code>),
              notification preference, privacy toggles, Safe Zone
              coordinates/radius, and account creation timestamp.
            </li>
            <li>
              <strong>
                Public Profile (
                <code className="font-mono-telemetry">
                  users/&#123;uid&#125;/public/profile
                </code>
                ):
              </strong>{" "}
              Readable by authenticated Turf Run players. Stores your UID,
              unique 6-character Runner Tag (
              <code className="font-mono-telemetry">#TR-XXXXXX</code>), display
              name, preset avatar or uploaded profile image (
              <code className="font-mono-telemetry">
                profile_images/&#123;uid&#125;.jpg
              </code>
              ), faction, friends list, unlocked achievements, seasonal stats,
              and aggregated totals.
            </li>
          </ul>

          <h3 className="mt-5 text-base font-bold text-[var(--text-primary)]">
            D. Optional Step Cadence &amp; Crash Diagnostics
          </h3>
          <p className="mt-2">
            The run session engine supports optional hardware step detection (
            <code className="font-mono-telemetry">
              Sensor.TYPE_STEP_DETECTOR
            </code>
            ) only if Android{" "}
            <code className="font-mono-telemetry">ACTIVITY_RECOGNITION</code>{" "}
            permission is granted (this permission is not currently declared or
            requested in the app manifest). Crash reports and non-fatal
            diagnostics are collected via Firebase Crashlytics to maintain app
            stability.
          </p>
        </section>

        <section id="foreground-location">
          <h2 className="border-b border-[var(--border-subtle)] pb-2 text-xl font-bold text-[var(--text-primary)]">
            3. Foreground Location &amp; &ldquo;No Covert Background
            Tracking&rdquo; Guarantee
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              <strong>Explicit Consent Modal:</strong> Location collection
              starts only after a registered runner reviews the in-app Location
              Tracking Permission disclosure and explicitly taps to start a run.
            </li>
            <li>
              <strong>Persistent Foreground Service:</strong> Active GPS
              tracking executes inside{" "}
              <code className="font-mono-telemetry">RunTrackingService</code>{" "}
              using{" "}
              <code className="font-mono-telemetry">
                FOREGROUND_SERVICE_LOCATION
              </code>
              , displaying a continuous status-bar notification with elapsed
              time, distance, GPS status, and Pause/Resume/Finish controls.
            </li>
            <li>
              <strong>Immediate Termination:</strong> GPS polling stops
              immediately when you pause, finish, discard a run, or revoke
              location permission. Turf Run does not collect background location
              when idle or closed.
            </li>
          </ul>
        </section>

        <section id="safe-zones-controls">
          <h2 className="border-b border-[var(--border-subtle)] pb-2 text-xl font-bold text-[var(--text-primary)]">
            4. Safe Zones &amp; Privacy Visibility Controls
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              <strong>Private Safe Zones:</strong> Turf Run&apos;s tracking
              engine supports configurable circular privacy zones (latitude,
              longitude, radius). Coordinates falling inside your Safe Zone are
              excluded during active tracking so your home or workplace is never
              revealed on public territory maps.
            </li>
            <li>
              <strong>In-App Privacy Toggles:</strong> Inside{" "}
              <strong>Settings</strong>, you can independently toggle{" "}
              <strong>Public Profile</strong> (
              <code className="font-mono-telemetry">isProfilePublic</code>),{" "}
              <strong>Show on Leaderboard</strong> (
              <code className="font-mono-telemetry">showOnLeaderboard</code>),
              and <strong>Push Notifications</strong> (
              <code className="font-mono-telemetry">pushEnabled</code>).
            </li>
          </ul>
        </section>

        <section id="data-usage">
          <h2 className="border-b border-[var(--border-subtle)] pb-2 text-xl font-bold text-[var(--text-primary)]">
            5. How We Use Your Data &amp; Anti-Cheat Telemetry
          </h2>
          <p className="mt-3">We process collected information strictly to:</p>
          <ul className="mt-2 list-disc space-y-2 pl-5">
            <li>
              Trace workout routes, validate closed loops, and maintain
              territory ownership/decay.
            </li>
            <li>
              Calculate XP, unlock 25 progression achievements, and populate
              seasonal leaderboards.
            </li>
            <li>
              Deliver optional gameplay notifications (such as territory decay
              warnings or friend requests).
            </li>
            <li>
              Enforce fair play via client and Cloud Function anti-cheat checks
              (filtering mock GPS providers, rooted/tampered clients, impossible
              coordinate jumps &gt; 100 m in &lt; 2 s, and speeds exceeding 15.0
              m/s or 54 km/h).
            </li>
          </ul>
          <p className="mt-3 font-semibold text-[var(--text-primary)]">
            Turf Run integrates zero advertising networks, displays no
            third-party ads, and never sells your personal data.
          </p>
        </section>

        <section id="third-party-services">
          <h2 className="border-b border-[var(--border-subtle)] pb-2 text-xl font-bold text-[var(--text-primary)]">
            6. Third-Party Services &amp; Map Providers
          </h2>
          <div className="mt-4 overflow-hidden rounded-2xl border border-[var(--border-subtle)]">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="hidden bg-[var(--bg-surface-alt)] text-[var(--text-primary)] sm:table-header-group">
                <tr>
                  <th className="w-48 px-4 py-3 font-bold">
                    Provider / Service
                  </th>
                  <th className="px-4 py-3 font-bold">Role in Turf Run</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                <tr className="block sm:table-row">
                  <td className="block px-4 pt-3.5 pb-1 font-semibold text-[var(--text-primary)] sm:table-cell sm:py-3">
                    Google Firebase
                  </td>
                  <td className="block px-4 pt-0 pb-3.5 sm:table-cell sm:py-3">
                    Authentication (Email/Password, Google Sign-In, Anonymous
                    Guest), Cloud Firestore database, Cloud Functions, Cloud
                    Storage (profile photos), Cloud Messaging (FCM), Remote
                    Config, and Crashlytics diagnostics.
                  </td>
                </tr>
                <tr className="block sm:table-row">
                  <td className="block px-4 pt-3.5 pb-1 font-semibold text-[var(--text-primary)] sm:table-cell sm:py-3">
                    Google Play Services
                  </td>
                  <td className="block px-4 pt-0 pb-3.5 sm:table-cell sm:py-3">
                    Fused Location Provider (
                    <code className="font-mono-telemetry">
                      play-services-location
                    </code>
                    ) for GPS coordinates and Android Credential Manager for
                    Google Sign-In.
                  </td>
                </tr>
                <tr className="block sm:table-row">
                  <td className="block px-4 pt-3.5 pb-1 font-semibold text-[var(--text-primary)] sm:table-cell sm:py-3">
                    OpenStreetMap &amp; USGS
                  </td>
                  <td className="block px-4 pt-0 pb-3.5 sm:table-cell sm:py-3">
                    Map tile imagery rendered via Osmdroid (
                    <code className="font-mono-telemetry">MAPNIK</code>,{" "}
                    <code className="font-mono-telemetry">OpenTopo</code>,{" "}
                    <code className="font-mono-telemetry">USGS_SAT</code>).
                    Standard HTTP tile requests carry your device&apos;s IP
                    address and requested map region.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section id="security-retention">
          <h2 className="border-b border-[var(--border-subtle)] pb-2 text-xl font-bold text-[var(--text-primary)]">
            7. Security, Local Encryption &amp; Data Retention
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              <strong>Encrypted in Transit:</strong> All network communication
              enforces HTTPS/TLS (
              <code className="font-mono-telemetry">
                cleartextTrafficPermitted=&quot;false&quot;
              </code>
              ).
            </li>
            <li>
              <strong>Android Keystore AES-256-GCM at Rest:</strong> Deferred
              offline route files (
              <code className="font-mono-telemetry">route_*.json</code>) are
              encrypted at rest with hardware-backed Android Keystore
              AES-256-GCM (
              <code className="font-mono-telemetry">CryptoUtils</code>).
            </li>
            <li>
              <strong>No Unencrypted Cloud Device Backups:</strong>{" "}
              <code className="font-mono-telemetry">
                android:allowBackup=&quot;false&quot;
              </code>{" "}
              is enforced alongside explicit exclusion rules for local databases
              and preferences.
            </li>
            <li>
              <strong>Automated On-Device Purge Windows:</strong>{" "}
              <code className="font-mono-telemetry">CleanupRunsWorker</code>{" "}
              automatically purges raw local Room GPS points after{" "}
              <strong>24 hours</strong> and pending encrypted offline route
              files after <strong>7 days</strong>.
            </li>
            <li>
              <strong>Cloud Audit &amp; Retention:</strong> Active account data
              remains stored while your account is open. Completed runs whose XP
              and stats are finalized (
              <code className="font-mono-telemetry">statsApplied == true</code>)
              are locked against selective tampering, but all runs and profile
              data are wiped permanently when you delete your account.
            </li>
          </ul>
        </section>

        <section id="deletion-rights">
          <h2 className="border-b border-[var(--border-subtle)] pb-2 text-xl font-bold text-[var(--text-primary)]">
            8. Data Sharing, Account Deletion &amp; Your Rights
          </h2>
          <p className="mt-3">
            Depending on your jurisdiction (including GDPR, CCPA, and Indian
            data protection principles), you may request access to, correction
            of, visibility restriction over, or permanent erasure of your
            personal data.
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              <strong>Instant In-App Account Deletion:</strong> Open Turf Run
              &rarr;{" "}
              <strong>Settings &gt; Danger Zone &gt; Delete Account</strong>.
              Confirming invokes the{" "}
              <code className="font-mono-telemetry">deleteUserAccount</code>{" "}
              Cloud Function, permanently deleting all workout runs, private
              &amp; public profiles, your{" "}
              <code className="font-mono-telemetry">#TR-XXXXXX</code> tag
              reservation, owned territories, incoming/outgoing friend requests,
              friend-list references, Cloud Storage profile photo, and your
              Firebase Auth credentials, while revoking local FCM tokens and
              caches.
            </li>
            <li>
              <strong>Web Deletion Request Portal:</strong> If you uninstalled
              the app or cannot sign in, submit a deletion request via our{" "}
              <Link
                href="/support#delete-account"
                className="font-semibold text-[var(--brand-primary)] underline"
              >
                Account Deletion Portal
              </Link>{" "}
              (processed within <strong>7 business days</strong>).
            </li>
          </ul>
        </section>

        <section id="childrens-privacy">
          <h2 className="border-b border-[var(--border-subtle)] pb-2 text-xl font-bold text-[var(--text-primary)]">
            9. Children&apos;s Privacy
          </h2>
          <p className="mt-3">
            Turf Run is not directed at children under{" "}
            <strong>13 years of age</strong> (or any higher minimum digital
            consent age required in your country). We do not knowingly collect
            personal data from children under 13. If you believe a child has
            created an account, contact{" "}
            <a
              href={`mailto:${siteConfig.supportEmail}`}
              className="font-semibold text-[var(--brand-primary)] underline"
            >
              {siteConfig.supportEmail}
            </a>{" "}
            for immediate removal.
          </p>
        </section>

        <section id="updates-contact">
          <h2 className="border-b border-[var(--border-subtle)] pb-2 text-xl font-bold text-[var(--text-primary)]">
            10. Policy Updates &amp; Contact Us
          </h2>
          <p className="mt-3">
            We may update this Privacy Policy when app permissions, Firebase
            processors, or legal requirements evolve. The &ldquo;Last
            Updated&rdquo; date at the top of this page indicates the active
            revision.
          </p>
          <div className="mt-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-5 text-sm">
            <p className="font-bold text-[var(--text-primary)]">
              {siteConfig.legalEntity}
            </p>
            <p className="mt-1">
              Support &amp; Privacy Email:{" "}
              <a
                href={`mailto:${siteConfig.supportEmail}?subject=Privacy%20Inquiry`}
                className="font-semibold text-[var(--brand-primary)] underline"
              >
                {siteConfig.supportEmail}
              </a>
            </p>
            <p className="mt-1">
              Source Repository:{" "}
              <a
                href={siteConfig.githubRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[var(--brand-primary)] underline"
              >
                {siteConfig.githubRepoUrl}
              </a>
            </p>
          </div>
        </section>
      </div>
    </LegalShell>
  );
}
