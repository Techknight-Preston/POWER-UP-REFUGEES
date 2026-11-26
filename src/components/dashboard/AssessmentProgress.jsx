import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import TrackIcon from "@/components/app/TrackIcon";
import { TRACKS } from "@/lib/assessment-data";

export default function AssessmentProgress({ results }) {
  const byTrack = new Map(results.map((result) => [result.trackId, result]));
  const rows = TRACKS.filter((track) => byTrack.has(track.id));
  const nextTrack = TRACKS.find((track) => !byTrack.has(track.id));

  return (
    <section className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-base font-bold text-white">Skills assessment progress</h2>
          <p className="mt-0.5 text-xs text-slate-500">Scored evidence in each industry track.</p>
        </div>
        <Link to="/app/assessments" className="text-xs font-semibold text-blue-300 hover:text-blue-200">
          All tracks
        </Link>
      </div>

      {rows.length ? (
        <div className="mt-4 space-y-3.5">
          {rows.map((result) => {
            const track = TRACKS.find((item) => item.id === result.trackId);
            return (
              <div key={result.id}>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex min-w-0 items-center gap-2 text-sm text-slate-300">
                    <TrackIcon icon={track?.icon} className="h-4 w-4 shrink-0 text-slate-500" />
                    <span className="truncate">{track?.name}</span>
                  </span>
                  <span className="shrink-0 text-sm font-semibold text-white">{result.score}%</span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
                  <div
                    className="h-full rounded-full bg-[linear-gradient(90deg,#2563eb,#60a5fa)]"
                    style={{ width: `${result.score}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="mt-4 rounded-xl border border-dashed border-white/10 px-4 py-6 text-center text-sm text-slate-500">
          No assessments completed yet. Your first one takes about ten minutes.
        </p>
      )}

      {nextTrack ? (
        <Link
          to="/app/assessments/$trackId"
          params={{ trackId: nextTrack.id }}
          className="mt-4 flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#0b1322]/60 px-4 py-3 text-sm text-slate-300 transition hover:border-electric/40 hover:text-white"
        >
          <span className="inline-flex items-center gap-2">
            <TrackIcon icon={nextTrack.icon} className="h-4 w-4 text-blue-300" />
            Try {nextTrack.name}
          </span>
          <ArrowRight className="h-4 w-4 text-gold" />
        </Link>
      ) : null}
    </section>
  );
}