import { GraduationCap, BriefcaseBusiness, Target } from "lucide-react";

export default function SdgSection() {
  return (
    <section id="sdg" className="relative border-t border-white/[0.06]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="micro-label">Global alignment</p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Built for two Sustainable Development Goals.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400">
            Recognition is the hinge between education already completed and work still out of
            reach. POWER UP REFUGEES is designed to move people across that hinge.
          </p>
        </div>

        <div className="mt-9 grid gap-4 lg:grid-cols-2">
          <article className="relative overflow-hidden rounded-2xl border border-electric/25 bg-[linear-gradient(150deg,rgba(37,99,235,0.16),rgba(11,19,34,0.6))] p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-electric/20 text-blue-200">
                <GraduationCap className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[0.68rem] uppercase tracking-[0.18em] text-blue-300">SDG 4</p>
                <h3 className="font-display text-xl font-bold text-white">Quality education</h3>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Learning that already happened should count. We convert informal, interrupted and
              foreign education into evidence, then point to the shortest bridging route to formal
              recognition.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-slate-400">
              <li className="flex gap-2">
                <Target className="mt-0.5 h-4 w-4 shrink-0 text-electric" />
                Target 4.4: relevant skills for decent work
              </li>
              <li className="flex gap-2">
                <Target className="mt-0.5 h-4 w-4 shrink-0 text-electric" />
                Target 4.3: equal access to technical and professional education
              </li>
            </ul>
          </article>

          <article className="relative overflow-hidden rounded-2xl border border-gold/25 bg-[linear-gradient(150deg,rgba(245,158,11,0.14),rgba(11,19,34,0.6))] p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold/20 text-amber-200">
                <BriefcaseBusiness className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[0.68rem] uppercase tracking-[0.18em] text-amber-300">SDG 8</p>
                <h3 className="font-display text-xl font-bold text-white">
                  Decent work &amp; economic growth
                </h3>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              A recognised skill is income, dignity and contribution. The passport gives employers a
              credible signal and gives professionals a fair entry point into licensed work.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-slate-400">
              <li className="flex gap-2">
                <Target className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                Target 8.5: full and productive employment
              </li>
              <li className="flex gap-2">
                <Target className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                Target 8.6: reduce youth not in employment or training
              </li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}