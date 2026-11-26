import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Loader2, ShieldCheck, Sparkles, UserRound } from "lucide-react";
import { toast } from "sonner";
import Wordmark from "@/components/brand/Wordmark";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PATHWAYS } from "@/lib/pathways";
import { useApp } from "@/lib/store";

export const Route = createFileRoute("/login")({
  ssr: false,
  validateSearch: (search) => ({ demo: search.demo, returnTo: search.returnTo }),
  component: SignInPage,
});

const EMPTY_FORM = {
  fullName: "",
  email: "",
  password: "",
  title: "",
  targetPathway: "",
  qualification: "",
  institution: "",
  graduationYear: "",
  yearsExperience: "",
  originCountry: "",
  location: "",
  languages: "",
  skills: "",
};

function SignInPage() {
  const { returnTo } = Route.useSearch();
  const navigate = useNavigate();
  const { login, register, demoLogin, sessionUser, isReady } = useApp();
  const [mode, setMode] = useState("signin");
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState(EMPTY_FORM);

  const target = returnTo || "/app/dashboard";

  useEffect(() => {
    if (isReady && sessionUser) navigate({ to: target });
  }, [isReady, sessionUser, navigate, target]);

  const set = (key) => (event) => {
    setForm((prev) => ({ ...prev, [key]: event.target.value }));
    setErrors((prev) => ({ ...prev, [key]: undefined, form: undefined }));
  };

  function validate() {
    const next = {};
    if (mode === "register" && form.fullName.trim().length < 3) next.fullName = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = "Enter a valid email address.";
    if (form.password.length < 6) next.password = "Use at least 6 characters.";
    if (mode === "register") {
      if (!form.title.trim()) next.title = "Tell us your professional title.";
      if (!form.targetPathway) next.targetPathway = "Choose the pathway you are aiming for.";
      if (!form.qualification.trim()) next.qualification = "Add your highest qualification.";
      if (!form.institution.trim()) next.institution = "Add the awarding institution.";
      if (!/^\d{4}$/.test(form.graduationYear)) next.graduationYear = "Use a four-digit year.";
      if (!form.location.trim()) next.location = "Where are you currently based?";
    }
    return next;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }
    setBusy(true);
    const result = mode === "signin" ? login(form.email, form.password) : register(form);
    setBusy(false);
    if (!result.ok) {
      setErrors({ form: result.error });
      return;
    }
    toast.success(
      mode === "signin"
        ? `Welcome back, ${result.user.profile.fullName.split(" ")[0]}.`
        : "Account created. Your workspace is ready."
    );
    navigate({ to: target });
  }

  function handleDemo(role) {
    const result = demoLogin(role);
    if (!result.ok) {
      toast.error("Demo account not available yet. Try again in a moment.");
      return;
    }
    toast.success(
      role === "assessor" ? "Signed in as demo assessor." : "Signed in as demo refugee."
    );
    navigate({ to: role === "assessor" ? "/app/assessor" : target });
  }

  return (
    <div className="grid min-h-screen bg-background lg:grid-cols-[1.05fr_1fr]">
      <aside className="relative hidden overflow-hidden border-r border-white/[0.07] bg-[linear-gradient(160deg,#101c33_0%,#0a1120_60%,#080d18_100%)] p-10 lg:flex lg:flex-col">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 top-10 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.35),transparent_65%)] blur-2xl"
        />
        <div aria-hidden className="absolute inset-0 grid-bloom opacity-[0.1]" />

        <div className="relative">
          <Wordmark />
        </div>

        <div className="relative mt-auto max-w-lg pb-6">
          <p className="micro-label">Your skills have no borders</p>
          <h1 className="mt-3 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-white">
            The proof of your experience should not depend on a document you no longer have.
          </h1>
          <p className="mt-5 text-sm leading-relaxed text-slate-400">
            Your qualifications may have crossed borders, your documents may have been lost, but your
            skills still have value. Build a passport that shows what you can do.
          </p>

          <ul className="mt-8 space-y-3 text-sm text-slate-300">
            {[
              "Submit any document you still hold, or none at all",
              "Prove competence with scored assessments in seven industries",
              "Map the shortest route into UN and NGO roles",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-verified" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <p className="relative text-[0.68rem] leading-relaxed text-slate-500">
          Hackathon prototype. Accounts, verification and assessment scoring are simulated and stored
          only in this browser.
        </p>
      </aside>

      <main className="flex flex-col px-5 py-8 sm:px-10 lg:py-12">
        <div className="flex items-center justify-between lg:hidden">
          <Wordmark />
          <Link to="/" className="text-xs text-slate-400 hover:text-white">
            Back to site
          </Link>
        </div>

        <div className="mx-auto w-full max-w-md py-8 lg:my-auto lg:py-0">
          <Link
            to="/"
            className="mb-6 hidden items-center gap-1.5 text-xs text-slate-500 transition hover:text-white lg:inline-flex"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to landing page
          </Link>

          <div className="inline-flex rounded-full border border-white/10 bg-white/[0.03] p-1">
            {[
              { id: "signin", label: "Sign in" },
              { id: "register", label: "Create account" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setMode(tab.id);
                  setErrors({});
                }}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  mode === tab.id ? "bg-primary text-white shadow-glow" : "text-slate-400 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <h2 className="mt-6 font-display text-2xl font-extrabold tracking-tight text-white">
            {mode === "signin" ? "Welcome back." : "Start your skills passport."}
          </h2>
          <p className="mt-1.5 text-sm text-slate-400">
            {mode === "signin"
              ? "Sign in to continue your credential review."
              : "Two minutes of information now saves months of unrecognised experience later."}
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            {mode === "register" ? (
              <Field label="Full name" error={errors.fullName}>
                <Input value={form.fullName} onChange={set("fullName")} placeholder="Amara Okonkwo" autoComplete="name" />
              </Field>
            ) : null}

            <Field label="Email address" error={errors.email}>
              <Input
                type="email"
                value={form.email}
                onChange={set("email")}
                placeholder="you@example.com"
                autoComplete="email"
              />
            </Field>

            <Field label="Password" error={errors.password}>
              <Input
                type="password"
                value={form.password}
                onChange={set("password")}
                placeholder="At least 6 characters"
                autoComplete={mode === "signin" ? "current-password" : "new-password"}
              />
            </Field>

            {mode === "register" ? (
              <div className="space-y-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4">
                <p className="micro-label">Professional profile</p>

                <Field label="Professional title" error={errors.title}>
                  <Input value={form.title} onChange={set("title")} placeholder="Registered Nurse" />
                </Field>

                <Field label="Target pathway" error={errors.targetPathway}>
                  <select
                    value={form.targetPathway}
                    onChange={set("targetPathway")}
                    className="flex h-10 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm text-white outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  >
                    <option value="" className="bg-[#0b1322]">Select a pathway</option>
                    {PATHWAYS.map((pathway) => (
                      <option key={pathway.id} value={pathway.id} className="bg-[#0b1322]">
                        {pathway.name}
                      </option>
                    ))}
                  </select>
                </Field>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Highest qualification" error={errors.qualification}>
                    <Input value={form.qualification} onChange={set("qualification")} placeholder="BSc Nursing" />
                  </Field>
                  <Field label="Institution" error={errors.institution}>
                    <Input value={form.institution} onChange={set("institution")} placeholder="University of Aleppo" />
                  </Field>
                  <Field label="Graduation year" error={errors.graduationYear}>
                    <Input
                      value={form.graduationYear}
                      onChange={set("graduationYear")}
                      placeholder="2016"
                      inputMode="numeric"
                      maxLength={4}
                    />
                  </Field>
                  <Field label="Years of experience">
                    <Input
                      value={form.yearsExperience}
                      onChange={set("yearsExperience")}
                      placeholder="6"
                      inputMode="numeric"
                    />
                  </Field>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Country of origin">
                    <Input value={form.originCountry} onChange={set("originCountry")} placeholder="Nigeria" />
                  </Field>
                  <Field label="Current location" error={errors.location}>
                    <Input value={form.location} onChange={set("location")} placeholder="Nairobi, Kenya" />
                  </Field>
                </div>

                <Field label="Languages (optional)">
                  <Input value={form.languages} onChange={set("languages")} placeholder="English (fluent), French (basic)" />
                </Field>

                <Field label="Skills (optional, comma separated)">
                  <Input value={form.skills} onChange={set("skills")} placeholder="Triage, Patient care, Infection control" />
                </Field>
              </div>
            ) : null}

            {errors.form ? (
              <p className="rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs text-red-300">
                {errors.form}
              </p>
            ) : null}

            <Button type="submit" className="h-11 w-full rounded-xl text-sm font-semibold shadow-glow" disabled={busy}>
              {busy ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              {mode === "signin" ? "Sign in" : "Create my account"}
              {!busy ? <ArrowRight className="ml-1.5 h-4 w-4" /> : null}
            </Button>
          </form>

          <div className="mt-7 rounded-2xl border border-gold/25 bg-gold/[0.05] p-4">
            <p className="inline-flex items-center gap-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-amber-200">
              <Sparkles className="h-3.5 w-3.5" /> Demo login
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
              Skip the form. Both demo accounts are fully populated and share the same local data.
            </p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => handleDemo("refugee")}
                className="h-10 rounded-xl border-white/15 bg-white/[0.03] text-xs text-white hover:bg-white/[0.08] hover:text-white"
              >
                <UserRound className="mr-1.5 h-3.5 w-3.5" /> Demo refugee
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => handleDemo("assessor")}
                className="h-10 rounded-xl border-white/15 bg-white/[0.03] text-xs text-white hover:bg-white/[0.08] hover:text-white"
              >
                <ShieldCheck className="mr-1.5 h-3.5 w-3.5 text-gold" /> Demo assessor
              </Button>
            </div>
            <p className="mt-2 text-[0.65rem] text-slate-500">amara@demo.powerup · demo1234</p>
          </div>

          <p className="mt-6 text-center text-[0.68rem] leading-relaxed text-slate-500">
            This is a frontend prototype. No document is sent anywhere and no verification is official.
          </p>
        </div>
      </main>
    </div>
  );
}

function Field({ label, error, children }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs font-medium text-slate-300">{label}</Label>
      {children}
      {error ? <p className="text-[0.7rem] text-red-300">{error}</p> : null}
    </div>
  );
}