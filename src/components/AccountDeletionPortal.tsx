"use client";

import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  ShieldAlert,
  Smartphone,
} from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type MouseEvent,
} from "react";
import { siteConfig } from "@/lib/siteConfig";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DELETION_SUBJECT = "Turf Run Account Deletion Request";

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
  const [showPreview, setShowPreview] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const trimmedEmail = email.trim();

  const buildRequestText = () => {
    return [
      "TURF RUN — ACCOUNT & DATA DELETION REQUEST",
      `Registered Account Email: ${trimmedEmail || "[Enter your registered email]"}`,
      `Runner Tag / UID (optional): ${runnerTag.trim() || "Not provided"}`,
      `Reason (optional): ${reason.trim() || "Not provided"}`,
      "",
      "I confirm that I want my Turf Run account and all associated runs, territories, profile records, and Runner Tag permanently deleted.",
    ].join("\n");
  };

  const requestBody = buildRequestText();
  const fullText = `To: ${siteConfig.supportEmail}\nSubject: ${DELETION_SUBJECT}\n\n${requestBody}`;
  const encodedSubject = encodeURIComponent(DELETION_SUBJECT);
  const encodedBody = encodeURIComponent(requestBody);
  const mailtoHref = `mailto:${siteConfig.supportEmail}?subject=${encodedSubject}&body=${encodedBody}`;
  const gmailWebHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    siteConfig.supportEmail
  )}&su=${encodedSubject}&body=${encodedBody}`;

  const validateRequest = (): boolean => {
    if (!trimmedEmail || !EMAIL_PATTERN.test(trimmedEmail)) {
      setStatusMessage(
        "Please enter a valid registered email address before submitting or copying your request."
      );
      return false;
    }
    if (!confirmed) {
      setStatusMessage(
        "Please check the confirmation box acknowledging permanent account and data deletion."
      );
      return false;
    }
    return true;
  };

  const handleMailtoSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validateRequest()) return;

    setShowPreview(true);
    window.location.href = mailtoHref;
    setStatusMessage(
      `Attempted to open your default email app addressed to ${siteConfig.supportEmail}. If nothing opened, use "Open in Gmail Web", "Copy Request Details", or the selectable text box below.`
    );
  };

  const handleGmailClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!validateRequest()) {
      e.preventDefault();
      return;
    }
    setShowPreview(true);
    setStatusMessage(
      `Opened Gmail Web compose addressed to ${siteConfig.supportEmail}. Make sure you are signed into Gmail with ${trimmedEmail} before sending.`
    );
  };

  const handleCopy = async () => {
    if (!validateRequest()) return;

    setShowPreview(true);
    try {
      await navigator.clipboard.writeText(fullText);
      setCopied(true);
      setStatusMessage(
        `Copied deletion request details to your clipboard. Send them to ${siteConfig.supportEmail} from ${trimmedEmail}.`
      );
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = setTimeout(() => setCopied(false), 3000);
    } catch {
      setStatusMessage(
        `Clipboard access was unavailable. Select and copy the text in the box below, then email it to ${siteConfig.supportEmail} from ${trimmedEmail}.`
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
          noValidate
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
            <a
              href={`mailto:${siteConfig.supportEmail}?subject=${encodedSubject}`}
              className="font-semibold text-[var(--brand-primary)] underline hover:opacity-80"
            >
              {siteConfig.supportEmail}
            </a>{" "}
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

            <div className="grid gap-2.5 sm:grid-cols-2">
              <button
                type="submit"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[var(--danger-solid)] px-4 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Open Email App</span>
              </button>
              <a
                href={gmailWebHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleGmailClick}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[var(--brand-primary)] bg-[var(--bg-surface)] px-4 py-3 text-sm font-bold text-[var(--brand-primary)] transition-colors hover:bg-[var(--bg-surface-alt)]"
              >
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Open in Gmail Web</span>
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-sm font-bold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-alt)] sm:col-span-2"
              >
                {copied ? (
                  <Check
                    className="h-4 w-4 shrink-0 text-[var(--brand-primary)]"
                    aria-hidden="true"
                  />
                ) : (
                  <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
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

            {showPreview && (
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="deletion-request-preview"
                    className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    Selectable Request Text (Manual Fallback)
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowPreview(false)}
                    className="text-xs font-semibold text-[var(--text-secondary)] underline hover:text-[var(--text-primary)]"
                  >
                    Hide
                  </button>
                </div>
                <textarea
                  id="deletion-request-preview"
                  readOnly
                  rows={7}
                  value={fullText}
                  onClick={(e) => e.currentTarget.select()}
                  className="font-mono-telemetry mt-2 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] p-2.5 text-xs leading-relaxed text-[var(--text-primary)] focus:border-[var(--brand-primary)] focus:outline-none"
                />
              </div>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
