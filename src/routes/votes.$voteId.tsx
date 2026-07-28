import { createFileRoute, notFound } from "@tanstack/react-router";
import { getVote } from "@/data/votes";
import { VoteBallot } from "@/components/vote-ballot";

export const Route = createFileRoute("/votes/$voteId")({
  component: VoteDetailPage,
});

function VoteDetailPage() {
  const { voteId } = Route.useParams();
  const vote = getVote(voteId);
  if (!vote) throw notFound();

  return (
    <div className="mx-auto max-w-5xl px-4 py-5 sm:px-5 sm:py-6">
      <VoteBallot vote={vote} />
    </div>
  );
}
