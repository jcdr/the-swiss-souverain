import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, BookMarked } from "lucide-react";
import { HISTORICAL_CASES } from "@/data/cases";
import { useProgress } from "@/store/progress";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const Route = createFileRoute("/cases")({
  component: CasesPage,
});

function CasesPage() {
  const done = useProgress((s) => s.completedCases);
  const completeCase = useProgress((s) => s.completeCase);

  return (
    <div className="mx-auto max-w-5xl px-4 py-5 sm:px-5 sm:py-6 space-y-5">
      <header className="space-y-2 max-w-2xl">
        <h1 className="font-display text-3xl font-semibold">
          History in practice
        </h1>
        <p className="font-ui text-base sm:text-lg text-fg leading-relaxed">
          Abstract charts of institutions rarely stick. These cases show how
          initiatives, referendums, federalism and collegial government behaved
          when real conflicts arrived — Europe, rights, borders, migration, crisis.
        </p>
      </header>

      <div className="grid gap-3">
        {HISTORICAL_CASES.map((c) => {
          const studied = done.includes(c.id);
          return (
            <Card key={c.id}>
              <CardHeader>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="muted">{c.year}</Badge>
                  <Badge variant="default">{c.tag}</Badge>
                  {studied && (
                    <Badge variant="success" className="gap-1">
                      <Check className="h-3 w-3" />
                      Studied
                    </Badge>
                  )}
                </div>
                <CardTitle>{c.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="font-ui text-base leading-relaxed text-fg">
                  {c.summary}
                </p>
                <div>
                  <h3 className="font-ui text-sm uppercase tracking-wide text-fg mb-2">
                    How it worked step by step
                  </h3>
                  <ol className="space-y-2">
                    {c.howItWorked.map((step, idx) => (
                      <li
                        key={idx}
                        className="flex gap-3 font-ui text-base text-fg leading-relaxed"
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-surface-muted font-display text-sm font-semibold text-fg tabular">
                          {idx + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
                <div className="flex flex-wrap gap-2">
                  {c.toolsUsed.map((t) => (
                    <Badge key={t} variant="outline">
                      {t}
                    </Badge>
                  ))}
                </div>
                <div className="rounded-[var(--radius-md)] border border-border bg-primary-soft/40 p-3">
                  <p className="font-ui text-base leading-relaxed">
                    <span className="font-medium text-primary">
                      Sovereign lesson:{" "}
                    </span>
                    {c.sovereignLesson}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {c.relatedVoteId && (
                    <Button variant="outline" size="sm" asChild>
                      <Link
                        to="/votes/$voteId"
                        params={{ voteId: c.relatedVoteId }}
                      >
                        Related ballot
                      </Link>
                    </Button>
                  )}
                  {!studied ? (
                    <Button size="sm" onClick={() => completeCase(c.id)}>
                      <BookMarked className="h-4 w-4" />
                      Mark as studied
                    </Button>
                  ) : null}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
