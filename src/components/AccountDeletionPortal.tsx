"use client";

import { Check, Copy, Mail, ShieldAlert, Smartphone } from "lucide-react";
import { useState, type FormEvent } from "react";
import { siteConfig } from "@/lib/siteConfig";

const deletedItems = [
  "Firebase Authentication credentials and email address",
  "Private & public profile documents and uploaded Cloud Storage avatar",
  "6-character Runner Tag (#TR-XXXXXX) reservation",
  "All recorded GPS runs, routes, calories, and XP records",
  "Owned territory polygons, contestation history, and leaderboard entries",
  "Incoming/outgoing friend requests and references in other users' friend lists",
];

export function AccountDeletionPortal() {
  const [email, setEmail] = useState("");
  const [runnerTag, setRunnerTag] = useState("");
  const [reason, setReason] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const buildRequestText = () => {
    return [
      "TURF RUN — ACCOUNT & DATA DELETION REQUEST",
      `Registered Account Email: ${email.trim() || "[Enter your registered email]"}`,
      `Runner Tag / UID (optional): ${runnerTag.trim() || "Not provided"}`,
      `Reason (optional): ${reason.trim() || "Not provided"}`,
      "",
      "I confirm that I want my Turf Run account and all associated runs, territories, profile records, and Runner Tag permanently deleted.",
    ].join("\n");
  };

  const handleMailtoSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !confirmed) return;

    const subject = encodeURIComponent("Turf Run Account Deletion Request");
    const body = encodeURIComponent(buildRequestText());
    window.location.href = `mailto:${siteConfig.supportEmail}?subject=${subject}&body=${body}`;
    setStatusMessage(
      `Opened your email app addressed to ${siteConfig.supportEmail}. If nothing opened, use "Copy Deletion Request Details" below and email it manually.`
    );
  };

  const handleCopy = async () => {
    if (!email.trim() || !confirmed) {
      setStatusMessage(
        "Please enter your registered email address and check the confirmation box first."
      );
      return;
    }

    const fullText = `To: ${siteConfig.supportEmail}\nSubject: Turf Run Account Deletion Request\n\n${buildRequestText()}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopied(true);
      setStatusMessage(
        `Copied deletion request details to your clipboard. Send them to ${siteConfig.supportEmail} from your registered email address.`
      );
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setStatusMessage(
        `Clipboard access was unavailable. Please email ${siteConfig.supportEmail} directly from your registered email.`
      );
    }
  };

  return (
    <section
      id="delete-account"
      aria-labelledby="delete-account-heading"
      className="scroll-mt-24 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-xs sm:p-10"
    >
      <div className="flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--danger-soft)] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[var(--danger-text)]">
          <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
          Google Play Data Deletion Portal
        </span>
        <span className="font-mono-telemetry text-xs text-[var(--text-secondary)]">
          7 Business Days Web SLA · Instant In-App
        </span>
      </div>

      <h2
        id="delete-account-heading"
        className="mt-4 text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl"
      >
        Delete Your Turf Run Account &amp; Data
      </h2>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
        You can permanently delete your account either instantly inside the
        Android app or via a verified web deletion request below if you have
        already uninstalled Turf Run.
      </p>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* Option A: In-App Instant */}
        <div className="rounded-2xl border border-[#CBE3DF] bg-[#EDF6F5] p-6 dark:border-[#234B45] dark:bg-[#122624]">
          <div className="flex items-center gap-2 text-sm font-bold text-[#007A52] dark:text-[#00E676]">
            <Smartphone className="h-4 w-4" aria-hidden="true" />
            <span>Option A — Instant In-App Deletion (Recommended)</span>
          </div>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-[#0A2533] dark:text-[#E4EAE9]">
            <li>
              Open the <strong>Turf Run</strong> Android app and sign in to your
              account.
            </li>
            <li>
              Navigate to{" "}
              <strong>Settings &gt; Danger Zone &gt; Delete Account</strong>.
            </li>
            <li>Confirm the deletion dialog.</li>
          </ol>
          <p className="mt-4 text-xs leading-relaxed text-[#4D6B6B] dark:text-[#A0B2B0]">
            This immediately triggers the{" "}
            <code className="font-mono-telemetry">deleteUserAccount</code> cloud
            purge and clears local device caches and push tokens.
          </p>

          <div className="mt-5 border-t border-[#CBE3DF] pt-4 dark:border-[#234B45]">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0A2533] dark:text-white">
              What Gets Permanently Purged
            </p>
            <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[#4D6B6B] dark:text-[#A0B2B0]">
              {deletedItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Option B: Web Request Builder (Zero-Backend) */}
        <form
          onSubmit={handleMailtoSubmit}
          className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-6"
        >
          <div className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
            <Mail
              className="h-4 w-4 text-[var(--brand-primary)]"
              aria-hidden="true"
            />
            <span>Option B — Web Request (App Uninstalled / No Access)</span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
            Because Turf Run operates without a separate web login database,
            submit your request by sending it from your registered email address
            to{" "}
            <strong className="text-[var(--text-primary)]">
              {siteConfig.supportEmail}
            </strong>{" "}
            for ownership verification.
          </p>

          <div className="mt-4 space-y-4">
            <div>
              <label
                htmlFor="delete-email"
                className="block text-sm font-semibold text-[var(--text-primary)]"
              >
                Registered Account Email{" "}
                <span className="text-[var(--danger-text)]">*</span>
              </label>
              <input
                id="delete-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="runner@example.com"
                className="mt-1.5 min-h-12 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[var(--brand-primary)] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="delete-tag"
                className="block text-sm font-semibold text-[var(--text-primary)]"
              >
                Runner Tag or UID (Optional)
              </label>
              <input
                id="delete-tag"
                type="text"
                value={runnerTag}
                onChange={(e) => setRunnerTag(e.target.value)}
                placeholder="#TR-XXXXXX"
                className="font-mono-telemetry mt-1.5 min-h-12 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[var(--brand-primary)] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="delete-reason"
                className="block text-sm font-semibold text-[var(--text-primary)]"
              >
                Reason (Optional)
              </label>
              <textarea
                id="delete-reason"
                rows={2}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Optional feedback..."
                className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[var(--brand-primary)] focus:outline-none"
              />
            </div>

            <label className="flex min-h-12 cursor-pointer items-start gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-xs leading-relaxed text-[var(--text-secondary)]">
              <input
                type="checkbox"
                required
                checked={confirmed}
                onChange={(e) => setConfirmed(e.target.checked)}
                className="mt-0.5 h-5 w-5 shrink-0 accent-[#007A52]"
              />
              <span>
                I confirm that I want my Turf Run account and all associated
                runs, territories, profile records, and Runner Tag permanently
                purged (processed within <strong>7 business days</strong>).
              </span>
            </label>

            <div className="flex flex-col gap-2.5 sm:flex-row">
              <button
                type="submit"
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--danger-solid)] px-4 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Open Deletion Email</span>
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-sm font-bold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-alt)]"
              >
                {copied ? (
                  <Check
                    className="h-4 w-4 text-[var(--brand-primary)]"
                    aria-hidden="true"
                  />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
                <span>
                  {copied ? "Copied Details" : "Copy Request Details"}
                </span>
              </button>
            </div>

            {statusMessage && (
              <p
                role="status"
                aria-live="polite"
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-xs leading-relaxed text-[var(--text-primary)]"
              >
                {statusMessage}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
