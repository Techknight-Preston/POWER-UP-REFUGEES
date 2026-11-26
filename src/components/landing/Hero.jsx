import { Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck, Sparkles, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const heroStats = [
  { value: "7", label: "Skilled industries" },
  { value: "0", label: "Cost to refugees" },
  { value: "2", label: "SDGs aligned" },
];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-24rem] h-[46rem] w-[46rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.42),transparent_62%)] blur-2xl" />
        <div className="absolute -left-32 bottom-[-6rem] h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.16),transparent_70%)] blur-2xl" />
        <div className="absolute inset-0 grid-bloom opacity-[0.14]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[hsl(var(--background))] to-transparent" />
      </div>

      <div className="mx-auto max-w-6xl px-5 pb-20 pt-16 text-center sm:px-8 sm:pt-24 lg:pb-24">
        <div className="mx-auto inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[0.68rem] font-medium uppercase tracking-[0.16em] text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-gold" /> Hackathon prototype
          </span>
          <span className="hidden h-1 w-1 rounded-full bg-slate-600 sm:block" />
          <span className="hidden sm:inline">Free for refugees</span>
          <span className="hidden h-1 w-1 rounded-full bg-slate-600 sm:block" />
          <span className="hidden sm:inline">7 industries</span>
          <span className="hidden h-1 w-1 rounded-full bg-slate-600 sm:block" />
          <span className="hidden lg:inline">UN job market</span>
          <span className="hidden h-1 w-1 rounded-full bg-slate-600 lg:block" />
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-verified" /> SDG 4 &amp; 8
          </span>
        </div>

        <h1 className="mx-auto mt-8 max-w-4xl font-display text-[clamp(2.5rem,5vw,4.5rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-white">
          Your Skills Have <span className="text-gradient-electric">No Borders.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
          Your qualifications may have crossed borders, your documents may have been lost, but your
          skills still have value. Prove your competencies, close the gaps and get recognised for
          the professional you already are.
        </p>

        <div className="mx-auto mt-9 flex max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
          <Button asChild size="lg" className="h-12 rounded-full px-7 text-base shadow-glow">
            <Link to="/login">
              Get Started <ArrowRight className="ml-1.5 h-4 w-4" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="h-12 rounded-full border-white/15 bg-white/[0.03] px-7 text-base text-white hover:bg-white/[0.08] hover:text-white"
          >
            <Link to="/app/dashboard">
              <PlayCircle className="mr-1.5 h-4 w-4 text-gold" /> Explore Platform
            </Link>
          </Button>
        </div>

        <p className="mt-4 text-xs text-slate-500">
          No real verification, payment or employer contact takes place in this prototype.
        </p>

        <dl className="mx-auto mt-14 grid max-w-2xl grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/[0.08] bg-white/[0.02] py-5">
          {heroStats.map((stat) => (
            <div key={stat.label} className="px-3">
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block font-display text-2xl font-extrabold text-white sm:text-3xl">
                  {stat.value}
                </span>
                <span className="mt-1 block text-[0.68rem] uppercase tracking-[0.14em] text-slate-500">
                  {stat.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}