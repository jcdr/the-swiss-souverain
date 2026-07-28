import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  Check,
  Info,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import type { PopularVote, VoteOption } from "@/data/votes";
import { useProgress } from "@/store/progress";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const KIND_LABEL: Record<PopularVote["kind"], string> = {
  initiative: "Popular initiative (Constitution)",
  "optional-referendum": "Optional referendum (act)",
  "mandatory-referendum": "Mandatory referendum",
  plebiscite: "Subject vote (not an election)",
};

export function VoteBallot({ vote }: { vote: PopularVote }) {
  const existing = useProgress((s) => s.completedVotes[vote.id]);
  const recordVote = useProgress((s) => s.recordVote);
  const [step, setStep] = useState<"brief" | "ballot" | "result">(
    existing ? "result" : "brief",
  );
  const [choice, setChoice] = useState<VoteOption | null>(
    existing?.choice ?? null,
  );

  function cast() {
    if (!choice) return;
    recordVote(vote.id, choice, vote.historicalResult.passed);
    setStep("result");
  }

  const hist = vote.historicalResult;
  const yourChoice = existing?.choice ?? choice;

  return (
    <div className="space-y-4 text-fg">
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="ghost" size="sm" asChild>
          <Link to="/votes">
            <ArrowLeft className="h-4 w-4" />
            All subject votes
          </Link>
        </Button>
        <Badge variant="accent">{KIND_LABEL[vote.kind]}</Badge>
        <Badge variant="muted">{vote.dateLabel}</Badge>
      </div>

      <header className="space-y-2">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-balance">
          {vote.title}
        </h1>
        <p className="font-ui text-base max-w-2xl leading-relaxed">
          {vote.toolExplain}
        </p>
        <div className="rounded-[var(--radius-md)] border border-border bg-warn-soft p-3 max-w-2xl">
          <p className="font-ui text-base leading-relaxed">
            <span className="font-semibold">Majority rule: </span>
            {vote.majorityRule}
          </p>
          <p className="font-ui text-base leading-relaxed mt-1">
            <span className="font-semibold">Not an election of persons: </span>
            {vote.notAnElectionNote}
          </p>
        </div>
      </header>

      {step === "brief" && (
        <div className="grid gap-3 lg:grid-cols-5">
          <Card className="lg:col-span-3">
            <CardHeader>
              <CardTitle>Context</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="font-ui text-base leading-relaxed">{vote.background}</p>
              <div className="grid gap-2 sm:grid-cols-2">
                <div className="rounded-[var(--radius-md)] border border-border bg-success-soft/40 p-3">
                  <p className="font-ui text-sm font-medium uppercase tracking-wide text-success mb-1">
                    Yes camp (arguments)
                  </p>
                  <p className="font-ui text-base leading-relaxed">{vote.yesArg}</p>
                </div>
                <div className="rounded-[var(--radius-md)] border border-border bg-danger-soft/40 p-3">
                  <p className="font-ui text-sm font-medium uppercase tracking-wide text-danger mb-1">
                    No camp (arguments)
                  </p>
                  <p className="font-ui text-base leading-relaxed">{vote.noArg}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button onClick={() => setStep("ballot")}>Open subject ballot</Button>
                {vote.id === "ahv-2022" && (
                  <Button variant="outline" asChild>
                    <Link to="/loop">Same object through every office</Link>
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Info className="h-4 w-4 text-accent" />
                Teaching point
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-ui text-base leading-relaxed">{vote.citizenLesson}</p>
            </CardContent>
          </Card>
        </div>
      )}

      {step === "ballot" && (
        <Card className="max-w-xl mx-auto border-border-strong">
          <CardHeader className="border-b border-border bg-bg">
            <p className="font-ui text-sm uppercase tracking-wider font-medium">
              Simulated ballot on a subject (not electing a person)
            </p>
            <CardTitle className="text-lg leading-snug">{vote.question}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 pt-3">
            <div className="grid grid-cols-2 gap-3">
              {(["yes", "no"] as const).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setChoice(opt)}
                  className={cn(
                    "flex h-24 flex-col items-center justify-center gap-1 rounded-[var(--radius-md)] border-2 font-display text-xl font-semibold transition-colors",
                    choice === opt
                      ? opt === "yes"
                        ? "border-success bg-success-soft text-success"
                        : "border-danger bg-danger-soft text-danger"
                      : "border-border bg-bg-elevated hover:border-border-strong",
                  )}
                >
                  {choice === opt && <Check className="h-5 w-5" />}
                  {opt === "yes" ? "Yes" : "No"}
                </button>
              ))}
            </div>
            <p className="font-ui text-sm text-center">
              Private to this device. Then we show the historical popular result.
            </p>
            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-between">
              <Button variant="ghost" onClick={() => setStep("brief")}>
                Back to briefing
              </Button>
              <Button onClick={cast} disabled={!choice}>
                Cast ballot & reveal history
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {step === "result" && (
        <div className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-3">
            <Card>
              <CardContent className="pt-3">
                <p className="font-ui text-sm uppercase tracking-wide font-medium">
                  Your vote on the subject
                </p>
                <p
                  className={cn(
                    "mt-1 font-display text-2xl font-semibold capitalize",
                    yourChoice === "yes" ? "text-success" : "text-danger",
                  )}
                >
                  {yourChoice}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-3">
                <p className="font-ui text-sm uppercase tracking-wide font-medium">
                  Historical popular Yes
                </p>
                <p className="mt-1 font-display text-2xl font-semibold tabular flex items-center gap-2">
                  {hist.popularYes}%
                  {hist.passed ? (
                    <TrendingUp className="h-5 w-5 text-success" />
                  ) : (
                    <TrendingDown className="h-5 w-5 text-danger" />
                  )}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-3">
                <p className="font-ui text-sm uppercase tracking-wide font-medium">
                  Historical outcome
                </p>
                <p
                  className={cn(
                    "mt-1 font-display text-2xl font-semibold",
                    hist.passed ? "text-success" : "text-danger",
                  )}
                >
                  {hist.passed ? "Accepted" : "Rejected"}
                </p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Record (simplified teaching figures)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="h-3 w-full overflow-hidden rounded-full bg-surface-muted">
                <div
                  className={cn(
                    "h-full rounded-full",
                    hist.passed ? "bg-success" : "bg-danger",
                  )}
                  style={{ width: `${Math.min(hist.popularYes, 100)}%` }}
                />
              </div>
              <ul className="grid gap-2 sm:grid-cols-2 font-ui text-base">
                <li>
                  Turnout:{" "}
                  <span className="font-medium tabular">{hist.turnout}%</span>
                </li>
                {hist.cantonsYes != null && hist.cantonsTotal != null && (
                  <li>
                    Cantonal Yes (historical reporting):{" "}
                    <span className="font-medium tabular">
                      {hist.cantonsYes} / {hist.cantonsTotal}
                    </span>
                  </li>
                )}
              </ul>
              <p className="font-ui text-base leading-relaxed">{hist.note}</p>
              <div className="rounded-[var(--radius-md)] bg-accent-soft p-3">
                <p className="font-ui text-base leading-relaxed">
                  <span className="font-semibold">Why it matters: </span>
                  {vote.whyItMatters}
                </p>
              </div>
              <p className="font-ui text-base leading-relaxed border border-border rounded-[var(--radius-md)] p-3">
                {vote.notAnElectionNote}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <Button asChild>
                  <Link to="/votes">Other subject votes</Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link to="/system">Who elects whom</Link>
                </Button>
                {vote.id === "ahv-2022" && (
                  <Button variant="outline" asChild>
                    <Link to="/loop">AHV loop across offices</Link>
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
