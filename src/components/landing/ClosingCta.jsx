import { Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ClosingCta() {
  return (
    <section className="relative border-t border-white/[0.06]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[linear-gradient(140deg,#12203c_0%,#0b1322_55%,#111a2c_100%)] px-6 py-12 text-center sm:px-12">
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-0 h-64 w-[38rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.4),transparent_65%)] blur-2xl"
          />
          <div className="relative">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-[0.68rem] uppercase tracking-[0.16em] text-slate-300">
              <ShieldCheck className="h-3.5 w-3.5 text-verified" /> Ready in under five minutes
            </span>
            <h2 className="mx-auto mt-5 max-w-2xl font-display text-[clamp(1.9rem,3.4vw,2.9rem)] font-extrabold leading-tight tracking-tight text-white">
              Bring your experience. We will help you prove it.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
              Submit a credential, take one assessment and walk away with a passport that shows what
              you can actually do.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-12 rounded-full px-7 shadow-glow">
                <Link to="/login">
                  Get Started <ArrowRight className="ml-1.5 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-12 rounded-full border-white/15 bg-transparent px-7 text-white hover:bg-white/[0.07] hover:text-white"
              >
                <Link to="/app/passport">View a sample passport</Link>
              </Button>
            </div>
            <p className="mt-5 text-xs text-slate-500">
              Demo login available · all verification is simulated
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}