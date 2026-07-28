import { Link } from "@tanstack/react-router";
import { Check, Lock } from "lucide-react";
import { ROLES, type RoleId } from "@/data/roles";
import { useProgress } from "@/store/progress";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export function RolePath({ compact = false }: { compact?: boolean }) {
  const unlocked = useProgress((s) => s.unlockedRoles);
  const allOpen = unlocked.length >= ROLES.length;

  return (
    <ol className={cn("relative", compact ? "flex flex-col gap-1.5" : "grid gap-2")}>
      {ROLES.map((role, index) => {
        const isUnlocked = unlocked.includes(role.id as RoleId);
        const nextId = ROLES[index + 1]?.id as RoleId | undefined;
        const showAsCurrent =
          isUnlocked &&
          !allOpen &&
          (nextId === undefined || !unlocked.includes(nextId));

        return (
          <li key={role.id}>
            <Link
              to="/roles/$roleId"
              params={{ roleId: role.id }}
              className={cn(
                "group flex gap-3 rounded-[var(--radius-md)] border p-3 transition-colors",
                isUnlocked
                  ? "border-border bg-surface hover:border-border-strong hover:bg-bg-elevated"
                  : "border-dashed border-border bg-surface-muted/50",
              )}
              aria-disabled={!isUnlocked}
              onClick={(e) => {
                if (!isUnlocked) e.preventDefault();
              }}
            >
              <div
                className={cn(
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-sm)]",
                  isUnlocked
                    ? "bg-primary text-primary-fg"
                    : "border border-border bg-surface-muted text-fg",
                )}
                aria-hidden
              >
                {isUnlocked ? (
                  <Check className="h-5 w-5" strokeWidth={2.5} />
                ) : (
                  <Lock className="h-4 w-4" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <h3 className="font-display text-lg font-semibold text-fg">
                    {role.title}
                  </h3>
                  {showAsCurrent && <Badge variant="default">Current</Badge>}
                  {allOpen && index === ROLES.length - 1 && (
                    <Badge variant="success">Path complete</Badge>
                  )}
                  {!isUnlocked && <Badge variant="muted">Locked</Badge>}
                </div>
                <p className="mt-0.5 font-ui text-base text-fg">
                  {role.subtitle}
                </p>
                {!compact && (
                  <p className="mt-1.5 font-ui text-base text-fg line-clamp-2 leading-snug">
                    {isUnlocked ? role.summary : role.unlockHint}
                  </p>
                )}
              </div>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
