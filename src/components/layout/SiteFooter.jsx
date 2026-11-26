import { Link } from "@tanstack/react-router";
import Wordmark from "@/components/brand/Wordmark";

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#080D18]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Wordmark />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
            Unlocking displaced talent. A hackathon prototype for skilled refugees to prove what
            they know, not just what they can prove on paper.
          </p>
          <p className="mt-4 text-xs text-slate-500">SDG 4 · Quality education</p>
          <p className="text-xs text-slate-500">SDG 8 · Decent work and economic growth</p>
        </div>

        <FooterColumn
          title="Platform"
          items={[
            { label: "How it works", href: "#how-it-works" },
            { label: "Skills passport", href: "#passport-preview" },
            { label: "Assessments", href: "#how-it-works" },
          ]}
        />
        <FooterColumn
          title="For partners"
          items={[
            { label: "Assessor view", href: "/app/assessor" },
            { label: "Impact data", href: "#impact" },
            { label: "SDG alignment", href: "#sdg" },
          ]}
        />
        <div>
          <p className="micro-label">Access</p>
          <Link
            to="/login"
            className="mt-4 inline-flex rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary/90"
          >
            Enter the demo
          </Link>
          <p className="mt-4 text-xs leading-relaxed text-slate-500">
            Prototype only. Credential verification, assessment scoring and employer responses are
            simulated and stored in this browser.
          </p>
        </div>
      </div>

      <div className="border-t border-white/[0.06]">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {2026} POWER UP REFUGEES. Hackathon prototype.</p>
          <p>Your qualifications may have crossed borders. Your skills still have value.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, items }) {
  return (
    <div>
      <p className="micro-label">{title}</p>
      <ul className="mt-4 space-y-2.5">
        {items.map((item) => (
          <li key={item.label}>
            <a href={item.href} className="text-sm text-slate-400 transition hover:text-white">
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}