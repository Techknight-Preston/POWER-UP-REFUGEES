import { useState } from "react";
import { FileText, Image as ImageIcon, RefreshCw, Trash2 } from "lucide-react";
import { toast } from "sonner";
import StatusPill from "@/components/app/StatusPill";
import EmptyState from "@/components/app/EmptyState";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/app-logic";
import { useApp } from "@/lib/store";

const NEXT_STATUS = {
  submitted: "in_review",
  in_review: "verified",
  needs_info: "in_review",
  verified: "verified",
};

export default function CredentialList({ credentials }) {
  const { updateCredential, deleteCredential } = useApp();
  const [filter, setFilter] = useState("all");

  const filters = [
    { id: "all", label: "All" },
    { id: "in_review", label: "In review" },
    { id: "verified", label: "Verified" },
    { id: "needs_info", label: "Needs info" },
  ];

  const visible =
    filter === "all" ? credentials : credentials.filter((item) => item.status === filter);

  return (
    <section className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-base font-bold text-white">Document tracking</h2>
          <p className="text-xs text-slate-500">{credentials.length} documents in your file</p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={`rounded-full px-3 py-1.5 text-[0.7rem] font-semibold transition ${
                filter === item.id
                  ? "bg-electric/15 text-blue-200 ring-1 ring-inset ring-electric/40"
                  : "text-slate-400 hover:bg-white/[0.05] hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {visible.length ? (
        <ul className="mt-4 space-y-3">
          {visible.map((credential) => {
            const isImage = credential.fileType === "jpg" || credential.fileType === "png";
            const Icon = isImage ? ImageIcon : FileText;
            return (
              <li
                key={credential.id}
                className="rounded-xl border border-white/[0.07] bg-[#0b1322]/60 p-4 transition hover:border-white/15"
              >
                <div className="flex flex-wrap items-start gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white/[0.06] text-slate-300">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-semibold text-white">{credential.qualification}</p>
                      <StatusPill status={credential.status} />
                    </div>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {credential.institution} · {credential.country} · {credential.year}
                    </p>
                    <p className="mt-1 truncate text-[0.7rem] text-slate-500">
                      {credential.fileName} · {credential.fileSize}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        const next = NEXT_STATUS[credential.status] ?? "in_review";
                        if (next === credential.status) {
                          toast.info("This document is already verified.");
                          return;
                        }
                        updateCredential(credential.id, {
                          status: next,
                          reviewedAt: new Date().toISOString(),
                        });
                        toast.success(
                          next === "verified" ? "Marked as verified (simulated)." : "Moved into review (simulated)."
                        );
                      }}
                      className="rounded-lg px-2.5 text-[0.7rem] text-slate-300 hover:bg-white/[0.06] hover:text-white"
                    >
                      <RefreshCw className="mr-1.5 h-3.5 w-3.5" /> Simulate step
                    </Button>

                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 rounded-lg text-slate-500 hover:bg-destructive/15 hover:text-red-300"
                          aria-label={`Remove ${credential.qualification}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent className="border-white/10 bg-[#0f1828]">
                        <AlertDialogHeader>
                          <AlertDialogTitle className="text-white">Remove this document?</AlertDialogTitle>
                          <AlertDialogDescription className="text-slate-400">
                            {credential.qualification} will be removed from your file. This cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel className="border-white/15 bg-transparent text-slate-300 hover:bg-white/5 hover:text-white">
                            Keep it
                          </AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => {
                              deleteCredential(credential.id);
                              toast.success("Document removed.");
                            }}
                            className="bg-destructive text-white hover:bg-destructive/90"
                          >
                            Remove
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>

                <ol className="mt-3 grid grid-cols-3 gap-2 border-t border-white/[0.06] pt-3">
                  {[
                    { label: "Submitted", done: true, date: credential.submittedAt },
                    {
                      label: "Under review",
                      done: ["in_review", "verified", "needs_info"].includes(credential.status),
                      date: credential.status === "in_review" ? credential.reviewedAt : null,
                    },
                    {
                      label: credential.status === "needs_info" ? "Information needed" : "Decision",
                      done: ["verified", "needs_info"].includes(credential.status),
                      date: credential.reviewedAt,
                    },
                  ].map((step) => (
                    <li key={step.label} className="text-[0.65rem]">
                      <span
                        className={`block h-1 rounded-full ${
                          step.done ? (credential.status === "needs_info" && step.label !== "Submitted" ? "bg-gold" : "bg-electric") : "bg-white/10"
                        }`}
                      />
                      <span className={`mt-1.5 block font-medium ${step.done ? "text-slate-300" : "text-slate-600"}`}>
                        {step.label}
                      </span>
                      <span className="block text-slate-600">
                        {step.date ? formatDate(step.date) : step.done ? "in progress" : "pending"}
                      </span>
                    </li>
                  ))}
                </ol>

                {credential.feedback ? (
                  <p className="mt-3 rounded-lg border border-gold/25 bg-gold/[0.07] px-3 py-2 text-[0.72rem] leading-relaxed text-amber-100">
                    <span className="font-semibold">Assessor note: </span>
                    {credential.feedback}
                  </p>
                ) : null}
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="mt-4">
          <EmptyState
            icon={FileText}
            title="Nothing in this filter"
            description="Try another status, or submit a new document on the left."
          />
        </div>
      )}
    </section>
  );
}