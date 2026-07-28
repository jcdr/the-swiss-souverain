import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, ChevronRight } from "lucide-react";
import { POPULAR_VOTES, type PopularVote } from "@/data/votes";
import { useProgress } from "@/store/progress";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/votes/")({
  component: VotesPage,
});

const KIND: Record<PopularVote["kind"], string> = {
  initiative: "Initiative",
  "optional-referendum": "Optional referendum",
  "mandatory-referendum": "Mandatory referendum",
  plebiscite: "Subject vote",
};

function VotesPage() {
  const completed = useProgress((s) => s.completedVotes);

  return (
    <div className="mx-auto max-w-5xl px-3 py-5 sm:px-5 sm:py-6 space-y-4 text-fg">
      <header className="space-y-2 max-w-2xl">
        <h1 className="font-display text-3xl font-semibold">
          Votes on subjects (not elections)
        </h1>
        <p className="font-ui text-lg leading-relaxed">
          Each card is a historical Yes/No on a concrete object. Majority rules differ:
          constitutional initiatives need people <em className="not-italic font-semibold">and</em>{" "}
          cantons; optional referendums on ordinary acts need the popular majority only.
          Read the majority box before you vote.
        </p>
      </header>

      <ul className="grid gap-2 sm:grid-cols-2">
        {POPULAR_VOTES.map((vote) => {
          const done = Boolean(completed[vote.id]);
          return (
            <li key={vote.id}>
              <Link to="/votes/$voteId" params={{ voteId: vote.id }}>
                <Card
                  className={cn(
                    "h-full transition-colors hover:border-border-strong hover:bg-bg-elevated",
                    done && "border-success/30",
                  )}
                >
                  <CardContent className="flex h-full flex-col gap-2 pt-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Badge variant="muted">{vote.year}</Badge>
                      <Badge variant="accent">{KIND[vote.kind]}</Badge>
                      {done && (
                        <Badge variant="success" className="gap-1">
                          <Check className="h-3 w-3" />
                          Done
                        </Badge>
                      )}
                    </div>
                    <h2 className="font-display text-xl font-semibold leading-snug">
                      {vote.title}
                    </h2>
                    <p className="font-ui text-base line-clamp-3 flex-1 leading-snug">
                      {vote.question}
                    </p>
                    <p className="font-ui text-sm leading-snug">
                      <span className="font-semibold">Majority: </span>
                      {vote.majorityRule.slice(0, 100)}
                      {vote.majorityRule.length > 100 ? "…" : ""}
                    </p>
                    <span className="inline-flex items-center gap-1 font-ui text-base font-medium text-primary">
                      {done ? "Review result" : "Open subject ballot"}
                      <ChevronRight className="h-4 w-4" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
