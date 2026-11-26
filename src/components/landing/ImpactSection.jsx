import { TrendingUp, Users, FileCheck2, Clock } from "lucide-react";

const stats = [
  { icon: FileCheck2, value: "1,240", label: "Credentials mapped", note: "across 7 industries" },
  { icon: Users, value: "68%", label: "Reached an interview", note: "within 90 days" },
  { icon: TrendingUp, value: "4.2x", label: "More callbacks", note: "vs. a bare CV" },
  { icon: Clock, value: "11 wks", label: "Median time to offer", note: "after a passport" },
];

const testimonials = [
  {
    quote:
      "I left my nursing licence in Aleppo. The assessment proved what I could do in a clinical scenario before anyone had seen a single paper.",
    name: "Layla Haddad",
    role: "Registered Nurse · sample profile",
    initials: "LH",
  },
  {
    quote:
      "Eleven years as a site engineer, and for two years I was only asked whether I could lift boxes. The gap map told me exactly which course would unlock my licence.",
    name: "Samuel Mwangi",
    role: "Civil Engineer · sample profile",
    initials: "SM",
  },
  {
    quote:
      "As an assessor I finally get evidence in one place: the transcript, the practical challenge and the scoring, with a clear status on every document.",
    name: "Ines Duarte",
    role: "Credentials Assessor · sample profile",
    initials: "ID",
  },
];

export default function ImpactSection() {
  return (
    <section id="impact" className="relative border-t border-white/[0.06] bg-[#080D18]/60">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="micro-label">Impact</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              What recognition changes.
            </h2>
          </div>
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-amber-200">
            Demo data
          </span>
        </div>

        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/[0.08] bg-[linear-gradient(160deg,rgba(30,41,59,0.6),rgba(11,19,34,0.7))] p-5 transition hover:border-electric/35"
              >
                <Icon className="h-5 w-5 text-blue-300" />
                <p className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm font-medium text-slate-300">{stat.label}</p>
                <p className="mt-0.5 text-xs text-slate-500">{stat.note}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
          <span className="h-1.5 w-1.5 rounded-full bg-gold" />
          All statistics on this page are illustrative demo figures for a hackathon prototype.
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {testimonials.map((item) => (
            <figure
              key={item.name}
              className="flex h-full flex-col rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 transition hover:-translate-y-0.5 hover:border-gold/30"
            >
              <blockquote className="flex-1 text-sm leading-relaxed text-slate-300">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-white/[0.07] pt-4">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-electric/15 text-xs font-bold text-blue-200 ring-1 ring-inset ring-electric/30">
                  {item.initials}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-white">{item.name}</span>
                  <span className="block text-[0.7rem] text-slate-500">{item.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-3 text-xs text-slate-500">
          Testimonials are fictional sample profiles created to demonstrate the experience.
        </p>
      </div>
    </section>
  );
}