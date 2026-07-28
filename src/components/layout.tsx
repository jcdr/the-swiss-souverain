import { Link, useRouterState } from "@tanstack/react-router";
import {
  BookOpen,
  GitBranch,
  Landmark,
  Menu,
  Network,
  Scale,
  Vote,
  X,
  Route as RouteIcon,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useProgress, progressPercent } from "@/store/progress";
import { Button } from "@/components/ui/button";

const NAV = [
  { to: "/", label: "Path", icon: RouteIcon },
  { to: "/system", label: "Who elects", icon: Network },
  { to: "/loop", label: "Loop", icon: GitBranch },
  { to: "/votes", label: "Subjects", icon: Vote },
  { to: "/tools", label: "Tools", icon: Scale },
  { to: "/cases", label: "History", icon: BookOpen },
  { to: "/roles", label: "Offices", icon: Landmark },
] as const;

export function AppShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const progress = useProgress();
  const pct = progressPercent(progress);

  return (
    <div className="min-h-dvh flex flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-surface focus:px-3 focus:py-2"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 border-b border-border bg-bg-elevated/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-3 sm:px-4">
          <Link to="/" className="flex items-center gap-2 min-w-0">
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-primary text-primary-fg font-display text-base font-semibold"
              aria-hidden
            >
              S
            </span>
            <span className="min-w-0">
              <span className="block truncate font-display text-lg font-semibold leading-tight text-fg">
                Souverain
              </span>
              <span className="hidden sm:block text-sm font-ui text-fg leading-none">
                Swiss democracy, pedantic edition
              </span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main">
            {NAV.map((item) => {
              const active =
                item.to === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.to);
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={cn(
                    "inline-flex h-10 items-center gap-1 rounded-[var(--radius-sm)] px-2 text-sm font-ui font-medium transition-colors text-fg",
                    active
                      ? "bg-accent-soft text-accent"
                      : "hover:bg-surface-muted",
                  )}
                >
                  <Icon className="h-4 w-4" aria-hidden />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div
              className="hidden sm:flex flex-col items-end gap-0.5"
              title={`${pct}% journey progress`}
            >
              <span className="text-sm font-ui text-fg tabular font-medium">
                {pct}%
              </span>
              <div className="h-1.5 w-14 overflow-hidden rounded-full bg-surface-muted">
                <div
                  className="h-full rounded-full bg-primary transition-[width] duration-300"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {open && (
          <nav
            className="border-t border-border bg-bg-elevated px-3 py-2 lg:hidden"
            aria-label="Mobile"
          >
            <ul className="flex flex-col gap-0.5">
              {NAV.map((item) => {
                const Icon = item.icon;
                const active =
                  item.to === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.to);
                return (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex h-11 items-center gap-3 rounded-[var(--radius-md)] px-3 text-base font-medium text-fg",
                        active
                          ? "bg-accent-soft text-accent"
                          : "hover:bg-surface-muted",
                      )}
                    >
                      <Icon className="h-5 w-5" aria-hidden />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </header>

      <div className="border-b border-border bg-warn-soft">
        <p className="mx-auto max-w-6xl px-3 py-1.5 text-center font-ui text-sm text-warn leading-snug sm:px-4 font-medium">
          Independent educational simulation — not an official Swiss Confederation
          service. Prefer precise constitutional categories over slogans.
        </p>
      </div>

      <main id="main" className="flex-1">
        {children}
      </main>

      <footer className="border-t border-border bg-bg-elevated">
        <div className="mx-auto flex max-w-6xl flex-col gap-1.5 px-3 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-4">
          <p className="font-ui text-sm text-fg max-w-xl leading-relaxed">
            Souverain teaches who elects whom, majority rules for each instrument,
            and the direct-democratic loop on the same subject. Not legal advice.
          </p>
          <p className="font-ui text-sm text-fg font-medium">For study only</p>
        </div>
      </footer>
    </div>
  );
}
