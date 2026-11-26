export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="grid place-items-center rounded-2xl border border-dashed border-white/12 bg-white/[0.015] px-6 py-12 text-center">
      {Icon ? (
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/[0.05] text-slate-400">
          <Icon className="h-5 w-5" />
        </span>
      ) : null}
      <h3 className="mt-4 font-display text-base font-bold text-white">{title}</h3>
      {description ? <p className="mt-1.5 max-w-sm text-sm text-slate-400">{description}</p> : null}
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}