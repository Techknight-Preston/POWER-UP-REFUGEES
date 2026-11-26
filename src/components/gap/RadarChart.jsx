const MAX = 5;

export default function RadarChart({ data = [], size = 300 }) {
  const center = size / 2;
  const radius = center - 46;
  const count = data.length || 1;
  const angle = (index) => (Math.PI * 2 * index) / count - Math.PI / 2;
  const point = (index, value) => {
    const distance = (Math.max(0, Math.min(MAX, value)) / MAX) * radius;
    return [center + Math.cos(angle(index)) * distance, center + Math.sin(angle(index)) * distance];
  };
  const polygon = (key) =>
    data.map((entry, index) => point(index, entry[key]).join(",")).join(" ");

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="mx-auto h-auto w-full max-w-[340px]" role="img" aria-label="Competency radar chart">
      {[1, 2, 3, 4, 5].map((ring) => (
        <polygon
          key={ring}
          points={data.map((_, index) => point(index, ring).join(",")).join(" ")}
          fill="none"
          stroke="rgba(148,163,184,0.16)"
          strokeWidth="1"
        />
      ))}

      {data.map((entry, index) => {
        const [x, y] = point(index, MAX);
        return (
          <line
            key={entry.label}
            x1={center}
            y1={center}
            x2={x}
            y2={y}
            stroke="rgba(148,163,184,0.14)"
            strokeWidth="1"
          />
        );
      })}

      <polygon
        points={polygon("required")}
        fill="rgba(245,158,11,0.10)"
        stroke="hsl(var(--gold))"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      <polygon
        points={polygon("you")}
        fill="rgba(37,99,235,0.28)"
        stroke="hsl(var(--electric))"
        strokeWidth="2"
      />

      {data.map((entry, index) => {
        const [x, y] = point(index, entry.you);
        return <circle key={`${entry.label}-dot`} cx={x} cy={y} r="3" fill="#93c5fd" />;
      })}

      {data.map((entry, index) => {
        const [x, y] = point(index, MAX + 0.85);
        const anchor = Math.abs(x - center) < 12 ? "middle" : x > center ? "start" : "end";
        return (
          <text
            key={`${entry.label}-label`}
            x={x}
            y={y}
            textAnchor={anchor}
            dominantBaseline="middle"
            className="fill-slate-400"
            style={{ fontSize: 9.5 }}
          >
            {entry.label}
          </text>
        );
      })}
    </svg>
  );
}