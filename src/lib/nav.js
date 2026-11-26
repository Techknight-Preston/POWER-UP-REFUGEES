import {
  BadgeCheck,
  ClipboardCheck,
  FileCheck2,
  GraduationCap,
  LayoutDashboard,
  ShieldCheck,
  Target,
  UserRound,
} from "lucide-react";

export const MAIN_NAV = [
  { to: "/app/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/app/credentials", label: "Credentials", icon: FileCheck2 },
  { to: "/app/assessments", label: "Assessments", icon: ClipboardCheck },
  { to: "/app/passport", label: "Skills passport", icon: BadgeCheck },
  { to: "/app/gap", label: "Gap analysis", icon: Target },
  { to: "/app/learning", label: "Learning", icon: GraduationCap },
];

export const SECONDARY_NAV = [
  { to: "/app/assessor", label: "Assessor console", icon: ShieldCheck },
  { to: "/app/profile", label: "Profile", icon: UserRound },
];

export const MOBILE_NAV = [
  { to: "/app/dashboard", label: "Home", icon: LayoutDashboard },
  { to: "/app/passport", label: "Passport", icon: BadgeCheck },
  { to: "/app/assessments", label: "Assess", icon: ClipboardCheck },
  { to: "/app/gap", label: "Gap", icon: Target },
  { to: "/app/assessor", label: "Assessor", icon: ShieldCheck },
];

export const ALL_NAV = [...MAIN_NAV, ...SECONDARY_NAV];