import { BadgeCheck, GraduationCap, MapPin, ShieldCheck, Sparkles } from "lucide-react";

const skills = ["React", "Node.js", "PostgreSQL", "Team leadership"];

const scores = [
  { label: "Software development", value: 88 },
  { label: "IT support", value: 74 },
];

export default function PassportPreviewCard() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[linear-gradient(150deg,#1a2540_0%,#111a2c_48%,#0b1322_100%)] shadow-card">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.45),transparent_65%)]"
      />
      <div className="relative flex items-start justify-between gap-4 p-5">
        <div>
          <p className="text-[0.6rem] uppercase tracking-[0.24em] text-slate-400">
            Digital Skills Passport
          </p>
          <p className="mt-3 font-display text-lg font-extrabold leading-tight text-white">
            Amara Okonkwo
          </p>
          <p className="mt-0.5 text-xs text-slate-400">Full-Stack Developer</p>
          <p className="mt-2 inline-flex items-center gap-1 text-[0.7rem] text-slate-500">
            <MapPin className="h-3 w-3" /> Nairobi, Kenya · PUK-2026-0148
          </p>
        </div>

        <div className="holo-seal shrink-0 rounded-full p-[2px]">
          <div className="grid h-14 w-14 place-items-center rounded-full bg-[#0a1220]">
            <ShieldCheck className="h-6 w-6 text-gold" />
          </div>
        </div>
      </div>

      <div className="relative h-px bg-[repeating-linear-gradient(90deg,rgba(148,163,184,0.35)_0_6px,transparent_6px_12px)]" />

      <div className="relative space-y-4 p-5">
        <div>
          <p className="text-[0.6rem] uppercase tracking-[0.2em] text-slate-500">Demonstrated skills</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-electric/30 bg-electric/10 px-2.5 py-1 text-[0.68rem] font-medium text-blue-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-2.5">
          {scores.map((score) => (
            <div key={score.label}>
              <div className="flex items-center justify-between text-[0.68rem]">
                <span className="text-slate-400">{score.label}</span>
                <span className="font-semibold text-white">{score.value}%</span>
              </div>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-[linear-gradient(90deg,#2563eb,#60a5fa)]"
                  style={{ width: `${score.value}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="inline-flex items-center gap-1 rounded-full bg-verified/15 px-2.5 py-1 text-[0.65rem] font-semibold text-emerald-300">
            <BadgeCheck className="h-3.5 w-3.5" /> 2 credentials reviewed
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-gold/15 px-2.5 py-1 text-[0.65rem] font-semibold text-amber-200">
            <GraduationCap className="h-3.5 w-3.5" /> BSc Computer Science
          </span>
        </div>
      </div>

      <div className="relative flex items-center gap-1.5 border-t border-white/[0.06] bg-black/20 px-5 py-2.5 text-[0.62rem] text-slate-500">
        <Sparkles className="h-3 w-3 text-gold" /> Sample passport · simulated for demonstration
      </div>
    </div>
  );
}