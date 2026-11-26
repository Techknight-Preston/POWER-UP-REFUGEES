import { Link } from "@tanstack/react-router";
import { ArrowRight, FileCheck2 } from "lucide-react";
import StatusPill from "@/components/app/StatusPill";
import { formatDate } from "@/lib/app-logic";

const PROGRESS = { submitted: 33, in_review: 66, verified: 100, needs_info: 50 };

export default function CredentialPipeline({ credentials }) {
  const items = credentials.slice(0, 4);

  return (
    <section className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-base font-bold text-white">Credential review pipeline</h2>
          <p className="mt-0.5 text-xs text-slate-500">Every document and where it stands right now.</p>
        </div>
        <Link to="/app/credentials" className="text-xs font-semibold text-blue-300 hover:text-blue-200">
          Manage
        </Link>
      </div>

      <ul className="mt-4 space-y-3">
        {items.map((credential) => (
          <li key={credential.id} className="rounded-xl border border-white/[0.07] bg-[#0b1322]/60 p-3.5">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-electric/12 text-blue-300">
                <FileCheck2 className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex min-w-0 flex-wrap items-center gap-2">
                  <p className="min-w-0 truncate text-sm font-semibold text-white">
                    {credential.qualification}
                  </p>
                  <StatusPill status={credential.status} />
                </div>
                <p className="mt-0.5 truncate text-xs text-slate-500">
                  {credential.institution} · submitted {formatDate(credential.submittedAt)}
                </p>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
                  <div
                    className={`h-full rounded-full ${
                      credential.status === "needs_info" ? "bg-gold" : "bg-electric"
                    }`}
                    style={{ width: `${PROGRESS[credential.status] ?? 25}%` }}
                  />
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <Link
        to="/app/credentials"
        className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white"
      >
        Submit another document <ArrowRight className="h-3.5 w-3.5" />
      </Link>
    </section>
  );
}