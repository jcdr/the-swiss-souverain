import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, PenLine } from "lucide-react";
import { TOOLS, getVote } from "@/data/votes";
import { useProgress } from "@/store/progress";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const Route = createFileRoute("/tools")({
  component: ToolsPage,
});

function ToolsPage() {
  const completed = useProgress((s) => s.completedTools);
  const completeTool = useProgress((s) => s.completeTool);

  return (
    <div className="mx-auto max-w-5xl px-3 py-5 sm:px-5 sm:py-6 space-y-5 text-fg">
      <header className="space-y-2 max-w-2xl">
        <h1 className="font-display text-3xl font-semibold">
          Instruments (thresholds & majority rules)
        </h1>
        <p className="font-ui text-lg leading-relaxed">
          Each instrument has its own trigger and majority rule. Do not generalise
          “referendum” or “election” across rows. For the personnel map, open{" "}
          <Link to="/system" className="text-primary font-semibold underline">
            Who elects whom
          </Link>
          .
        </p>
      </header>

      <div className="grid gap-3">
        {TOOLS.map((tool, i) => {
          const done = completed.includes(tool.id);
          return (
            <Card key={tool.id} id={tool.id}>
              <CardHeader>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] bg-primary-soft font-display text-base font-semibold text-primary tabular">
                    {i + 1}
                  </span>
                  <CardTitle>{tool.title}</CardTitle>
                  {done && (
                    <Badge variant="success" className="gap-1">
                      <Check className="h-3 w-3" />
                      Studied
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <dl className="grid gap-2 sm:grid-cols-2">
                  <div className="rounded-[var(--radius-md)] bg-bg p-3 border border-border">
                    <dt className="font-ui text-sm uppercase tracking-wide font-medium mb-1">
                      Threshold / trigger
                    </dt>
                    <dd className="font-ui text-base font-medium leading-relaxed">
                      {tool.signature}
                    </dd>
                  </div>
                  <div className="rounded-[var(--radius-md)] bg-bg p-3 border border-border">
                    <dt className="font-ui text-sm uppercase tracking-wide font-medium mb-1">
                      Effect
                    </dt>
                    <dd className="font-ui text-base leading-relaxed">{tool.effect}</dd>
                  </div>
                  <div className="rounded-[var(--radius-md)] bg-success-soft/50 p-3 border border-border">
                    <dt className="font-ui text-sm uppercase tracking-wide text-success font-medium mb-1">
                      Citizen power
                    </dt>
                    <dd className="font-ui text-base leading-relaxed">
                      {tool.citizenPower}
                    </dd>
                  </div>
                  <div className="rounded-[var(--radius-md)] bg-warn-soft/50 p-3 border border-border">
                    <dt className="font-ui text-sm uppercase tracking-wide text-warn font-medium mb-1">
                      Limits
                    </dt>
                    <dd className="font-ui text-base leading-relaxed">{tool.limit}</dd>
                  </div>
                </dl>

                <p className="font-ui text-base font-semibold border border-border rounded-[var(--radius-md)] p-3 bg-surface">
                  {tool.notElection}
                </p>

                {tool.exampleIds.length > 0 && (
                  <div>
                    <p className="font-ui text-sm uppercase tracking-wide font-medium mb-2">
                      Concrete subject-vote examples
                    </p>
                    <ul className="flex flex-wrap gap-2">
                      {tool.exampleIds.map((id) => {
                        const v = getVote(id);
                        if (!v) return null;
                        return (
                          <li key={id}>
                            <Link
                              to="/votes/$voteId"
                              params={{ voteId: id }}
                              className="inline-flex items-center rounded-full border border-border bg-surface px-3 py-1.5 font-ui text-sm font-medium hover:border-border-strong"
                            >
                              {v.year}: {v.title}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}

                {!done ? (
                  <Button onClick={() => completeTool(tool.id)} variant="secondary">
                    <PenLine className="h-4 w-4" />
                    Mark as studied
                  </Button>
                ) : (
                  <p className="font-ui text-base text-success font-medium">
                    Counted toward unlocking offices.
                  </p>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card className="panel-dark border-transparent">
        <CardContent className="pt-3 space-y-2">
          <h2 className="font-display text-xl font-semibold">
            After instruments: live the loop
          </h2>
          <p className="font-ui text-base leading-relaxed">
            Reading thresholds is not enough. Walk AHV 21 from Parliament’s adoption
            through signatures, Council campaign, citizen vote, implementation, courts,
            and the yearly presidency.
          </p>
          <Button className="!bg-surface !text-fg hover:!bg-bg-elevated" asChild>
            <Link to="/loop">Open AHV democratic loop</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
