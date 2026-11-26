import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, BadgeCheck, BookOpen, CheckCircle2, Info, Target, XCircle } from "lucide-react";
import PageHeader from "@/components/app/PageHeader";
import ProgressRing from "@/components/app/ProgressRing";
import RadarChart from "@/components/gap/RadarChart";
import { Button } from "@/components/ui/button";
import { gapAnalysis } from "@/lib/app-logic";
import { PATHWAYS } from "@/lib/pathways";
import { useApp, useMyData } from "@/lib/store";

export const Route = createFileRoute("/app/gap")({
  component: GapPage,
});

function GapPage() {
  const { user, results } = useMyData();
  const { updateProfile } = useApp();
  const [pathwayId, setPathwayId] = useState(
    user?.profile?.targetPathway || PATHWAYS[0].id
  );
  const analysis = gapAnalysis(pathwayId, user, results);

  function selectPathway(id) {
    setPathwayId(id);
    updateProfile({ targetPathway: id });
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Qualification gap analysis"
        title="How close are you?"
        description="Compare the competencies you can evidence against a UN-facing career pathway, and see exactly what to close next."
      />

      <section className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
        <h2 className="font-display text-base font-bold text-white">Choose a career pathway</h2>
        <p className="mt-0.5 text-xs text-slate-500">
          Your selection is saved as your target pathway.
        </p>
        <div className="mt-4 grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
          {PATHWAYS.map((pathway) => {
            const active = pathway.id === pathwayId;
            return (
              <button
                key={pathway.id}
                type="button"
                onClick={() => selectPathway(pathway.id)}
                className={`rounded-xl border p-3.5 text-left transition ${
                  active
                    ? "border-electric/60 bg-electric/12 shadow-glow"
                    : "border-white/[0.08] bg-[#0b1322]/50 hover:border-white/20"
                }`}
              >
                <span className={`block text-sm font-semibold ${active ? "text-white" : "text-slate-300"}`}>
                  {pathway.name}
                </span>
                <span className="mt-0.5 block text-[0.68rem] leading-snug text-slate-500">
                  {pathway.sector}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {analysis ? (
        <>
          <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
            <section className="rounded-2xl border border-white/[0.08] bg-[linear-gradient(150deg,rgba(30,41,59,0.55),rgba(11,19,34,0.8))] p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="micro-label">Pathway readiness</p>
                  <h2 className="mt-1 font-display text-lg font-bold text-white">{analysis.pathway.name}</h2>
                  <p className="mt-1 text-xs text-slate-400">{analysis.pathway.blurb}</p>
                </div>
                <ProgressRing value={analysis.progress} size={84} tone="gold" sublabel="Ready" />
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {analysis.pathway.agencies.map((agency) => (
                  <span
                    key={agency}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[0.68rem] text-slate-300"
                  >
                    {agency}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex items-center gap-4 text-[0.7rem] text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-electric" /> You
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full border border-dashed border-gold" /> Role
                  requirement
                </span>
              </div>

              <div className="mt-2">
                <RadarChart data={analysis.radar} />
              </div>
            </section>

            <div className="space-y-4">
              <section className="rounded-2xl border border-verified/25 bg-verified/[0.05] p-5">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-verified" />
                  <h2 className="font-display text-base font-bold text-white">
                    Competencies you already evidence
                  </h2>
                  <span className="ml-auto text-xs text-emerald-300">
                    {analysis.existing.length}/{analysis.pathway.requirements.length}
                  </span>
                </div>
                {analysis.existing.length ? (
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {analysis.existing.map((item) => (
                      <li
                        key={item.skill}
                        className="flex items-center justify-between gap-2 rounded-lg border border-white/[0.07] bg-black/20 px-3 py-2"
                      >
                        <span className="text-xs text-slate-200">{item.skill}</span>
                        <Level value={item.level} />
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-xs text-slate-400">
                    None yet. Complete an assessment in a related track to evidence these skills.
                  </p>
                )}
              </section>

              <section className="rounded-2xl border border-gold/25 bg-gold/[0.05] p-5">
                <div className="flex items-center gap-2">
                  <Target className="h-4 w-4 text-gold" />
                  <h2 className="font-display text-base font-bold text-white">Competencies to build</h2>
                  <span className="ml-auto text-xs text-amber-200">{analysis.gaps.length} open</span>
                </div>
                {analysis.gaps.length ? (
                  <ul className="mt-3 space-y-2">
                    {analysis.gaps.map((item) => (
                      <li
                        key={item.skill}
                        className="flex items-center justify-between gap-2 rounded-lg border border-white/[0.07] bg-black/20 px-3 py-2"
                      >
                        <span className="inline-flex items-center gap-2 text-xs text-slate-200">
                          <XCircle className="h-3.5 w-3.5 text-gold" /> {item.skill}
                        </span>
                        <span className="text-[0.65rem] text-slate-500">
                          target level {item.level ? `${item.level}/5` : "—"}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-xs text-emerald-200">
                    Every requirement is covered. Focus on documentation and interviews next.
                  </p>
                )}
              </section>
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <section className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-blue-300" />
                <h2 className="font-display text-base font-bold text-white">Recommended courses</h2>
              </div>
              <ul className="mt-3 space-y-2">
                {analysis.courses.map((course) => (
                  <li key={course.id}>
                    <Link
                      to="/app/learning"
                      className="flex items-start justify-between gap-3 rounded-xl border border-white/[0.07] bg-[#0b1322]/60 p-3 transition hover:border-electric/40"
                    >
                      <span>
                        <span className="block text-sm font-semibold text-white">{course.title}</span>
                        <span className="block text-[0.7rem] text-slate-500">
                          {course.provider} · {course.duration} · {course.cost}
                        </span>
                      </span>
                      <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 text-slate-600" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
              <div className="flex items-center gap-2">
                <BadgeCheck className="h-4 w-4 text-gold" />
                <h2 className="font-display text-base font-bold text-white">Suggested certifications</h2>
              </div>
              <ul className="mt-3 space-y-2">
                {analysis.certifications.map((certification) => (
                  <li
                    key={certification}
                    className="rounded-xl border border-white/[0.07] bg-[#0b1322]/60 px-3 py-2.5 text-sm text-slate-200"
                  >
                    {certification}
                  </li>
                ))}
              </ul>
              <Button asChild variant="outline" className="mt-4 w-full rounded-xl border-white/12 bg-transparent text-slate-200 hover:bg-white/[0.06] hover:text-white">
                <Link to="/app/learning">
                  Explore all learning <ArrowRight className="ml-1.5 h-4 w-4" />
                </Link>
              </Button>
            </section>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-white/[0.09] bg-white/[0.02] px-4 py-3 text-[0.7rem] leading-relaxed text-slate-500">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
            <p>
              This analysis is guidance, not an official qualification equivalency. Requirements are
              illustrative of typical UN and NGO role profiles. Formal recognition always rests with the
              relevant ministry, licensing body or university.
            </p>
          </div>
        </>
      ) : null}
    </div>
  );
}

function Level({ value }) {
  return (
    <span className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((step) => (
        <span
          key={step}
          className={`h-1.5 w-3 rounded-full ${step <= value ? "bg-verified" : "bg-white/10"}`}
        />
      ))}
    </span>
  );
}