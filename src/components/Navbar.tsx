"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/siteConfig";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Navbar() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const drawerOpen = openPath === pathname;

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-subtle)] bg-white/85 backdrop-blur-md dark:bg-[#0F1718]/85">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2 sm:px-6">
        <Link
          href="/"
          className="inline-flex min-h-12 items-center gap-3 rounded-xl pr-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-primary)]"
        >
          <Image
            src="/images/turf-run-brand.jpg"
            alt=""
            width={1024}
            height={492}
            className="h-10 w-auto rounded-xl border border-[var(--border-subtle)] shadow-2xs"
            priority
          />
          <span className="flex flex-col leading-tight">
            <span className="text-base font-extrabold tracking-tight text-[var(--text-primary)]">
              {siteConfig.name}
            </span>
            <span className="font-mono-telemetry text-[11px] font-medium tracking-wide text-[var(--brand-primary)]">
              ANDROID GPS CONQUEST
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {siteConfig.navLinks.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex min-h-12 items-center rounded-xl px-4 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-primary)] ${
                  active
                    ? "bg-[#EDF6F5] text-[#007A52] dark:bg-[#163F35] dark:text-[#00E676]"
                    : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface-alt)] hover:text-[var(--text-primary)]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/support#delete-account"
            className="hidden min-h-12 items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-alt)] lg:inline-flex"
          >
            Account Deletion
          </Link>
          <ThemeToggle />
          <button
            type="button"
            onClick={() =>
              setOpenPath((prev) => (prev === pathname ? null : pathname))
            }
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={
              drawerOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="inline-flex min-h-12 min-w-12 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-alt)] md:hidden"
          >
            {drawerOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {drawerOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 md:hidden"
        >
          <ul className="flex flex-col gap-1.5">
            {siteConfig.navLinks.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpenPath(null)}
                    className={`flex min-h-12 items-center rounded-xl px-4 text-base font-semibold transition-colors ${
                      active
                        ? "bg-[#EDF6F5] text-[#007A52] dark:bg-[#163F35] dark:text-[#00E676]"
                        : "text-[var(--text-primary)] hover:bg-[var(--bg-surface-alt)]"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                href="/support#delete-account"
                onClick={() => setOpenPath(null)}
                className="flex min-h-12 items-center rounded-xl border border-[var(--border-subtle)] px-4 text-sm font-semibold text-[var(--danger-text)] hover:bg-[var(--bg-surface-alt)]"
              >
                Account Deletion Portal
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
