import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Building2, Rocket, ScanLine, UploadCloud, UserRound } from "lucide-react";
import PassportPreviewCard from "@/components/landing/PassportPreviewCard";
import { Button } from "@/components/ui/button";

const steps = [
  {
    id: "submit",
    label: "Submit",
    icon: UploadCloud,
    title: "Submit what you still have",
    copy: "Upload certificates, transcripts or reference letters as PDF, JPG or PNG. No document? Describe your qualification and add work history instead.",
    meta: "3 document types · works without originals",
  },
  {
    id: "validate",
    label: "Validate",
    icon: ScanLine,
    title: "Validate the competency, not the paper",
    copy: "Take a timed skills assessment in your field. Practical challenges and scored results give reviewers evidence that goes beyond a lost certificate.",
    meta: "7 industries · instant scoring",
  },
  {
    id: "empower",
    label: "Empower",
    icon: Rocket,
    title: "Empower the next step",
    copy: "Receive a Digital Skills Passport, a gap analysis against a UN role profile and a shortlist of bridging courses and certifications to close the distance.",
    meta: "Passport · gap map · pathways",
  },
];

const roles = [
  {
    id: "refugee",
    label: "Refugee",
    icon: UserRound,
    to: "/app/dashboard",
    blurb: "Build your passport, sit an assessment and map your route into licensed work.",
  },
  {
    id: "assessor",
    label: "Assessor",
    icon: Building2,
    to: "/app/assessor",
    blurb: "Review submitted documents, read assessment evidence and issue feedback.",
  },
];

export default function PipelineBento() {
  const [active, setActive] = useState("submit");
  const [role, setRole] = useState("refugee");
  const step = steps.find((item) => item.id === active) ?? steps[0];
  const selectedRole = roles.find((item) => item.id === role) ?? roles[0];

  return (
    <section id="how-it-works" className="relative border-t border-white/[0.06] bg-[#080D18]/60">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="micro-label">How it works</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Three steps from lost paper to proven skill.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-slate-400">
            A guided pipeline built for people who cannot wait years for a document to travel back
            across a border.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 lg:col-span-5 lg:p-6">
            <div className="flex items-center gap-1.5">
              {steps.map((item, index) => {
                const Icon = item.icon;
                const isActive = item.id === active;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActive(item.id)}
                    className={`group flex flex-1 items-center justify-center gap-1.5 rounded-xl border px-2 py-2.5 text-[0.72rem] font-semibold transition-all ${
                      isActive
                        ? "border-electric/60 bg-electric/15 text-white shadow-glow"
                        : "border-white/[0.08] bg-white/[0.02] text-slate-400 hover:border-white/20 hover:text-slate-200"
                    }`}
                  >
                    <Icon className={`h-4 w-4 ${isActive ? "text-blue-300" : "text-slate-500"}`} />
                    <span className="hidden sm:inline">{index + 1}. </span>
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 rounded-xl border border-white/[0.07] bg-[#0b1322]/70 p-5">
              <h3 className="font-display text-lg font-bold text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.copy}</p>
              <p className="mt-4 text-[0.7rem] uppercase tracking-[0.14em] text-slate-500">
                {step.meta}
              </p>
            </div>

            <div className="mt-5 flex items-center gap-2">
              {steps.map((item) => (
                <span
                  key={item.id}
                  className={`h-1 flex-1 rounded-full transition-all ${
                    item.id === active ? "bg-electric" : "bg-white/10"
                  }`}
                />
              ))}
            </div>
            <Button
              asChild
              variant="ghost"
              className="mt-4 w-full justify-between rounded-xl border border-white/10 px-4 text-sm text-slate-200 hover:bg-white/[0.06] hover:text-white"
            >
              <Link to="/login">
                Walk through it yourself <ArrowRight className="h-4 w-4 text-gold" />
              </Link>
            </Button>
          </div>

          <div id="passport-preview" className="lg:col-span-4">
            <PassportPreviewCard />
          </div>

          <div className="flex flex-col rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 lg:col-span-3">
            <p className="micro-label">Quick switch</p>
            <h3 className="mt-2 font-display text-lg font-bold text-white">Choose your side</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
              The same platform, two different jobs to do.
            </p>

            <div className="mt-4 space-y-2">
              {roles.map((item) => {
                const Icon = item.icon;
                const isActive = item.id === role;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setRole(item.id)}
                    className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition-all ${
                      isActive
                        ? "border-electric/60 bg-electric/10"
                        : "border-white/[0.08] bg-white/[0.01] hover:border-white/20"
                    }`}
                  >
                    <span
                      className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg ${
                        isActive ? "bg-electric/25 text-blue-200" : "bg-white/[0.06] text-slate-400"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-white">{item.label}</span>
                      <span className="mt-0.5 block text-[0.72rem] leading-snug text-slate-400">
                        {item.blurb}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <Button asChild className="mt-auto pt-0" variant="outline">
              <Link
                to={selectedRole.to}
                className="mt-4 inline-flex w-full items-center justify-between rounded-xl border-white/15 bg-transparent px-4 py-2.5 text-sm text-white hover:bg-white/[0.06]"
              >
                Open {selectedRole.label.toLowerCase()} view <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
            <p className="mt-3 text-[0.65rem] leading-relaxed text-slate-500">
              Both views run on sample data in this prototype.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}