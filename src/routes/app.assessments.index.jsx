import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, ClipboardCheck, Timer } from "lucide-react";
import PageHeader from "@/components/app/PageHeader";
import TrackIcon from "@/components/app/TrackIcon";
import { Button } from "@/components/ui/button";
import { TRACKS } from "@/lib/assessment-data";
import { averageScore, scoreLabel } from "@/lib/app-logic";
import { useMyData } from "@/lib/store";

export const Route = createFileRoute("/app/assessments/")({
  component: AssessmentsPage,
});

function AssessmentsPage() {
  const { results } = useMyData();
  const byTrack = new Map(results.map((result) => [result.trackId, result]));
  const average = averageScore(results);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Signature assessment"
        title="Prove what you can do"
        description="Seven industry tracks, multiple-choice questions and a practical challenge. Results are scored instantly and saved to your passport."
        actions={
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-slate-300">
            <BadgeCheck className="h-3.5 w-3.5 text-verified" />
            {results.length} of {TRACKS.length} completed
            {results.length ? ` · avg ${average}%` : ""}
          </span>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {TRACKS.map((track) => {
          const result = byTrack.get(track.id);
          return (
            <article
              key={track.id}
              className="group flex flex-col rounded-2xl border border-white/[0.08] bg-[linear-gradient(160deg,rgba(30,41,59,0.5),rgba(11,19,34,0.75))] p-5 transition hover:-translate-y-0.5 hover:border-electric/40 hover:shadow-glow"
            >
              <div className="flex items-start justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-electric/12 text-blue-300 ring-1 ring-inset ring-electric/25">
                  <TrackIcon icon={track.icon} />
                </span>
                {result ? (
                  <span className="rounded-full bg-verified/15 px-2.5 py-1 text-[0.65rem] font-semibold text-emerald-300">
                    {result.score}% · {scoreLabel(result.score)}
                  </span>
                ) : (
                  <span className="rounded-full border border-white/10 px-2.5 py-1 text-[0.65rem] text-slate-500">
                    Not started
                  </span>
                )}
              </div>

              <h2 className="mt-4 font-display text-base font-bold text-white">{track.name}</h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">{track.blurb}</p>

              <div className="mt-3 flex items-center gap-3 text-[0.68rem] text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <Timer className="h-3 w-3" /> {track.duration}
                </span>
                <span className="inline-flex items-center gap-1">
                  <ClipboardCheck className="h-3 w-3" /> {track.questions.length} questions + practical
                </span>
              </div>

              {result ? (
                <div className="mt-3">
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-[linear-gradient(90deg,#2563eb,#60a5fa)]"
                      style={{ width: `${result.score}%` }}
                    />
                  </div>
                </div>
              ) : null}

              <Button asChild className="mt-5 w-full rounded-xl" variant={result ? "outline" : "default"}>
                <Link to="/app/assessments/$trackId" params={{ trackId: track.id }}>
                  {result ? "Retake assessment" : "Start assessment"}
                  <ArrowRight className="ml-1.5 h-4 w-4" />
                </Link>
              </Button>
            </article>
          );
        })}
      </div>

      <p className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 text-[0.7rem] leading-relaxed text-slate-500">
        Assessment questions are illustrative and scoring is simulated. Results demonstrate the
        experience; they are not an official competency certification.
      </p>
    </div>
  );
}