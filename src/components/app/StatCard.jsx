export default function StatCard({ icon: Icon, label, value, note, tone = "electric" }) {
  const toneClass =
    tone === "gold"
      ? "bg-gold/15 text-amber-200"
      : tone === "verified"
        ? "bg-verified/15 text-emerald-300"
        : "bg-electric/15 text-blue-200";

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[linear-gradient(160deg,rgba(30,41,59,0.55),rgba(11,19,34,0.7))] p-4 transition hover:border-electric/30">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[0.68rem] uppercase tracking-[0.14em] text-slate-500">{label}</p>
          <p className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white">{value}</p>
          {note ? <p className="mt-0.5 text-xs text-slate-500">{note}</p> : null}
        </div>
        {Icon ? (
          <span className={`grid h-9 w-9 place-items-center rounded-xl ${toneClass}`}>
            <Icon className="h-4 w-4" />
          </span>
        ) : null}
      </div>
    </div>
  );
}