import type { Metadata } from "next";
import Link from "next/link";
import { LegalShell, type TocSection } from "@/components/LegalShell";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Rules for Turf Run accounts, closed-loop territory capture, 48h-72h decay, anti-cheat enforcement, physical safety, and governing law.",
};

const sections: TocSection[] = [
  { id: "acceptance", label: "1. Acceptance & Eligibility" },
  { id: "accounts", label: "2. Accounts & Guest Mode" },
  { id: "territory-rules", label: "3. Territory & Decay Rules" },
  { id: "fair-play", label: "4. Anti-Cheat & Fair Play" },
  { id: "safety", label: "5. Safety & No Trespassing" },
  { id: "conduct", label: "6. User Content & Conduct" },
  { id: "ip-maps", label: "7. IP & Map Attributions" },
  { id: "termination", label: "8. Suspension & Deletion" },
  { id: "liability", label: "9. Disclaimers & Liability" },
  { id: "governing-law", label: "10. Governing Law & Contact" },
];

export default function TermsPage() {
  return (
    <LegalShell
      badge="Terms & Conditions"
      title="Turf Run Terms & Conditions"
      subtitle="These Terms govern your access to and use of the Turf Run Android application and related services. By creating an account or using the app, you agree to abide by these fair play, safety, and legal provisions."
      highlights={[
        "Minimum Age: 13+ Years",
        "48h Grace · 48–72h Continuous Decay",
        "Strict Anti-Cheat (54 km/h Speed Cap)",
        "No Trespassing · Obey Traffic Laws",
      ]}
      sections={sections}
    >
      <div className="space-y-10 text-sm leading-7 text-[var(--text-secondary)] sm:text-base">
        <div className="rounded-2xl border border-[#FCD34D] bg-[#FEF7E6] p-5 text-[#78350F] dark:border-[#6B4F1D] dark:bg-[#2E2718] dark:text-[#FDE68A]">
          <p className="font-bold">Important Outdoor Safety Notice</p>
          <p className="mt-1.5 text-sm leading-relaxed">
            Turf Run is an outdoor fitness game. Always prioritize your physical
            health, obey local traffic and pedestrian laws, and{" "}
            <strong>never trespass</strong> on private, restricted, or dangerous
            property to complete or contest a virtual running loop.
          </p>
        </div>

        <section id="acceptance">
          <h2 className="border-b border-[var(--border-subtle)] pb-2 text-xl font-bold text-[var(--text-primary)]">
            1. Acceptance of Terms &amp; Eligibility
          </h2>
          <p className="mt-3">
            By installing, registering for, or using <strong>Turf Run</strong> (
            <code className="font-mono-telemetry">
              {siteConfig.app.packageId}
            </code>
            ), provided by <strong>{siteConfig.legalEntity}</strong>, you agree
            to be bound by these Terms &amp; Conditions and our{" "}
            <Link
              href="/privacy"
              className="font-semibold text-[var(--brand-primary)] underline"
            >
              Privacy Policy
            </Link>
            .
          </p>
          <p className="mt-3">
            You must be at least <strong>13 years old</strong> (or the minimum
            digital consent age required in your jurisdiction) to create a Turf
            Run account. If you are under the age of legal majority in your
            jurisdiction, you confirm that a parent or legal guardian has
            reviewed and consented to these Terms.
          </p>
        </section>

        <section id="accounts">
          <h2 className="border-b border-[var(--border-subtle)] pb-2 text-xl font-bold text-[var(--text-primary)]">
            2. Account Registration, Guest Mode &amp; Security
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              <strong>Registered Accounts:</strong> Created via Email &amp;
              Password or Google Sign-In. You are responsible for safeguarding
              your login credentials and ensuring one human runner per account.
            </li>
            <li>
              <strong>Guest Exploration Mode:</strong> Provides read-only access
              to browse maps and leaderboards via Firebase Anonymous
              Authentication. Guest accounts cannot record runs, capture turf,
              or send friend requests.
            </li>
            <li>
              <strong>Runner Tags:</strong> Each registered profile receives a
              unique 6-character identifier (
              <code className="font-mono-telemetry">#TR-XXXXXX</code>). Account
              sharing, automated account creation, or Runner Tag squatting is
              prohibited.
            </li>
          </ul>
        </section>

        <section id="territory-rules">
          <h2 className="border-b border-[var(--border-subtle)] pb-2 text-xl font-bold text-[var(--text-primary)]">
            3. Territory Gameplay &amp; Virtual Mechanics
          </h2>
          <p className="mt-3">
            Virtual territories in Turf Run are strictly temporary in-game
            constructs computed from verified outdoor GPS workouts:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              <strong>Minimum Valid Run:</strong> A workout must cover at least{" "}
              <strong>50 meters</strong> and last at least{" "}
              <strong>30 seconds</strong> to qualify for leaderboard stats or
              territory claims.
            </li>
            <li>
              <strong>Closed-Loop &amp; Area Limits:</strong> Valid territory
              loops require a perimeter over <strong>100 m</strong> with
              start-to-end closure within <strong>150 m</strong> (or a valid
              internal loop intersection) forming a simple polygon between{" "}
              <strong>50 m²</strong> minimum and{" "}
              <strong>2,000,000 m² (2.0 km²)</strong> maximum per claim.
            </li>
            <li>
              <strong>Contestation &amp; Decay:</strong> Overlapping rival runs
              may capture or fragment existing territories. Uncontested
              territories remain at{" "}
              <strong>100% strength for a 48-hour grace period</strong>, then{" "}
              <strong>decay continuously from 48 hours to 72 hours</strong>{" "}
              until reaching 0% (or dropping below 50 m²), at which point they
              expire unless defended.
            </li>
            <li>
              <strong>Quarterly Seasons:</strong> Competitive seasonal
              leaderboards reset quarterly on January 1, April 1, July 1, and
              October 1 (UTC).
            </li>
            <li>
              <strong>No Real-World Property Rights:</strong> Claiming a
              territory in Turf Run grants zero real-world legal ownership,
              easement, exclusivity, or monetary value over any physical land or
              location.
            </li>
          </ul>
        </section>

        <section id="fair-play">
          <h2 className="border-b border-[var(--border-subtle)] pb-2 text-xl font-bold text-[var(--text-primary)]">
            4. Fair Play &amp; Strict Anti-Cheat Policy
          </h2>
          <p className="mt-3">
            Turf Run uses client-side and server-side validation engines to keep
            competition fair for real outdoor runners. The following activities
            are strictly prohibited:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              Using GPS spoofing apps, mock location providers, emulators, or
              modified/rooted clients to fabricate movement.
            </li>
            <li>
              Recording workouts while riding in motor vehicles, bicycles,
              scooters, or transit exceeding human running bounds (the engine
              rejects speeds above <strong>15.0 m/s / 54 km/h</strong> and
              coordinate teleportation exceeding{" "}
              <strong>100 m in under 2 seconds</strong>).
            </li>
            <li>
              Falsifying workout timestamps, manipulating network payloads, or
              attempting to bypass the server-side{" "}
              <code className="font-mono-telemetry">statsApplied</code> audit
              lock.
            </li>
          </ul>
          <p className="mt-3">
            Violations may result in automatic rejection of territory claims,
            forfeiture of XP and badges, removal from leaderboards, or permanent
            account termination without prior notice.
          </p>
        </section>

        <section id="safety">
          <h2 className="border-b border-[var(--border-subtle)] pb-2 text-xl font-bold text-[var(--text-primary)]">
            5. Physical Safety, Fitness Risk &amp; No-Trespassing Rules
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              <strong>Health &amp; Fitness Assumption of Risk:</strong> Outdoor
              running carries inherent physical risks. Consult a physician
              before starting a strenuous exercise routine. BMI and calorie
              metrics in Turf Run are informational estimates, not medical
              advice.
            </li>
            <li>
              <strong>Traffic &amp; Situational Awareness:</strong> Stay alert
              to traffic, road crossings, weather, and terrain. Do not interact
              with your phone screen in unsafe environments.
            </li>
            <li>
              <strong>Zero Trespassing:</strong> Never enter private yards,
              gated communities, school grounds, construction sites, railways,
              highways, or restricted property to close a loop or contest rival
              turf.
            </li>
          </ul>
        </section>

        <section id="conduct">
          <h2 className="border-b border-[var(--border-subtle)] pb-2 text-xl font-bold text-[var(--text-primary)]">
            6. User Content &amp; Social Conduct
          </h2>
          <p className="mt-3">
            Display names, short profile bios, and uploaded avatar images must
            not contain hateful, abusive, sexually explicit, infringing, or
            harassing material. Do not use friend requests or Runner Tags to
            harass, stalk, or spam other runners. We reserve the right to remove
            violating content or suspend offending accounts.
          </p>
        </section>

        <section id="ip-maps">
          <h2 className="border-b border-[var(--border-subtle)] pb-2 text-xl font-bold text-[var(--text-primary)]">
            7. Intellectual Property &amp; Map Attributions
          </h2>
          <p className="mt-3">
            All Turf Run software, visual assets, badges, branding, and game
            logic remain the intellectual property of{" "}
            <strong>{siteConfig.legalEntity}</strong>. You are granted a
            limited, non-exclusive, revocable license to use the Android app for
            personal, non-commercial fitness gameplay.
          </p>
          <p className="mt-3">
            In-app cartography and satellite/topographic layers incorporate data
            from{" "}
            <a
              href="https://www.openstreetmap.org/copyright"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--brand-primary)] underline"
            >
              OpenStreetMap contributors
            </a>{" "}
            (ODbL) and U.S. Geological Survey (USGS) public imagery.
          </p>
        </section>

        <section id="termination">
          <h2 className="border-b border-[var(--border-subtle)] pb-2 text-xl font-bold text-[var(--text-primary)]">
            8. Account Suspension, Termination &amp; Data Purge
          </h2>
          <p className="mt-3">
            You may stop using Turf Run and permanently delete your account at
            any time in-app via{" "}
            <strong>Settings &gt; Danger Zone &gt; Delete Account</strong>, or
            submit a request via our{" "}
            <Link
              href="/support#delete-account"
              className="font-semibold text-[var(--brand-primary)] underline"
            >
              Web Account Deletion Portal
            </Link>
            . We may suspend or terminate accounts that breach our Fair Play,
            safety, or eligibility terms.
          </p>
        </section>

        <section id="liability">
          <h2 className="border-b border-[var(--border-subtle)] pb-2 text-xl font-bold text-[var(--text-primary)]">
            9. Disclaimers &amp; Limitation of Liability
          </h2>
          <p className="mt-3">
            Turf Run is provided on an &ldquo;AS IS&rdquo; and &ldquo;AS
            AVAILABLE&rdquo; basis. GPS accuracy depends on device hardware,
            atmospheric conditions, buildings, and Android battery optimization
            settings; we do not guarantee uninterrupted tracking or error-free
            map polygons. To the maximum extent permitted by applicable law,{" "}
            <strong>{siteConfig.legalEntity}</strong> shall not be liable for
            any indirect, incidental, physical injury, property loss, or
            consequential damages arising from outdoor running activity or use
            of the service.
          </p>
        </section>

        <section id="governing-law">
          <h2 className="border-b border-[var(--border-subtle)] pb-2 text-xl font-bold text-[var(--text-primary)]">
            10. Governing Law, Disputes &amp; Contact
          </h2>
          <p className="mt-3">
            These Terms are governed by and construed in accordance with the
            laws of <strong>{siteConfig.jurisdiction}</strong>, without regard
            to conflict-of-law principles. We may update these Terms
            periodically; continued use of Turf Run after updates take effect
            constitutes acceptance of the revised Terms.
          </p>
          <div className="mt-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-5 text-sm">
            <p className="font-bold text-[var(--text-primary)]">
              {siteConfig.legalEntity} · {siteConfig.jurisdiction}
            </p>
            <p className="mt-1">
              Legal &amp; Support Contact:{" "}
              <a
                href={`mailto:${siteConfig.supportEmail}?subject=Terms%20Inquiry`}
                className="font-semibold text-[var(--brand-primary)] underline"
              >
                {siteConfig.supportEmail}
              </a>
            </p>
          </div>
        </section>
      </div>
    </LegalShell>
  );
}
