import { createFileRoute } from "@tanstack/react-router";
import { RolePath } from "@/components/role-path";

export const Route = createFileRoute("/roles/")({
  component: RolesPage,
});

function RolesPage() {
  return (
    <div className="mx-auto max-w-3xl px-3 py-5 sm:px-5 sm:py-6 space-y-3">
      <header className="space-y-2">
        <h1 className="font-display text-3xl font-semibold text-fg">
          Offices & limits
        </h1>
        <p className="font-ui text-lg text-fg leading-relaxed">
          This is a <strong className="font-semibold">study path</strong>, not a
          mandatory career ladder. Eligible Swiss citizens can be elected to
          Parliament, to judicial office, and to the Federal Council. Only
          President of the Federal Council is different: Parliament chooses that
          yearly chair among the seven already in office. Unlock each briefing by
          voting, studying tools, completing scenarios, and reading history.
        </p>
      </header>
      <RolePath />
    </div>
  );
}
