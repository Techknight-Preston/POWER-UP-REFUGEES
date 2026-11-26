import { ClipboardCheck, FileCheck2, ShieldCheck, UserRound } from "lucide-react";
import { formatDateTime } from "@/lib/app-logic";

const ICONS = {
  credential: FileCheck2,
  assessment: ClipboardCheck,
  review: ShieldCheck,
  profile: UserRound,
};

export default function ActivityFeed({ activities }) {
  const items = activities.slice(0, 6);

  return (
    <section className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
      <h2 className="font-display text-base font-bold text-white">Recent activity</h2>
      <p className="mt-0.5 text-xs text-slate-500">Everything that moved in your file.</p>

      {items.length ? (
        <ol className="mt-4 space-y-3.5">
          {items.map((activity, index) => {
            const Icon = ICONS[activity.type] ?? UserRound;
            return (
              <li key={activity.id} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/[0.06] text-slate-400">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  {index < items.length - 1 ? <span className="mt-1 h-full w-px bg-white/[0.08]" /> : null}
                </div>
                <div className="min-w-0 pb-1">
                  <p className="text-sm leading-snug text-slate-300">{activity.message}</p>
                  <p className="mt-0.5 text-[0.68rem] text-slate-500">{formatDateTime(activity.at)}</p>
                </div>
              </li>
            );
          })}
        </ol>
      ) : (
        <p className="mt-4 text-sm text-slate-500">No activity yet. Submit a credential to begin.</p>
      )}
    </section>
  );
}