const STYLES = {
  submitted: {
    label: "Submitted",
    className: "bg-slate-500/15 text-slate-300 ring-slate-400/25",
    dot: "bg-slate-400",
  },
  in_review: {
    label: "In review",
    className: "bg-electric/15 text-blue-200 ring-electric/30",
    dot: "bg-electric",
  },
  verified: {
    label: "Verified",
    className: "bg-verified/15 text-emerald-300 ring-verified/30",
    dot: "bg-verified",
  },
  needs_info: {
    label: "Needs info",
    className: "bg-gold/15 text-amber-200 ring-gold/30",
    dot: "bg-gold",
  },
  completed: {
    label: "Completed",
    className: "bg-verified/15 text-emerald-300 ring-verified/30",
    dot: "bg-verified",
  },
};

export default function StatusPill({ status, label, className = "" }) {
  const style = STYLES[status] ?? STYLES.submitted;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.68rem] font-semibold ring-1 ring-inset ${style.className} ${className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
      {label ?? style.label}
    </span>
  );
}