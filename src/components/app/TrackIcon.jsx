import {
  Briefcase,
  Calculator,
  Code2,
  GraduationCap,
  HardHat,
  Server,
  Stethoscope,
} from "lucide-react";

const ICONS = {
  server: Server,
  code: Code2,
  hardhat: HardHat,
  stethoscope: Stethoscope,
  graduation: GraduationCap,
  briefcase: Briefcase,
  calculator: Calculator,
};

export default function TrackIcon({ icon, className = "h-5 w-5" }) {
  const Icon = ICONS[icon] ?? Briefcase;
  return <Icon className={className} />;
}