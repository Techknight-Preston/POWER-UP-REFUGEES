import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  CheckCircle2,
  ClipboardCheck,
  FileText,
  MessageSquare,
  ShieldCheck,
  Users,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";
import PageHeader from "@/components/app/PageHeader";
import StatCard from "@/components/app/StatCard";
import StatusPill from "@/components/app/StatusPill";
import EmptyState from "@/components/app/EmptyState";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { averageScore, formatDate, initials, scoreLabel } from "@/lib/app-logic";
import { getPathway } from "@/lib/pathways";
import { useApp } from "@/lib/store";

export const Route = createFileRoute("/app/assessor")({
  component: AssessorPage,
});

function AssessorPage() {
  const { users, credentials, results, reviewCredential } = useApp();
  const [filter, setFilter] = useState("all");
  const [activeId, setActiveId] = useState(null);
  const [selectedCredentialId, setSelectedCredentialId] = useState(null);
  const [feedback, setFeedback] = useState("");

  const candidates = useMemo(() => {
    return users
      .filter((user) => user.role === "refugee")
      .map((user) => {
        const docs = credentials.filter((item) => item.userId === user.id);
        const scores = results.filter((item) => item.userId === user.id);
        return {
          user,
          docs,
          scores,
          pending: docs.filter((item) => item.status === "submitted" || item.status === "in_review").length,
          verified: docs.filter((item) => item.status === "verified").length,
          average: averageScore(scores),
        };
      });
  }, [users, credentials, results]);

  const visible = candidates.filter((candidate) => {
    if (filter === "pending") return candidate.pending > 0;
    if (filter === "verified") return candidate.verified > 0;
    return true;
  });

  const totals = candidates.reduce(
    (accumulator, candidate) => ({
      candidates: accumulator.candidates + 1,
      pending: accumulator.pending + candidate.pending,
      verified: accumulator.verified + candidate.verified,
    }),
    { candidates: 0, pending: 0, verified: 0 }
  );

  const active = candidates.find((candidate) => candidate.user.id === activeId) ?? null;
  const selectedCredential =
    active?.docs.find((item) => item.id === selectedCredentialId) ?? active?.docs[0] ?? null;

  function openCandidate(id) {
    const candidate = candidates.find((item) => item.user.id === id);
    setActiveId(id);
    setSelectedCredentialId(candidate?.docs[0]?.id ?? null);
    setFeedback(candidate?.docs[0]?.feedback ?? "");
  }

  function decide(status) {
    if (!selectedCredential) return;
    const note =
      feedback.trim() ||
      (status === "verified"
        ? "Document checked and accepted."
        : "Please upload a clearer or complete copy of this document.");
    reviewCredential(selectedCredential.id, status, note);
    toast.success(
      status === "verified" ? "Credential marked verified." : "Information requested from candidate."
    );
    setFeedback(note);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Assessor console · demo"
        title="Candidate review"
        description="Read submitted documents, weigh assessment evidence and issue a decision with written feedback."
      />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Users} label="Candidates" value={totals.candidates} note="In the pilot cohort" />
        <StatCard icon={FileText} label="Awaiting decision" value={totals.pending} note="Documents in queue" tone="gold" />
        <StatCard icon={CheckCircle2} label="Verified documents" value={totals.verified} note="Across all files" tone="verified" />
        <StatCard
          icon={ClipboardCheck}
          label="Assessments scored"
          value={results.length}
          note="Evidence attached to files"
        />
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        {[
          { id: "all", label: "All candidates" },
          { id: "pending", label: "Awaiting review" },
          { id: "verified", label: "Has verified documents" },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setFilter(item.id)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              filter === item.id
                ? "bg-electric/15 text-blue-200 ring-1 ring-inset ring-electric/40"
                : "border border-white/[0.08] text-slate-400 hover:bg-white/[0.05] hover:text-white"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {visible.length ? (
        <div className="space-y-2.5">
          {visible.map((candidate) => {
            const profile = candidate.user.profile ?? {};
            const pathway = getPathway(profile.targetPathway);
            return (
              <article
                key={candidate.user.id}
                className="flex flex-col gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 transition hover:border-electric/30 sm:flex-row sm:items-center"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-electric/15 text-sm font-bold text-blue-200 ring-1 ring-inset ring-electric/30">
                  {initials(profile.fullName)}
                </span>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-white">{profile.fullName}</p>
                  <p className="text-xs text-slate-400">
                    {profile.title} · {profile.location}
                  </p>
                  <p className="mt-0.5 text-[0.68rem] text-slate-500">
                    {pathway ? pathway.name : "No target pathway"} · {candidate.docs.length} document
                    {candidate.docs.length === 1 ? "" : "s"}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {candidate.average ? (
                    <span className="rounded-full bg-white/[0.05] px-2.5 py-1 text-[0.68rem] text-slate-300">
                      Assessment {candidate.average}%
                    </span>
                  ) : (
                    <span className="rounded-full bg-white/[0.03] px-2.5 py-1 text-[0.68rem] text-slate-500">
                      No assessment
                    </span>
                  )}
                  {candidate.pending > 0 ? (
                    <StatusPill status="in_review" label={`${candidate.pending} to review`} />
                  ) : (
                    <StatusPill status="verified" label="Up to date" />
                  )}
                  <Button size="sm" className="rounded-lg" onClick={() => openCandidate(candidate.user.id)}>
                    Review file
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <EmptyState
          icon={ShieldCheck}
          title="Nothing in this queue"
          description="Switch the filter to see other candidate files."
        />
      )}

      <Dialog
        open={Boolean(active)}
        onOpenChange={(open) => {
          if (!open) setActiveId(null);
        }}
      >
        <DialogContent className="max-h-[90vh] overflow-y-auto border-white/10 bg-[#0f1828] sm:max-w-2xl">
          {active ? (
            <>
              <DialogHeader>
                <DialogTitle className="text-white">
                  {active.user.profile.fullName}
                </DialogTitle>
                <DialogDescription className="text-slate-400">
                  {active.user.profile.title} · {active.user.profile.location} ·{" "}
                  {active.user.email}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4">
                <div className="rounded-xl border border-white/[0.08] bg-[#0b1322]/60 p-4">
                  <p className="micro-label">Profile summary</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {active.user.profile.summary || "No summary provided."}
                  </p>
                  <p className="mt-2 text-[0.7rem] text-slate-500">
                    Target pathway:{" "}
                    {getPathway(active.user.profile.targetPathway)?.name ?? "Not selected"} ·{" "}
                    {active.user.profile.yearsExperience || "—"} years experience
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                    Submitted documents
                  </p>
                  {active.docs.length ? (
                    <ul className="mt-2 space-y-2">
                      {active.docs.map((doc) => (
                        <li key={doc.id}>
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedCredentialId(doc.id);
                              setFeedback(doc.feedback ?? "");
                            }}
                            className={`w-full rounded-xl border p-3 text-left transition ${
                              selectedCredential?.id === doc.id
                                ? "border-electric/60 bg-electric/10"
                                : "border-white/[0.08] bg-[#0b1322]/50 hover:border-white/20"
                            }`}
                          >
                            <div className="flex flex-wrap items-center gap-2">
                              <FileText className="h-3.5 w-3.5 text-slate-400" />
                              <span className="text-sm font-medium text-white">{doc.qualification}</span>
                              <StatusPill status={doc.status} />
                            </div>
                            <p className="mt-1 text-[0.7rem] text-slate-500">
                              {doc.fileName} · {doc.fileSize} · submitted {formatDate(doc.submittedAt)}
                            </p>
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-2 rounded-xl border border-dashed border-white/12 px-4 py-5 text-center text-xs text-slate-500">
                      No documents submitted yet.
                    </p>
                  )}
                </div>

                {selectedCredential ? (
                  <div className="rounded-xl border border-white/[0.08] bg-[#0b1322]/60 p-4">
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                      <MessageSquare className="h-3.5 w-3.5 text-gold" /> Decision and feedback
                    </p>
                    <p className="mt-1 text-[0.7rem] text-slate-500">
                      Reviewing: {selectedCredential.qualification} · {selectedCredential.institution}
                    </p>
                    <textarea
                      value={feedback}
                      onChange={(event) => setFeedback(event.target.value)}
                      rows={3}
                      placeholder="Write the note the candidate will see."
                      className="mt-2 w-full rounded-lg border border-white/12 bg-[#0b1322] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-electric"
                    />
                    <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                      <Button
                        type="button"
                        onClick={() => decide("verified")}
                        className="flex-1 rounded-lg bg-verified text-white hover:bg-verified/90"
                      >
                        <CheckCircle2 className="mr-1.5 h-4 w-4" /> Verify credential
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => decide("needs_info")}
                        className="flex-1 rounded-lg border-gold/40 bg-gold/10 text-amber-200 hover:bg-gold/20 hover:text-amber-100"
                      >
                        <XCircle className="mr-1.5 h-4 w-4" /> Request more info
                      </Button>
                    </div>
                  </div>
                ) : null}

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                    Assessment evidence
                  </p>
                  {active.scores.length ? (
                    <ul className="mt-2 space-y-2">
                      {active.scores.map((score) => (
                        <li
                          key={score.id}
                          className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-[#0b1322]/60 px-3 py-2.5"
                        >
                          <span className="text-sm text-slate-200">{score.trackName}</span>
                          <span className="text-xs text-slate-400">
                            {score.score}% · {scoreLabel(score.score)} ·{" "}
                            {formatDate(score.completedAt)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-2 text-xs text-slate-500">No assessment completed yet.</p>
                  )}
                </div>

                <p className="text-[0.65rem] leading-relaxed text-slate-500">
                  Simulated review. Decisions are stored in this browser only and are not sent to any
                  institution.
                </p>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}