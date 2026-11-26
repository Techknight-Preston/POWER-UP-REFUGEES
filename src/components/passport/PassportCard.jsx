import { BadgeCheck, Globe2, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import StatusPill from "@/components/app/StatusPill";
import { demonstratedSkills, formatDate, initials } from "@/lib/app-logic";

export default function PassportCard({ user, credentials = [], results = [] }) {
  const profile = user?.profile ?? {};
  const skills = demonstratedSkills(results).slice(0, 8);
  const verified = credentials.filter((item) => item.status === "verified").length;
  const issued = results.length
    ? [...results].sort((a, b) => new Date(a.completedAt) - new Date(b.completedAt))[0].completedAt
    : null;
  const passportId = `PUK-${initials(profile.fullName) || "NEW"}-2026`;

  return (
    <div
      id="passport-print"
      className="relative overflow-hidden rounded-3xl border border-white/12 bg-[linear-gradient(145deg,#17253f_0%,#0e1828_48%,#0a1120_100%)] shadow-card"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.4),transparent_65%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.16),transparent_70%)]"
      />
      <div aria-hidden className="absolute inset-y-0 left-0 w-2 perforated-edge opacity-60" />

      <div className="relative flex items-start justify-between gap-4 p-6 pl-7 sm:p-7 sm:pl-8">
        <div>
          <p className="text-[0.6rem] uppercase tracking-[0.26em] text-slate-400">
            POWER UP REFUGEES
          </p>
          <h2 className="mt-1 font-display text-xl font-extrabold tracking-tight text-white sm:text-2xl">
            Digital Skills Passport
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            A verified record of competence, not only of paper.
          </p>
        </div>

        <div className="relative shrink-0">
          <div className="holo-seal rounded-full p-[3px] shadow-gold">
            <div className="grid h-16 w-16 place-items-center rounded-full bg-[#0a1220] sm:h-20 sm:w-20">
              <div className="text-center">
                <ShieldCheck className="mx-auto h-5 w-5 text-gold" />
                <span className="mt-0.5 block text-[0.5rem] font-bold uppercase tracking-[0.16em] text-amber-200">
                  Recognised
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative mx-6 h-px bg-[repeating-linear-gradient(90deg,rgba(148,163,184,0.35)_0_7px,transparent_7px_14px)] sm:mx-7" />

      <div className="relative flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:p-7">
        <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl border border-gold/40 bg-gold/10 font-display text-xl font-extrabold text-amber-200">
          {initials(profile.fullName ?? "New User")}
        </span>
        <div className="min-w-0">
          <p className="font-display text-2xl font-extrabold leading-tight tracking-tight text-white">
            {profile.fullName ?? "Your name"}
          </p>
          <p className="mt-0.5 text-sm font-medium text-amber-200">{profile.title ?? "Professional title"}</p>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
            {profile.location ? (
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3 w-3" /> {profile.location}
              </span>
            ) : null}
            {profile.originCountry ? (
              <span className="inline-flex items-center gap-1">
                <Globe2 className="h-3 w-3" /> From {profile.originCountry}
              </span>
            ) : null}
            <span className="font-mono text-[0.68rem] text-slate-500">{passportId}</span>
          </div>
        </div>
      </div>

      <div className="relative grid gap-6 border-t border-white/[0.07] p-6 sm:grid-cols-2 sm:p-7">
        <Section title="Education">
          {(profile.education ?? []).length ? (
            <ul className="space-y-3">
              {profile.education.slice(0, 3).map((item) => (
                <li key={item.id}>
                  <p className="text-sm font-semibold text-white">{item.qualification}</p>
                  <p className="text-xs text-slate-400">
                    {[item.institution, item.country, item.year].filter(Boolean).join(" · ")}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-slate-500">Add your education in your profile.</p>
          )}
        </Section>

        <Section title="Work experience">
          {(profile.experience ?? []).length ? (
            <ul className="space-y-3">
              {profile.experience.slice(0, 3).map((item) => (
                <li key={item.id}>
                  <p className="text-sm font-semibold text-white">{item.role}</p>
                  <p className="text-xs text-slate-400">
                    {[item.org, item.period].filter(Boolean).join(" · ")}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-slate-500">Add your work history in your profile.</p>
          )}
        </Section>

        <Section title="Demonstrated skills">
          {skills.length ? (
            <div className="flex flex-wrap gap-1.5">
              {skills.map((skill) => (
                <span
                  key={skill.name}
                  className="rounded-full border border-electric/30 bg-electric/10 px-2.5 py-1 text-[0.68rem] font-medium text-blue-200"
                >
                  {skill.name}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-500">
              Complete an assessment to unlock demonstrated skills.
            </p>
          )}
        </Section>

        <Section title="Assessment scores">
          {results.length ? (
            <div className="space-y-2.5">
              {results.slice(0, 3).map((result) => (
                <div key={result.id}>
                  <div className="flex items-center justify-between text-[0.7rem]">
                    <span className="text-slate-400">{result.trackName}</span>
                    <span className="font-semibold text-white">{result.score}%</span>
                  </div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-[linear-gradient(90deg,#2563eb,#60a5fa)]"
                      style={{ width: `${result.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-500">No assessment results yet.</p>
          )}
        </Section>
      </div>

      <div className="relative flex flex-col gap-3 border-t border-white/[0.07] bg-black/25 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <div className="flex flex-wrap items-center gap-2">
          <StatusPill
            status={verified > 0 ? "verified" : "submitted"}
            label={`${verified} of ${credentials.length} credentials verified`}
          />
          <span className="inline-flex items-center gap-1 rounded-full border border-white/10 px-2.5 py-1 text-[0.68rem] text-slate-400">
            <BadgeCheck className="h-3 w-3 text-verified" />
            {results.length} assessment{results.length === 1 ? "" : "s"}
          </span>
          {issued ? (
            <span className="text-[0.68rem] text-slate-500">Issued {formatDate(issued)}</span>
          ) : null}
        </div>
        <p className="inline-flex items-center gap-1.5 text-[0.62rem] text-slate-500">
          <Sparkles className="h-3 w-3 text-gold" /> Simulated document · not an official credential
        </p>
      </div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div>
      <p className="text-[0.6rem] uppercase tracking-[0.2em] text-slate-500">{title}</p>
      <div className="mt-2.5">{children}</div>
    </div>
  );
}