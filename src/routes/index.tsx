import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  GitBranch,
  Network,
  Scale,
  Vote,
} from "lucide-react";
import { RolePath } from "@/components/role-path";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useProgress, progressPercent } from "@/store/progress";
import { POPULAR_VOTES, type PopularVote } from "@/data/votes";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function kindLabel(kind: PopularVote["kind"]) {
  switch (kind) {
    case "initiative":
      return "Initiative";
    case "optional-referendum":
      return "Optional referendum";
    case "mandatory-referendum":
      return "Mandatory referendum";
    case "plebiscite":
      return "Subject vote";
  }
}

function HomePage() {
  const progress = useProgress();
  const pct = progressPercent(progress);
  const [name, setName] = useState(progress.displayName || "");

  if (!progress.onboarded) {
    return (
      <div className="mx-auto max-w-lg px-3 py-6 sm:py-8 sm:px-5 text-fg">
        <div className="mb-4 space-y-2 text-center">
          <Badge variant="accent">Educational · pedantic</Badge>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-balance">
            Learn Swiss democracy without importing another country’s map
          </h1>
          <p className="font-ui text-lg leading-relaxed text-balance">
            Keep two boxes separate: <strong className="font-semibold">elections of persons</strong>{" "}
            and <strong className="font-semibold">votes on subjects</strong>. See who elects
            whom, with which majority rule, then live the same statute through every office
            in the AHV loop.
          </p>
        </div>
        <Card>
          <CardContent className="space-y-3 pt-3">
            <label className="block space-y-1.5">
              <span className="font-ui text-base font-medium">
                How should we address you?
              </span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Alex"
                maxLength={40}
                className="flex h-11 w-full rounded-[var(--radius-sm)] border border-border bg-bg px-3 font-ui text-base text-fg outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </label>
            <Button
              className="w-full"
              size="lg"
              onClick={() => progress.setOnboarded(name)}
            >
              Enter as eligible citizen
              <ArrowRight className="h-4 w-4" />
            </Button>
            <p className="font-ui text-base leading-relaxed text-center">
              Not affiliated with the Swiss Confederation. Progress stays on this device.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const voteDone = Object.keys(progress.completedVotes).length;
  let featured = POPULAR_VOTES.filter(
    (v) => !progress.completedVotes[v.id],
  ).slice(0, 2);
  if (featured.length < 2) {
    featured = POPULAR_VOTES.slice(0, 2);
  }

  return (
    <div className="mx-auto max-w-5xl px-3 py-5 sm:px-5 sm:py-6 space-y-5 text-fg">
      <section className="grid gap-3 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
        <div className="space-y-2">
          <p className="font-ui text-base">
            Welcome, <span className="font-semibold">{progress.displayName}</span>
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-balance">
            Precision path through Swiss power
          </h1>
          <p className="font-ui text-lg max-w-xl leading-relaxed">
            Recommended order: (1) who elects whom, (2) AHV democratic loop on one
            statute, (3) more subject ballots, (4) office briefings. The office list is a{" "}
            <strong className="font-semibold">study path</strong>, not a legal career ladder.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            <Button asChild>
              <Link to="/system">
                <Network className="h-4 w-4" />
                Who elects whom
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/loop">
                <GitBranch className="h-4 w-4" />
                AHV loop
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/votes">
                <Vote className="h-4 w-4" />
                Subject votes
              </Link>
            </Button>
          </div>
        </div>
        <Card className="panel-dark border-transparent">
          <CardContent className="pt-3 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-ui text-sm uppercase tracking-wider font-medium">
                Journey progress
              </span>
              <span className="font-display text-2xl font-semibold tabular">
                {pct}%
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/25">
              <div
                className="h-full rounded-full bg-primary"
                style={{ width: `${pct}%` }}
              />
            </div>
            <ul className="grid grid-cols-2 gap-1.5 font-ui text-base">
              <li>{voteDone} subject votes</li>
              <li>{Object.keys(progress.completedLoopSteps).length} loop steps</li>
              <li>{progress.completedTools.length} tools / maps</li>
              <li>{progress.unlockedRoles.length} / 5 offices open</li>
            </ul>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-2xl font-semibold">Office study path</h2>
            <Link to="/roles" className="font-ui text-base text-primary font-medium hover:underline">
              All offices
            </Link>
          </div>
          <RolePath />
        </div>

        <div className="space-y-2">
          <h2 className="font-display text-2xl font-semibold">Suggested subject votes</h2>
          <div className="space-y-2">
            {featured.map((v) => (
              <Card key={v.id}>
                <CardHeader className="pb-0">
                  <div className="flex flex-wrap gap-1.5">
                    <Badge variant="muted">{v.year}</Badge>
                    <Badge variant="accent">{kindLabel(v.kind)}</Badge>
                  </div>
                  <CardTitle className="text-lg">{v.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="font-ui text-base line-clamp-2 leading-snug">
                    {v.question}
                  </p>
                  <p className="font-ui text-sm leading-snug">
                    <span className="font-semibold">Majority: </span>
                    {v.majorityRule.slice(0, 120)}
                    {v.majorityRule.length > 120 ? "…" : ""}
                  </p>
                  <Button variant="soft" size="sm" asChild>
                    <Link to="/votes/$voteId" params={{ voteId: v.id }}>
                      Open subject ballot
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="border-dashed">
            <CardContent className="pt-3 space-y-2">
              <p className="font-display text-lg font-semibold">Avoid these mix-ups</p>
              <ul className="font-ui text-base leading-relaxed space-y-1 list-disc pl-5">
                <li>Optional referendum ≠ electing the Federal Council</li>
                <li>Double majority ≠ every ballot (only constitutional & listed objects)</li>
                <li>Yearly “president” ≠ US/French president</li>
                <li>Jura votes ≠ elections of candidates</li>
              </ul>
              <Button variant="outline" size="sm" asChild>
                <Link to="/tools">
                  <Scale className="h-4 w-4" />
                  Instruments list
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
