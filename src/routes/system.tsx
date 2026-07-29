import { createFileRoute, Link } from "@tanstack/react-router";
import {
  COMPARISON_TABLE,
  ELIGIBILITY_NOTES,
  FEDERAL_ELECTIONS,
  POPULAR_INSTRUMENTS,
} from "@/data/institutions";
import { useProgress } from "@/store/progress";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const Route = createFileRoute("/system")({
  component: SystemPage,
});

function SystemPage() {
  const completeTool = useProgress((s) => s.completeTool);
  const completed = useProgress((s) => s.completedTools);
  const studied = completed.includes("system-map");

  return (
    <div className="mx-auto max-w-5xl px-3 py-5 sm:px-5 sm:py-6 space-y-5 text-fg">
      <header className="space-y-2 max-w-3xl">
        <Badge variant="accent">Start here if you are new</Badge>
        <h1 className="font-display text-3xl font-semibold">
          Who elects whom — and what is not an election
        </h1>
        <p className="font-ui text-lg leading-relaxed">
          Most confusion about Swiss politics comes from importing another country’s
          map: a popular president, a prime minister who falls with every defeat, or
          calling every ballot an “election”. This page states chooser and system for each office.
        </p>
      </header>

      <Card className="border-primary/30 bg-primary-soft/40">
        <CardContent className="pt-3 space-y-2">
          <p className="font-display text-xl font-semibold">Two boxes to keep separate</p>
          <ul className="space-y-1.5 font-ui text-base leading-relaxed">
            <li>
              <strong className="font-semibold">Elections of persons</strong> — who sits
              in which office (National Council, Council of States; then the Assembly
              elects the Federal Council, Chancellor, federal judges, yearly president
              among the seven).
            </li>
            <li>
              <strong className="font-semibold">Votes on subjects</strong> — Yes/No on a
              constitutional text, a statute, a treaty object, or a territorial question.
              These do not appoint Federal Councillors.
            </li>
          </ul>
        </CardContent>
      </Card>

      <section className="space-y-2">
        <h2 className="font-display text-2xl font-semibold">Federal offices: chooser & system</h2>
        <div className="grid gap-2">
          {FEDERAL_ELECTIONS.map((row) => (
            <Card key={row.id}>
              <CardHeader>
                <CardTitle className="text-lg">{row.office}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 font-ui text-base leading-relaxed">
                <p>
                  <span className="font-semibold">Who chooses: </span>
                  {row.whoChooses}
                </p>
                <p>
                  <span className="font-semibold">Voting system: </span>
                  {row.votingSystem}
                </p>
                <p>
                  <span className="font-semibold">Term: </span>
                  {row.term}
                </p>
                <div className="rounded-[var(--radius-md)] border border-border bg-bg p-3">
                  <p className="font-semibold mb-1">Do not confuse with</p>
                  <ul className="list-disc pl-5 space-y-1">
                    {row.notToBeConfusedWith.map((n) => (
                      <li key={n}>{n}</li>
                    ))}
                  </ul>
                </div>
                <p>
                  <span className="font-semibold">If you know other systems: </span>
                  {row.otherSystemsContrast}
                </p>
                <p className="text-sm font-medium">{row.constitutionHint}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-2xl font-semibold">Subject-vote instruments</h2>
        <div className="grid gap-2">
          {POPULAR_INSTRUMENTS.map((inst) => (
            <Card key={inst.id}>
              <CardHeader>
                <div className="flex flex-wrap gap-1.5 items-center">
                  <CardTitle className="text-lg">{inst.name}</CardTitle>
                  <Badge variant="muted">Not an election of persons</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-2 font-ui text-base leading-relaxed">
                <p>
                  <span className="font-semibold">Decides: </span>
                  {inst.whatItDecides}
                </p>
                <p>
                  <span className="font-semibold">Who triggers: </span>
                  {inst.whoTriggers}
                </p>
                <p>
                  <span className="font-semibold">Threshold: </span>
                  {inst.threshold}
                </p>
                <p>
                  <span className="font-semibold">Final decision: </span>
                  {inst.whoDecidesFinally}
                </p>
                <p>
                  <span className="font-semibold">Majority rule: </span>
                  {inst.majorityRule}
                </p>
                <p>
                  <span className="font-semibold">Common confusion: </span>
                  {inst.commonConfusion}
                </p>
                <p>
                  <span className="font-semibold">Other systems: </span>
                  {inst.otherSystemsContrast}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-2xl font-semibold">Eligibility notes (read precisely)</h2>
        <Card>
          <CardContent className="pt-3 space-y-2 font-ui text-base leading-relaxed">
            <p>{ELIGIBILITY_NOTES.federalVoting}</p>
            <p>{ELIGIBILITY_NOTES.federalCouncil}</p>
            <p>{ELIGIBILITY_NOTES.president}</p>
            <p>{ELIGIBILITY_NOTES.judges}</p>
          </CardContent>
        </Card>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-2xl font-semibold">Quick contrast table</h2>
        <div className="overflow-x-auto border border-border rounded-[var(--radius-lg)] bg-surface">
          <table className="w-full min-w-[40rem] text-left font-ui text-sm">
            <thead className="bg-surface-muted">
              <tr>
                <th className="p-2 font-semibold">Topic</th>
                <th className="p-2 font-semibold">Switzerland</th>
                <th className="p-2 font-semibold">US (rough)</th>
                <th className="p-2 font-semibold">Westminster (rough)</th>
                <th className="p-2 font-semibold">France (rough)</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_TABLE.map((row) => (
                <tr key={row.topic} className="border-t border-border align-top">
                  <td className="p-2 font-semibold">{row.topic}</td>
                  <td className="p-2">{row.switzerland}</td>
                  <td className="p-2">{row.us}</td>
                  <td className="p-2">{row.westminster}</td>
                  <td className="p-2">{row.france}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="font-ui text-sm leading-relaxed">
          Foreign columns are teaching contrasts, not full constitutional treatises.
        </p>
      </section>

      <div className="flex flex-wrap gap-2">
        {!studied ? (
          <Button
            onClick={() => completeTool("system-map")}
            variant="secondary"
          >
            Mark institutions map as studied
          </Button>
        ) : (
          <Badge variant="success">Institutions map studied</Badge>
        )}
        <Button variant="outline" asChild>
          <Link to="/loop">Open the AHV democratic loop</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link to="/votes">Subject ballots</Link>
        </Button>
      </div>
    </div>
  );
}
