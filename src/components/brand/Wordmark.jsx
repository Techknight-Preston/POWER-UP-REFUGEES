import { Link } from "@tanstack/react-router";

export default function Wordmark({ to = "/", className = "" }) {
  return (
    <Link to={to} className={`group inline-flex flex-col leading-[1.05] ${className}`}>
      <span className="font-display text-[0.95rem] font-extrabold tracking-[0.2em] text-foreground">
        POWER UP
      </span>
      <span className="font-display text-[0.95rem] font-extrabold tracking-[0.3em] text-gold">
        REFUGEES
      </span>
    </Link>
  );
}