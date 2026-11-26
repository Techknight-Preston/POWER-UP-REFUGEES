import { FileQuestion, Fingerprint, Globe2, Quote } from "lucide-react";

const problems = [
  {
    icon: FileQuestion,
    title: "The documents are gone",
    copy: "Certificates, transcripts and letters of reference are lost, confiscated or left behind. Without paper, a qualified professional can look unqualified on arrival.",
  },
  {
    icon: Globe2,
    title: "The credential does not travel",
    copy: "A nursing licence, an engineering degree or a teaching diploma often carries no weight across a border, even when the training was identical.",
  },
  {
    icon: Fingerprint,
    title: "The skill stays invisible",
    copy: "Employers see a gap in a CV, not fifteen years of practice. Competence exists, but there is no accepted way to show it.",
  },
];

export default function ProblemSection() {
  return (
    <section id="problem" className="relative border-t border-white/[0.06]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="micro-label">The credential recognition problem</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
              Talent is not lost. It is <span className="text-gradient-gold">unrecognised.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-400">
              Millions of displaced people arrive with degrees, licences and years of practice. What
              they rarely arrive with is an accepted record of it. Recognition systems were built for
              stable lives: original documents, verified institutions, predictable timelines.
              Displacement breaks all three at once, and UN agencies and NGOs hiring in displacement
              settings inherit the gap.
            </p>
            <div className="mt-8 rounded-2xl border border-gold/25 bg-gold/[0.06] p-5">
              <Quote className="h-5 w-5 text-gold" />
              <p className="mt-3 font-display text-lg font-semibold leading-snug text-white">
                “Your qualifications may have crossed borders, your documents may have been lost, but
                your skills still have value.”
              </p>
              <p className="mt-3 text-xs uppercase tracking-[0.16em] text-gold/80">
                The principle behind POWER UP REFUGEES
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {problems.map((problem, index) => {
              const Icon = problem.icon;
              return (
                <article
                  key={problem.title}
                  className="group flex gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 transition-all hover:-translate-y-0.5 hover:border-electric/40 hover:bg-white/[0.04]"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-electric/12 text-blue-300 ring-1 ring-inset ring-electric/25">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono text-[0.7rem] text-slate-500">0{index + 1}</span>
                      <h3 className="font-display text-base font-bold text-white">{problem.title}</h3>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{problem.copy}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}