import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  ClipboardCheck,
  FileCheck2,
  GraduationCap,
  Sparkles,
  Target,
  TrendingUp,
  UserRound,
} from "lucide-react";
import PageHeader from "@/components/app/PageHeader";
import ProgressRing from "@/components/app/ProgressRing";
import StatCard from "@/components/app/StatCard";
import CredentialPipeline from "@/components/dashboard/CredentialPipeline";
import AssessmentProgress from "@/components/dashboard/AssessmentProgress";
import RecommendedActions from "@/components/dashboard/RecommendedActions";
import ActivityFeed from "@/components/dashboard/ActivityFeed";
import { Button } from "@/components/ui/button";
import { averageScore, credentialStats, gapAnalysis, profileCompletion } from "@/lib/app-logic";
import { getPathway } from "@/lib/pathways";
import { useMyData } from "@/lib/store";

export const Route = createFileRoute("/app/dashboard")({
  component: DashboardPage,
});

function DashboardPage() {
  const { user, profile, credentials, results, activities } = useMyData();
  const completion = profileCompletion(user);
  const stats = credentialStats(credentials);
  const average = averageScore(results);
  const pathway = profile.targetPathway ? getPathway(profile.targetPathway) : null;
  const gap = pathway ? gapAnalysis(pathway.id, user, results) : null;
  const firstName = (profile.fullName ?? "there").split(" ")[0];

  const actions = [];
  if (completion.percent < 100) {
    actions.push({
      icon: UserRound,
      title: "Complete your profile",
      description: `${completion.completed} of ${completion.total} sections done. A fuller profile strengthens your passport.`,
      to: "/app/profile",
    });
  }
  if (stats.needsInfo > 0) {
    actions.push({
      icon: FileCheck2,
      title: "Answer a document request",
      description: `${stats.needsInfo} credential${stats.needsInfo === 1 ? "" : "s"} need more information from you.`,
      to: "/app/credentials",
    });
  }
  if (!results.length) {
    actions.push({
      icon: ClipboardCheck,
      title: "Take your first assessment",
      description: "Prove competence in your field with a scored, timed assessment.",
      to: "/app/assessments",
    });
  }
  if (gap && gap.gaps.length) {
    actions.push({
      icon: Target,
      title: `Close ${gap.gaps.length} competency gap${gap.gaps.length === 1 ? "" : "s"}`,
      description: `For ${pathway.name}: ${gap.gaps
        .slice(0, 2)
        .map((item) => item.skill)
        .join(", ")}${gap.gaps.length > 2 ? "…" : ""}.`,
      to: "/app/gap",
    });
  }
  actions.push({
    icon: GraduationCap,
    title: "Browse learning opportunities",
    description: "Bridging programmes and certifications recognised by UN and NGO employers.",
    to: "/app/learning",
  });

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Refugee workspace · demo"
        title={`Welcome back, ${firstName}.`}
        description="Your credentials, assessments and next steps in one place."
        actions={
          <>
            <Button asChild variant="outline" className="rounded-xl border-white/12 bg-white/[0.03] text-slate-200 hover:bg-white/[0.07] hover:text-white">
              <Link to="/app/passport">
                <BadgeCheck className="mr-1.5 h-4 w-4 text-gold" /> View passport
              </Link>
            </Button>
            <Button asChild className="rounded-xl shadow-glow">
              <Link to="/app/assessments">
                Take an assessment <ArrowRight className="ml-1.5 h-4 w-4" />
              </Link>
            </Button>
          </>
        }
      />

      <section className="relative overflow-hidden rounded-3xl border border-white/[0.09] bg-[linear-gradient(125deg,#152440_0%,#0d1728_55%,#101a2c_100%)] p-6 sm:p-7">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.35),transparent_65%)]"
        />
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-amber-200">
              <Sparkles className="h-3 w-3" /> Profile {completion.percent}% complete
            </p>
            <h2 className="mt-3 font-display text-xl font-bold leading-snug text-white sm:text-2xl">
              {profile.title ?? "Add your professional title"}
              {pathway ? (
                <span className="text-slate-400"> · aiming for {pathway.name}</span>
              ) : null}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              {results.length
                ? `You have ${results.length} scored assessment${results.length === 1 ? "" : "s"} and ${stats.verified} verified credential${stats.verified === 1 ? "" : "s"}.`
                : "Take your first assessment to turn experience into evidence."}{" "}
              {gap
                ? `Your pathway readiness is ${gap.progress}%.`
                : "Choose a target pathway to see your gaps."}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button asChild size="sm" variant="outline" className="rounded-full border-white/15 bg-transparent text-xs text-white hover:bg-white/[0.08] hover:text-white">
                <Link to="/app/credentials">Submit a credential</Link>
              </Button>
              <Button asChild size="sm" variant="ghost" className="rounded-full text-xs text-slate-300 hover:bg-white/[0.06] hover:text-white">
                <Link to="/app/gap">
                  View gap analysis <ArrowRight className="ml-1 h-3.5 w-3.5" />
                </Link>
              </Button>
            </div>
          </div>
          <div className="flex items-center gap-4 sm:flex-col sm:items-end">
            <ProgressRing value={completion.percent} size={112} sublabel="Profile" tone="gold" />
          </div>
        </div>
      </section>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={FileCheck2} label="Credentials" value={stats.total} note={`${stats.verified} verified · ${stats.inReview} in review`} />
        <StatCard icon={ClipboardCheck} label="Assessments" value={results.length} note="Scored in 7 tracks" />
        <StatCard icon={TrendingUp} label="Average score" value={`${average}%`} note={average >= 70 ? "Above pathway threshold" : "Keep building evidence"} tone="gold" />
        <StatCard icon={Target} label="Pathway readiness" value={gap ? `${gap.progress}%` : "—"} note={pathway ? pathway.name : "Select a pathway"} tone="verified" />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="min-w-0 space-y-4 lg:col-span-2">
          <CredentialPipeline credentials={credentials} />
          <AssessmentProgress results={results} />
          <ActivityFeed activities={activities} />
        </div>
        <div className="min-w-0 space-y-4">
          <section className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-bold text-white">Profile strength</h2>
              <span className="text-xs font-semibold text-amber-200">{completion.percent}%</span>
            </div>
            <ul className="mt-4 space-y-2.5">
              {completion.items.map((item) => (
                <li key={item.label} className="flex items-center gap-2 text-sm">
                  <span
                    className={`grid h-4 w-4 shrink-0 place-items-center rounded-full text-[0.6rem] ${
                      item.done ? "bg-verified/20 text-emerald-300" : "bg-white/[0.06] text-slate-500"
                    }`}
                  >
                    {item.done ? "✓" : ""}
                  </span>
                  <span className={item.done ? "text-slate-300" : "text-slate-500"}>{item.label}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/app/profile"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-300 hover:text-blue-200"
            >
              Edit profile <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </section>

          <RecommendedActions actions={actions.slice(0, 4)} />
        </div>
      </div>

      <p className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 text-[0.7rem] leading-relaxed text-slate-500">
        Demo notice: credentials, review decisions and assessment scores in this prototype are
        simulated. Nothing is submitted to a university, ministry or UN agency.
      </p>
    </div>
  );
}