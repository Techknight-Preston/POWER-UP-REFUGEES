import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, RotateCcw, Save, Trash2 } from "lucide-react";
import { toast } from "sonner";
import PageHeader from "@/components/app/PageHeader";
import ProgressRing from "@/components/app/ProgressRing";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
import { profileCompletion } from "@/lib/app-logic";
import { PATHWAYS } from "@/lib/pathways";
import { useApp, useMyData } from "@/lib/store";

export const Route = createFileRoute("/app/profile")({
  component: ProfilePage,
});

function ProfilePage() {
  const { user, profile } = useMyData();
  const { updateProfile, resetDemo, logout } = useApp();
  const navigate = useNavigate();
  const completion = profileCompletion(user);
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    fullName: profile.fullName ?? "",
    title: profile.title ?? "",
    phone: profile.phone ?? "",
    location: profile.location ?? "",
    originCountry: profile.originCountry ?? "",
    summary: profile.summary ?? "",
    availability: profile.availability ?? "",
    targetPathway: profile.targetPathway ?? "",
    languages: (profile.languages ?? []).join(", "),
    skills: (profile.skills ?? []).join(", "),
    education: profile.education ?? [],
    experience: profile.experience ?? [],
  });

  const set = (key) => (event) => {
    setForm((prev) => ({ ...prev, [key]: event.target.value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  function updateEntry(kind, id, key, value) {
    setForm((prev) => ({
      ...prev,
      [kind]: prev[kind].map((entry) => (entry.id === id ? { ...entry, [key]: value } : entry)),
    }));
  }

  function addEntry(kind) {
    const blank =
      kind === "education"
        ? { id: `e-${Date.now()}`, qualification: "", institution: "", country: "", year: "" }
        : { id: `x-${Date.now()}`, role: "", org: "", period: "", detail: "" };
    setForm((prev) => ({ ...prev, [kind]: [...prev[kind], blank] }));
  }

  function removeEntry(kind, id) {
    setForm((prev) => ({ ...prev, [kind]: prev[kind].filter((entry) => entry.id !== id) }));
  }

  function handleSave() {
    const next = {};
    if (form.fullName.trim().length < 3) next.fullName = "Enter your full name.";
    if (!form.title.trim()) next.title = "Add your professional title.";
    if (!form.location.trim()) next.location = "Where are you based?";
    if (Object.keys(next).length) {
      setErrors(next);
      toast.error("A few details still need attention.");
      return;
    }

    updateProfile({
      ...form,
      languages: form.languages.split(",").map((item) => item.trim()).filter(Boolean),
      skills: form.skills.split(",").map((item) => item.trim()).filter(Boolean),
      education: form.education.filter((entry) => entry.qualification.trim()),
      experience: form.experience.filter((entry) => entry.role.trim()),
    });
    toast.success("Profile saved. Your passport is updated.");
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Your details"
        title="Profile"
        description="Everything here feeds your Digital Skills Passport and your gap analysis."
        actions={
          <>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="ghost" className="rounded-xl text-slate-400 hover:bg-white/[0.06] hover:text-white">
                  <RotateCcw className="mr-1.5 h-4 w-4" /> Reset demo data
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent className="border-white/10 bg-[#0f1828]">
                <AlertDialogHeader>
                  <AlertDialogTitle className="text-white">Reset all demo data?</AlertDialogTitle>
                  <AlertDialogDescription className="text-slate-400">
                    This clears your edits, uploads and assessment results and restores the seeded
                    demo accounts. You will be signed out.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel className="border-white/15 bg-transparent text-slate-300 hover:bg-white/5 hover:text-white">
                    Cancel
                  </AlertDialogCancel>
                  <AlertDialogAction
                    onClick={() => {
                      resetDemo();
                      logout();
                      toast.success("Demo data restored.");
                      navigate({ to: "/login" });
                    }}
                    className="bg-destructive text-white hover:bg-destructive/90"
                  >
                    Reset everything
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
            <Button onClick={handleSave} className="rounded-xl shadow-glow">
              <Save className="mr-1.5 h-4 w-4" /> Save changes
            </Button>
          </>
        }
      />

      <div className="grid gap-4 lg:grid-cols-[1.4fr_0.6fr]">
        <div className="space-y-4">
          <section className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
            <h2 className="font-display text-base font-bold text-white">Identity</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Field label="Full name" error={errors.fullName}>
                <Input value={form.fullName} onChange={set("fullName")} />
              </Field>
              <Field label="Professional title" error={errors.title}>
                <Input value={form.title} onChange={set("title")} />
              </Field>
              <Field label="Email">
                <Input value={user?.email ?? ""} disabled className="opacity-60" />
              </Field>
              <Field label="Phone">
                <Input value={form.phone} onChange={set("phone")} placeholder="+254 …" />
              </Field>
              <Field label="Current location" error={errors.location}>
                <Input value={form.location} onChange={set("location")} />
              </Field>
              <Field label="Country of origin">
                <Input value={form.originCountry} onChange={set("originCountry")} />
              </Field>
              <Field label="Languages (comma separated)" className="sm:col-span-2">
                <Input value={form.languages} onChange={set("languages")} />
              </Field>
              <Field label="Professional summary" className="sm:col-span-2">
                <textarea
                  value={form.summary}
                  onChange={set("summary")}
                  rows={4}
                  placeholder="Two or three sentences on what you do and the impact you have had."
                  className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm text-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                />
              </Field>
              <Field label="Target pathway">
                <select
                  value={form.targetPathway}
                  onChange={set("targetPathway")}
                  className="flex h-10 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm text-white outline-none focus-visible:ring-1 focus-visible:ring-ring"
                >
                  <option value="" className="bg-[#0b1322]">Not selected</option>
                  {PATHWAYS.map((pathway) => (
                    <option key={pathway.id} value={pathway.id} className="bg-[#0b1322]">
                      {pathway.name}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Availability">
                <Input value={form.availability} onChange={set("availability")} />
              </Field>
              <Field label="Skills (comma separated)" className="sm:col-span-2">
                <Input value={form.skills} onChange={set("skills")} placeholder="Triage, Patient care, Reporting" />
              </Field>
            </div>
          </section>

          <section className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-bold text-white">Education</h2>
              <Button size="sm" variant="ghost" onClick={() => addEntry("education")} className="rounded-lg text-xs text-blue-300 hover:bg-white/[0.06] hover:text-blue-200">
                <Plus className="mr-1 h-3.5 w-3.5" /> Add
              </Button>
            </div>
            <div className="mt-3 space-y-3">
              {form.education.map((entry) => (
                <div key={entry.id} className="rounded-xl border border-white/[0.07] bg-[#0b1322]/50 p-3">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Input
                      value={entry.qualification}
                      onChange={(event) => updateEntry("education", entry.id, "qualification", event.target.value)}
                      placeholder="Qualification"
                    />
                    <Input
                      value={entry.institution}
                      onChange={(event) => updateEntry("education", entry.id, "institution", event.target.value)}
                      placeholder="Institution"
                    />
                    <Input
                      value={entry.country}
                      onChange={(event) => updateEntry("education", entry.id, "country", event.target.value)}
                      placeholder="Country"
                    />
                    <Input
                      value={entry.year}
                      onChange={(event) => updateEntry("education", entry.id, "year", event.target.value)}
                      placeholder="Year"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => removeEntry("education", entry.id)}
                    className="mt-2 inline-flex items-center gap-1 text-[0.68rem] text-slate-500 hover:text-red-300"
                  >
                    <Trash2 className="h-3 w-3" /> Remove
                  </button>
                </div>
              ))}
              {!form.education.length ? (
                <p className="text-xs text-slate-500">No education added yet.</p>
              ) : null}
            </div>
          </section>

          <section className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-bold text-white">Work experience</h2>
              <Button size="sm" variant="ghost" onClick={() => addEntry("experience")} className="rounded-lg text-xs text-blue-300 hover:bg-white/[0.06] hover:text-blue-200">
                <Plus className="mr-1 h-3.5 w-3.5" /> Add
              </Button>
            </div>
            <div className="mt-3 space-y-3">
              {form.experience.map((entry) => (
                <div key={entry.id} className="rounded-xl border border-white/[0.07] bg-[#0b1322]/50 p-3">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Input
                      value={entry.role}
                      onChange={(event) => updateEntry("experience", entry.id, "role", event.target.value)}
                      placeholder="Role"
                    />
                    <Input
                      value={entry.org}
                      onChange={(event) => updateEntry("experience", entry.id, "org", event.target.value)}
                      placeholder="Organisation"
                    />
                    <Input
                      value={entry.period}
                      onChange={(event) => updateEntry("experience", entry.id, "period", event.target.value)}
                      placeholder="2021 — 2025"
                    />
                    <Input
                      value={entry.detail}
                      onChange={(event) => updateEntry("experience", entry.id, "detail", event.target.value)}
                      placeholder="One line on your impact"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => removeEntry("experience", entry.id)}
                    className="mt-2 inline-flex items-center gap-1 text-[0.68rem] text-slate-500 hover:text-red-300"
                  >
                    <Trash2 className="h-3 w-3" /> Remove
                  </button>
                </div>
              ))}
              {!form.experience.length ? (
                <p className="text-xs text-slate-500">No experience added yet.</p>
              ) : null}
            </div>
          </section>
        </div>

        <div className="space-y-4">
          <section className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 text-center">
            <div className="flex justify-center">
              <ProgressRing value={completion.percent} size={112} sublabel="Complete" tone="gold" />
            </div>
            <p className="mt-3 text-sm text-slate-300">
              {completion.completed} of {completion.total} profile sections ready
            </p>
            <ul className="mt-4 space-y-2 text-left">
              {completion.items.map((item) => (
                <li key={item.label} className="flex items-center gap-2 text-xs">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${item.done ? "bg-verified" : "bg-white/20"}`}
                  />
                  <span className={item.done ? "text-slate-300" : "text-slate-500"}>{item.label}</span>
                </li>
              ))}
            </ul>
          </section>

          <Button onClick={handleSave} className="w-full rounded-xl shadow-glow">
            <Save className="mr-1.5 h-4 w-4" /> Save changes
          </Button>
        </div>
      </div>
    </div>
  );
}

function Field({ label, error, children, className = "" }) {
  return (
    <div className={`space-y-1.5 ${className}`}>
      <Label className="text-xs font-medium text-slate-300">{label}</Label>
      {children}
      {error ? <p className="text-[0.7rem] text-red-300">{error}</p> : null}
    </div>
  );
}