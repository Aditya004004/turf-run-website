import type { ReactNode } from "react";
import { ChevronDown, List } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

export interface TocSection {
  id: string;
  label: string;
}

interface LegalShellProps {
  badge: string;
  title: string;
  subtitle: string;
  highlights: string[];
  sections: TocSection[];
  children: ReactNode;
}

export function LegalShell({
  badge,
  title,
  subtitle,
  highlights,
  sections,
  children,
}: LegalShellProps) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
      <div className="rounded-3xl border border-[var(--border-subtle)] bg-gradient-to-br from-[#0F4A42] via-[#134E4A] to-[#064843] p-6 text-white shadow-sm sm:p-10">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#A7F3D0]">
            {badge}
          </span>
          <span className="font-mono-telemetry text-xs text-[#CBE3DF]">
            Last Updated: {siteConfig.lastUpdated} · App v
            {siteConfig.app.version}
          </span>
        </div>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#E2F7EE]">
          {subtitle}
        </p>
        <ul className="mt-6 flex flex-wrap gap-2.5">
          {highlights.map((item) => (
            <li
              key={item}
              className="rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Mobile collapsible Table of Contents */}
      <details className="no-print mt-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] lg:hidden">
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-bold text-[var(--text-primary)]">
          <span className="inline-flex items-center gap-2">
            <List
              className="h-4 w-4 text-[var(--brand-primary)]"
              aria-hidden="true"
            />
            Jump to Section
          </span>
          <ChevronDown
            className="h-4 w-4 text-[var(--text-secondary)]"
            aria-hidden="true"
          />
        </summary>
        <nav
          aria-label="Document sections"
          className="border-t border-[var(--border-subtle)] p-2"
        >
          <ul className="space-y-1">
            {sections.map((sec) => (
              <li key={sec.id}>
                <a
                  href={`#${sec.id}`}
                  className="flex min-h-12 items-center rounded-xl px-3 text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-surface-alt)] hover:text-[var(--text-primary)]"
                >
                  {sec.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </details>

      <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:items-start">
        <aside className="no-print hidden lg:sticky lg:top-24 lg:block">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
            <p className="px-2 text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
              On This Page
            </p>
            <nav aria-label="Table of contents" className="mt-2">
              <ul className="space-y-0.5">
                {sections.map((sec) => (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      className="flex min-h-12 items-center rounded-xl px-3 py-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-surface-alt)] hover:text-[var(--brand-primary)]"
                    >
                      {sec.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </aside>

        <article className="legal-card legal-prose min-w-0 w-full max-w-3xl rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-xs sm:p-10">
          {children}
        </article>
      </div>
    </div>
  );
}
