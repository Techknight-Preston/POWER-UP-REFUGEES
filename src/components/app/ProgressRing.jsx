export default function ProgressRing({
  value = 0,
  size = 96,
  stroke = 8,
  tone = "electric",
  label,
  sublabel,
}) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (Math.min(100, Math.max(0, value)) / 100) * circumference;
  const strokeColor = tone === "gold" ? "hsl(var(--gold))" : "hsl(var(--electric))";

  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(148,163,184,0.16)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 600ms ease" }}
        />
      </svg>
      <div className="absolute text-center">
        <span className="block font-display text-lg font-extrabold text-white">
          {label ?? `${value}%`}
        </span>
        {sublabel ? <span className="block text-[0.6rem] uppercase tracking-wider text-slate-500">{sublabel}</span> : null}
      </div>
    </div>
  );
}