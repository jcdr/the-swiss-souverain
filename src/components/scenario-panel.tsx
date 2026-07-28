import { useState } from "react";
import { CheckCircle2, Circle } from "lucide-react";
import type { Scenario } from "@/data/roles";
import { useProgress } from "@/store/progress";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function ScenarioPanel({ scenario }: { scenario: Scenario }) {
  const record = useProgress((s) => s.completedScenarios[scenario.id]);
  const recordScenario = useProgress((s) => s.recordScenario);
  const [selected, setSelected] = useState<string | null>(
    record?.choiceId ?? null,
  );
  const [revealed, setRevealed] = useState(Boolean(record));

  const choice = scenario.choices.find((c) => c.id === selected);

  function submit() {
    if (!selected || !choice) return;
    recordScenario(scenario.id, selected, Boolean(choice.correct));
    setRevealed(true);
  }

  return (
    <Card>
      <CardHeader>
        <p className="font-ui text-sm font-medium uppercase tracking-wider text-fg">
          Scenario
        </p>
        <CardTitle>{scenario.title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="font-ui text-base text-fg leading-relaxed">
          {scenario.context}
        </p>
        <p className="font-display text-base font-semibold leading-snug">
          {scenario.prompt}
        </p>
        <ul className="space-y-2">
          {scenario.choices.map((c) => {
            const active = selected === c.id;
            const showResult = revealed && active;
            return (
              <li key={c.id}>
                <button
                  type="button"
                  disabled={revealed}
                  onClick={() => setSelected(c.id)}
                  className={cn(
                    "flex w-full items-start gap-3 rounded-[var(--radius-md)] border px-3 py-3 text-left transition-colors",
                    active
                      ? "border-primary bg-primary-soft"
                      : "border-border bg-bg-elevated hover:border-border-strong",
                    revealed && c.correct && "border-success bg-success-soft",
                    revealed && active && !c.correct && "border-danger bg-danger-soft",
                  )}
                >
                  {active ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  ) : (
                    <Circle className="mt-0.5 h-5 w-5 shrink-0 text-fg" />
                  )}
                  <span className="font-ui text-base leading-snug">{c.label}</span>
                  {showResult && (
                    <span className="sr-only">
                      {c.correct ? "Strong answer" : "Weaker answer"}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        {!revealed && (
          <Button onClick={submit} disabled={!selected} className="w-full sm:w-auto">
            See institutional logic
          </Button>
        )}

        {revealed && choice && (
          <div className="space-y-3 rounded-[var(--radius-md)] border border-border bg-bg p-3">
            <p className="font-ui text-base leading-relaxed">{choice.outcome}</p>
            <p className="font-ui text-base text-accent leading-relaxed">
              <span className="font-medium">Insight: </span>
              {choice.insight}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
