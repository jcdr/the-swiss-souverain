import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Lock, Shield, Vote, Zap } from "lucide-react";
import { getRole, getNextRole, type RoleId } from "@/data/roles";
import { ScenarioPanel } from "@/components/scenario-panel";
import { useProgress } from "@/store/progress";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const Route = createFileRoute("/roles/$roleId")({
  component: RoleDetailPage,
});

function RoleDetailPage() {
  const { roleId } = Route.useParams();
  const role = getRole(roleId);
  if (!role) throw notFound();

  const unlocked = useProgress((s) => s.unlockedRoles);
  const isOpen = unlocked.includes(role.id as RoleId);
  const next = getNextRole(role.id as RoleId);

  if (!isOpen) {
    return (
      <div className="mx-auto max-w-lg px-3 py-10 text-center space-y-3 text-fg">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-surface-muted">
          <Lock className="h-6 w-6" />
        </div>
        <h1 className="font-display text-2xl font-semibold">{role.title}</h1>
        <p className="font-ui text-lg leading-relaxed">{role.unlockHint}</p>
        <div className="flex flex-wrap justify-center gap-2">
          <Button asChild>
            <Link to="/system">Who elects whom</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/">Back</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-3 py-5 sm:px-5 sm:py-6 space-y-4 text-fg">
      <div>
        <Button variant="ghost" size="sm" asChild className="mb-2 -ml-2">
          <Link to="/roles">
            <ArrowLeft className="h-4 w-4" />
            All offices
          </Link>
        </Button>
        <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
          <Badge variant="muted">Study level {role.level}</Badge>
          <Badge variant={role.color === "primary" ? "default" : "accent"}>
            {role.shortTitle}
          </Badge>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold">
          {role.title}
        </h1>
        <p className="mt-1 font-ui text-lg font-medium">{role.subtitle}</p>
        <p className="mt-2 max-w-3xl font-ui text-lg leading-relaxed">
          {role.summary}
        </p>
      </div>

      <Card className="border-primary/25 bg-primary-soft/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Vote className="h-4 w-4 text-primary" />
            How this office is filled (read before powers)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 font-ui text-base leading-relaxed">
          <p>
            <span className="font-semibold">Who chooses: </span>
            {role.howChosen.chooser}
          </p>
          <p>
            <span className="font-semibold">System: </span>
            {role.howChosen.system}
          </p>
          <p>
            <span className="font-semibold">If you know other systems: </span>
            {role.howChosen.contrast}
          </p>
        </CardContent>
      </Card>

      <div className="grid gap-2 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Zap className="h-4 w-4 text-primary" />
              Powers & tasks
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-1.5">
              {role.powers.map((p) => (
                <li key={p} className="flex gap-2 font-ui text-base leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {p}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Shield className="h-4 w-4 text-accent" />
              Hard limits
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-1.5">
              {role.limits.map((p) => (
                <li key={p} className="flex gap-2 font-ui text-base leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {p}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-bg border-dashed">
        <CardHeader>
          <CardTitle className="text-lg">A week in this role</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="grid gap-1.5 sm:grid-cols-2">
            {role.dailyLife.map((d) => (
              <li
                key={d}
                className="rounded-[var(--radius-md)] border border-border bg-surface px-3 py-2 font-ui text-base"
              >
                {d}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <section className="space-y-2">
        <h2 className="font-display text-2xl font-semibold">Precision scenarios</h2>
        <p className="font-ui text-base max-w-2xl leading-relaxed">
          Answers follow constitutional procedure, not party preference. Wrong
          options often import US, French, or Westminster assumptions.
        </p>
        <div className="grid gap-2">
          {role.scenarios.map((s) => (
            <ScenarioPanel key={s.id} scenario={s} />
          ))}
        </div>
      </section>

      {next && (
        <Card className="border-primary/20 bg-primary-soft/30">
          <CardContent className="pt-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-ui text-sm uppercase tracking-wide font-medium">
                Next study briefing
              </p>
              <p className="font-display text-xl font-semibold">{next.title}</p>
              <p className="font-ui text-base">{next.unlockHint}</p>
            </div>
            <Button variant="outline" asChild>
              <Link to="/roles/$roleId" params={{ roleId: next.id }}>
                View requirements
              </Link>
            </Button>
          </CardContent>
        </Card>
      )}

      {role.id === "president" && (
        <Card className="panel-dark border-transparent">
          <CardContent className="pt-3 space-y-3">
            <h2 className="font-display text-xl font-semibold">
              End of the study path — not a monarchical summit
            </h2>
            <p className="font-ui text-base leading-relaxed">
              You still cannot map this office onto a popular multi-year presidency.
              The yearly chair is chosen by the United Federal Assembly among the
              seven. The sovereign remains the eligible citizens (and the cantons on
              constitutional objects) voting on subjects.
            </p>
            <Button className="!bg-surface !text-fg hover:!bg-bg-elevated" asChild>
              <Link to="/loop">Replay the AHV loop</Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
