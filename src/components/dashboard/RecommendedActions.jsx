import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export default function RecommendedActions({ actions }) {
  return (
    <section className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
      <h2 className="font-display text-base font-bold text-white">Recommended next</h2>
      <p className="mt-0.5 text-xs text-slate-500">Based on your profile and assessment evidence.</p>

      <ul className="mt-4 space-y-2">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <li key={action.title}>
              <Link
                to={action.to}
                params={action.params}
                className="group flex items-start gap-3 rounded-xl border border-white/[0.07] bg-[#0b1322]/60 p-3 transition hover:border-electric/40 hover:bg-white/[0.04]"
              >
                <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-electric/12 text-blue-300">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-white">{action.title}</span>
                  <span className="mt-0.5 block text-[0.72rem] leading-snug text-slate-500">
                    {action.description}
                  </span>
                </span>
                <ArrowRight className="mt-1.5 h-3.5 w-3.5 shrink-0 text-slate-600 transition group-hover:text-gold" />
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}