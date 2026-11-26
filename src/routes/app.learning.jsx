import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Clock, GraduationCap, Sparkles, Wallet } from "lucide-react";
import PageHeader from "@/components/app/PageHeader";
import EmptyState from "@/components/app/EmptyState";
import { COURSES, COURSE_CATEGORIES } from "@/lib/pathways";
import { gapAnalysis } from "@/lib/app-logic";
import { useMyData } from "@/lib/store";

export const Route = createFileRoute("/app/learning")({
  component: LearningPage,
});

function LearningPage() {
  const { user, results } = useMyData();
  const [category, setCategory] = useState("All");
  const pathwayId = user?.profile?.targetPathway;
  const analysis = pathwayId ? gapAnalysis(pathwayId, user, results) : null;
  const recommended = new Set((analysis?.courses ?? []).map((course) => course.id));

  const visible = category === "All" ? COURSES : COURSES.filter((course) => course.category === category);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Learning opportunities"
        title="Close the gap, on purpose"
        description="Bridging programmes, certifications and language courses chosen for displaced professionals entering the UN and NGO job market."
        actions={
          analysis ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-gold/10 px-3 py-1.5 text-[0.7rem] font-medium text-amber-200">
              <Sparkles className="h-3.5 w-3.5" /> {recommended.size} matched to your gaps
            </span>
          ) : null
        }
      />

      <div className="flex flex-wrap gap-1.5">
        {COURSE_CATEGORIES.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setCategory(item)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              category === item
                ? "bg-electric/15 text-blue-200 ring-1 ring-inset ring-electric/40"
                : "border border-white/[0.08] text-slate-400 hover:bg-white/[0.05] hover:text-white"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {visible.length ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((course) => (
            <article
              key={course.id}
              className={`group flex flex-col rounded-2xl border p-5 transition hover:-translate-y-0.5 ${
                recommended.has(course.id)
                  ? "border-gold/35 bg-[linear-gradient(160deg,rgba(245,158,11,0.08),rgba(11,19,34,0.75))]"
                  : "border-white/[0.08] bg-[linear-gradient(160deg,rgba(30,41,59,0.45),rgba(11,19,34,0.7))] hover:border-electric/35"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[0.65rem] font-medium text-slate-300">
                  {course.category}
                </span>
                {recommended.has(course.id) ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-gold/15 px-2 py-1 text-[0.62rem] font-semibold text-amber-200">
                    <Sparkles className="h-3 w-3" /> For your gap
                  </span>
                ) : null}
              </div>

              <h2 className="mt-3 font-display text-base font-bold leading-snug text-white">
                {course.title}
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">{course.provider}</p>
              <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-400">{course.description}</p>

              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[0.68rem] text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" /> {course.duration}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Wallet className="h-3 w-3" /> {course.cost}
                </span>
                <span className="inline-flex items-center gap-1">
                  <GraduationCap className="h-3 w-3" /> {course.format}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-1">
                {course.skills.slice(0, 3).map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-white/[0.05] px-2 py-0.5 text-[0.62rem] text-slate-400"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <a
                href={course.link}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs font-semibold text-white transition hover:border-electric/40 hover:bg-white/[0.07]"
              >
                View programme <ArrowUpRight className="h-3.5 w-3.5 text-gold" />
              </a>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={GraduationCap}
          title="No programmes in this category"
          description="Try another category to see the full catalogue."
        />
      )}

      <p className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 text-[0.7rem] leading-relaxed text-slate-500">
        Providers and links are real organisations, but availability, cost and eligibility are
        illustrative. Always confirm entry requirements with the provider.
      </p>
    </div>
  );
}