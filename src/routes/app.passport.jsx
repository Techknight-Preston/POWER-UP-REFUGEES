import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, Copy, Download, Link2, Pencil, Sparkles } from "lucide-react";
import { toast } from "sonner";
import PageHeader from "@/components/app/PageHeader";
import PassportCard from "@/components/passport/PassportCard";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { demonstratedSkills, initials, profileCompletion } from "@/lib/app-logic";
import { useMyData } from "@/lib/store";

export const Route = createFileRoute("/app/passport")({
  component: PassportPage,
});

function PassportPage() {
  const { user, profile, credentials, results } = useMyData();
  const [origin, setOrigin] = useState("");
  const completion = profileCompletion(user);
  const skills = demonstratedSkills(results);
  const passportId = `PUK-${initials(profile.fullName) || "NEW"}-2026`;
  const shareLink = `${origin}/app/passport?ref=${passportId}`;

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const missing = [
    { label: "Education history", done: (profile.education ?? []).length > 0, to: "/app/profile" },
    { label: "Work experience", done: (profile.experience ?? []).length > 0, to: "/app/profile" },
    { label: "At least three skills", done: (profile.skills ?? []).length >= 3, to: "/app/profile" },
    { label: "One completed assessment", done: results.length > 0, to: "/app/assessments" },
    { label: "One submitted credential", done: credentials.length > 0, to: "/app/credentials" },
  ];

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(shareLink);
      toast.success("Share link copied.");
    } catch {
      toast.error("Copying is blocked in this browser. Select the link and copy it manually.");
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Digital skills passport"
        title="Your professional identity"
        description="One document that carries your education, your evidence and your scores across a border."
        actions={
          <>
            <Button
              variant="outline"
              className="no-print rounded-xl border-white/12 bg-white/[0.03] text-slate-200 hover:bg-white/[0.07] hover:text-white"
              onClick={() => window.print()}
            >
              <Download className="mr-1.5 h-4 w-4" /> Print / Save PDF
            </Button>
            <Dialog>
              <DialogTrigger asChild>
                <Button className="no-print rounded-xl shadow-glow">
                  <Link2 className="mr-1.5 h-4 w-4" /> Share
                </Button>
              </DialogTrigger>
              <DialogContent className="border-white/10 bg-[#0f1828] sm:max-w-md">
                <DialogHeader>
                  <DialogTitle className="text-white">Shareable profile preview</DialogTitle>
                  <DialogDescription className="text-slate-400">
                    This is how an employer or assessor would see your passport summary.
                  </DialogDescription>
                </DialogHeader>

                <div className="rounded-xl border border-white/10 bg-[linear-gradient(150deg,#16233d,#0b1322)] p-4">
                  <p className="text-[0.6rem] uppercase tracking-[0.2em] text-slate-500">
                    POWER UP REFUGEES · verified summary
                  </p>
                  <p className="mt-2 font-display text-lg font-bold text-white">
                    {profile.fullName ?? "Your name"}
                  </p>
                  <p className="text-xs text-amber-200">{profile.title ?? "Professional title"}</p>
                  <p className="mt-2 text-[0.7rem] text-slate-400">
                    {results.length} assessments · {skills.length} demonstrated skills ·{" "}
                    {credentials.filter((item) => item.status === "verified").length} verified credentials
                  </p>
                  <p className="mt-2 font-mono text-[0.65rem] text-slate-500">{passportId}</p>
                </div>

                <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/25 px-3 py-2">
                  <Link2 className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                  <span className="truncate text-[0.7rem] text-slate-400">{shareLink}</span>
                </div>

                <Button onClick={copyLink} className="w-full rounded-xl">
                  <Copy className="mr-1.5 h-4 w-4" /> Copy share link
                </Button>
                <p className="text-center text-[0.65rem] leading-relaxed text-slate-500">
                  The link is a local demo reference. No public profile is published.
                </p>
              </DialogContent>
            </Dialog>
          </>
        }
      />

      <div className="grid gap-4 lg:grid-cols-[1.45fr_0.55fr]">
        <PassportCard user={user} credentials={credentials} results={results} />

        <div className="no-print space-y-4">
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-bold text-white">Passport strength</h2>
              <span className="text-xs font-semibold text-amber-200">{completion.percent}%</span>
            </div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-[linear-gradient(90deg,#f59e0b,#fbbf24)]"
                style={{ width: `${completion.percent}%` }}
              />
            </div>

            <ul className="mt-4 space-y-2.5">
              {missing.map((item) => (
                <li key={item.label} className="flex items-center justify-between gap-2 text-sm">
                  <span className={item.done ? "text-slate-300" : "text-slate-500"}>
                    {item.label}
                  </span>
                  {item.done ? (
                    <span className="text-[0.68rem] font-semibold text-emerald-300">Ready</span>
                  ) : (
                    <Link to={item.to} className="text-[0.68rem] font-semibold text-blue-300 hover:text-blue-200">
                      Add
                    </Link>
                  )}
                </li>
              ))}
            </ul>

            <Button asChild variant="outline" className="mt-4 w-full rounded-xl border-white/12 bg-transparent text-slate-200 hover:bg-white/[0.06] hover:text-white">
              <Link to="/app/profile">
                <Pencil className="mr-1.5 h-4 w-4" /> Edit passport details
              </Link>
            </Button>
          </div>

          <div className="rounded-2xl border border-gold/25 bg-gold/[0.06] p-5">
            <Sparkles className="h-5 w-5 text-gold" />
            <h3 className="mt-2 font-display text-sm font-bold text-white">Why this matters</h3>
            <p className="mt-1.5 text-[0.72rem] leading-relaxed text-slate-300">
              A UN recruiter or licensing body can read your evidence in one place instead of asking
              for documents you cannot produce.
            </p>
          </div>

          <Button asChild variant="ghost" className="w-full justify-between rounded-xl text-xs text-slate-300 hover:bg-white/[0.06] hover:text-white">
            <Link to="/app/gap">
              Check pathway readiness <ArrowRight className="h-3.5 w-3.5 text-gold" />
            </Link>
          </Button>
        </div>
      </div>

      <p className="no-print rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 text-[0.7rem] leading-relaxed text-slate-500">
        This passport is a prototype artefact. It is not issued by a university, ministry or UN agency,
        and it does not confer a licence to practise.
      </p>
    </div>
  );
}