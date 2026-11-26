import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Clock, FileCheck2, FileWarning } from "lucide-react";
import PageHeader from "@/components/app/PageHeader";
import StatCard from "@/components/app/StatCard";
import CredentialUploader from "@/components/credentials/CredentialUploader";
import CredentialList from "@/components/credentials/CredentialList";
import { credentialStats } from "@/lib/app-logic";
import { useMyData } from "@/lib/store";

export const Route = createFileRoute("/app/credentials")({
  component: CredentialsPage,
});

function CredentialsPage() {
  const { credentials } = useMyData();
  const stats = credentialStats(credentials);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Credential recognition"
        title="Your documents"
        description="Submit what you still hold. Every document gets a tracked status, a reviewer note and a decision trail."
      />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={FileCheck2} label="Submitted" value={stats.total} note="In your file" />
        <StatCard icon={CheckCircle2} label="Verified" value={stats.verified} note="Recognised by the unit" tone="verified" />
        <StatCard icon={Clock} label="In review" value={stats.inReview} note="With an assessor" />
        <StatCard icon={FileWarning} label="Needs info" value={stats.needsInfo} note="Action from you" tone="gold" />
      </div>

      <div className="grid gap-4 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-4">
          <CredentialUploader />
          <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4">
            <p className="text-xs font-semibold text-white">What happens next</p>
            <ol className="mt-2 space-y-2 text-[0.72rem] leading-relaxed text-slate-400">
              <li>1. Your document is logged and queued for review.</li>
              <li>2. An assessor checks the institution and the award.</li>
              <li>3. You get a verified badge, or a specific request for more evidence.</li>
            </ol>
            <p className="mt-3 text-[0.65rem] leading-relaxed text-slate-500">
              Simulated in this prototype: statuses change locally and no external registry is
              contacted.
            </p>
          </div>
        </div>
        <CredentialList credentials={credentials} />
      </div>
    </div>
  );
}