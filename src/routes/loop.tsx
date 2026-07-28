import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Circle } from "lucide-react";
import { LOOP_META, LOOP_STEPS } from "@/data/loop";
import { useProgress } from "@/store/progress";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/loop")({
  component: LoopPage,
});

function LoopPage() {
  const recordLoopStep = useProgress((s) => s.recordLoopStep);
  const loopStepsDone = useProgress((s) => s.completedLoopSteps);
  const [index, setIndex] = useState(0);
  const step = LOOP_STEPS[index]!;
  const [selected, setSelected] = useState<string | null>(
    loopStepsDone[step.id]?.choiceId ?? null,
  );
  const [revealed, setRevealed] = useState(Boolean(loopStepsDone[step.id]));

  const doneCount = useMemo(
    () => Object.keys(loopStepsDone).length,
    [loopStepsDone],
  );

  function go(i: number) {
    const next = LOOP_STEPS[i]!;
    setIndex(i);
    const rec = useProgress.getState().completedLoopSteps[next.id];
    setSelected(rec?.choiceId ?? null);
    setRevealed(Boolean(rec));
  }

  function submit() {
    if (!selected) return;
    const choice = step.choices.find((c) => c.id === selected);
    if (!choice) return;
    recordLoopStep(step.id, selected, Boolean(choice.accurate));
    setRevealed(true);
  }

  const choice = step.choices.find((c) => c.id === selected);
  const complete = doneCount >= LOOP_STEPS.length;

  return (
    <div className="mx-auto max-w-3xl px-3 py-5 sm:px-5 sm:py-6 space-y-4 text-fg">
      <header className="space-y-2">
        <Badge variant="accent">Same subject · every office</Badge>
        <h1 className="font-display text-3xl font-semibold">{LOOP_META.title}</h1>
        <p className="font-ui text-lg leading-relaxed">{LOOP_META.subtitle}</p>
        <Card>
          <CardContent className="pt-3 space-y-2 font-ui text-base leading-relaxed">
            <p>
              <span className="font-semibold">Object: </span>
              {LOOP_META.subject}
            </p>
            <p>
              <span className="font-semibold">Why this example: </span>
              {LOOP_META.whyThisExample}
            </p>
            <p>
              <span className="font-semibold">Caution: </span>
              {LOOP_META.caution}
            </p>
            <p className="font-semibold">{LOOP_META.notAnElection}</p>
          </CardContent>
        </Card>
      </header>

      <div className="flex flex-wrap gap-1.5">
        {LOOP_STEPS.map((s, i) => {
          const done = Boolean(loopStepsDone[s.id]);
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => go(i)}
              className={cn(
                "rounded-full border px-2.5 py-1 font-ui text-sm font-medium",
                i === index
                  ? "border-primary bg-primary-soft text-primary"
                  : done
                    ? "border-success bg-success-soft text-success"
                    : "border-border bg-surface text-fg",
              )}
            >
              {i + 1}. {s.officeId}
            </button>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <p className="font-ui text-sm font-medium uppercase tracking-wide">
            {step.calendar}
          </p>
          <CardTitle className="text-xl">{step.phaseTitle}</CardTitle>
          <p className="font-ui text-base font-semibold">
            Office lens: {step.officeLabel}
          </p>
        </CardHeader>
        <CardContent className="space-y-3">
          <div>
            <p className="font-ui text-sm font-semibold uppercase tracking-wide mb-1">
              Institutional facts
            </p>
            <ul className="space-y-1.5">
              {step.facts.map((f) => (
                <li
                  key={f}
                  className="flex gap-2 font-ui text-base leading-relaxed"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <p className="font-ui text-base leading-relaxed rounded-[var(--radius-md)] bg-bg border border-border p-3">
            <span className="font-semibold">You are: </span>
            {step.youAre}
          </p>
          <p className="font-display text-lg font-semibold leading-snug">
            {step.prompt}
          </p>
          <ul className="space-y-2">
            {step.choices.map((c) => {
              const active = selected === c.id;
              return (
                <li key={c.id}>
                  <button
                    type="button"
                    disabled={revealed}
                    onClick={() => setSelected(c.id)}
                    className={cn(
                      "flex w-full items-start gap-3 rounded-[var(--radius-md)] border px-3 py-3 text-left",
                      active
                        ? "border-primary bg-primary-soft"
                        : "border-border bg-bg-elevated hover:border-border-strong",
                      revealed && c.accurate && "border-success bg-success-soft",
                      revealed && active && !c.accurate && "border-danger bg-danger-soft",
                    )}
                  >
                    {active ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    ) : (
                      <Circle className="mt-0.5 h-5 w-5 shrink-0" />
                    )}
                    <span className="font-ui text-base leading-snug">{c.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          {!revealed && (
            <Button onClick={submit} disabled={!selected}>
              Check institutional reading
            </Button>
          )}

          {revealed && choice && (
            <div className="space-y-2 rounded-[var(--radius-md)] border border-border bg-bg p-3">
              <p className="font-ui text-base leading-relaxed">{choice.feedback}</p>
              <p className="font-ui text-base leading-relaxed font-medium">
                {step.bridge}
              </p>
            </div>
          )}

          <div className="flex flex-wrap justify-between gap-2 pt-1">
            <Button
              variant="ghost"
              disabled={index === 0}
              onClick={() => go(index - 1)}
            >
              <ArrowLeft className="h-4 w-4" />
              Previous office
            </Button>
            {index < LOOP_STEPS.length - 1 ? (
              <Button
                disabled={!revealed}
                onClick={() => go(index + 1)}
              >
                Next office
                <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button disabled={!complete} asChild={complete}>
                {complete ? (
                  <Link to="/roles/$roleId" params={{ roleId: "president" }}>
                    Loop complete — open presidency briefing
                  </Link>
                ) : (
                  <span>Finish this step to complete the loop</span>
                )}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      <p className="font-ui text-base">
        Progress: {doneCount} / {LOOP_STEPS.length} office steps recorded.{" "}
        <Link to="/votes/$voteId" params={{ voteId: "ahv-2022" }} className="text-primary font-medium underline">
          Open the AHV 21 ballot simulation
        </Link>
      </p>
    </div>
  );
}
