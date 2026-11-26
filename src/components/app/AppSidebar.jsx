import { Link, useRouterState } from "@tanstack/react-router";
import { LogOut } from "lucide-react";
import Wordmark from "@/components/brand/Wordmark";
import { MAIN_NAV, SECONDARY_NAV } from "@/lib/nav";
import { useApp } from "@/lib/store";
import { initials } from "@/lib/app-logic";

export default function AppSidebar() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const { sessionUser, logout } = useApp();

  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-[260px] flex-col border-r border-white/[0.07] bg-[#070C16] lg:flex">
      <div className="px-6 pb-6 pt-7">
        <Wordmark to="/app/dashboard" />
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3">
        <p className="px-3 pb-2 text-[0.62rem] uppercase tracking-[0.2em] text-slate-500">
          Refugee workspace
        </p>
        {MAIN_NAV.map((item) => (
          <NavItem key={item.to} item={item} active={isActive(pathname, item.to)} />
        ))}

        <p className="px-3 pb-2 pt-5 text-[0.62rem] uppercase tracking-[0.2em] text-slate-500">
          Review &amp; account
        </p>
        {SECONDARY_NAV.map((item) => (
          <NavItem key={item.to} item={item} active={isActive(pathname, item.to)} />
        ))}
      </nav>

      <div className="border-t border-white/[0.07] p-3">
        <div className="flex items-center gap-3 rounded-xl bg-white/[0.03] p-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-electric/20 text-xs font-bold text-blue-200 ring-1 ring-inset ring-electric/40">
            {initials(sessionUser?.profile?.fullName ?? "Guest")}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-white">
              {sessionUser?.profile?.fullName}
            </p>
            <p className="truncate text-[0.7rem] capitalize text-slate-500">
              {sessionUser?.role === "assessor" ? "Assessor" : "Refugee"} · demo
            </p>
          </div>
          <button
            type="button"
            onClick={logout}
            aria-label="Sign out"
            className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition hover:bg-white/10 hover:text-white"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}

function NavItem({ item, active }) {
  const Icon = item.icon;
  return (
    <Link
      to={item.to}
      className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
        active
          ? "bg-electric/15 text-white shadow-[inset_0_0_0_1px_rgba(37,99,235,0.35)]"
          : "text-slate-400 hover:bg-white/[0.05] hover:text-white"
      }`}
    >
      <Icon className={`h-4 w-4 ${active ? "text-blue-300" : "text-slate-500 group-hover:text-slate-300"}`} />
      {item.label}
      {active ? <span className="ml-auto h-1.5 w-1.5 rounded-full bg-electric" /> : null}
    </Link>
  );
}

function isActive(pathname, to) {
  return pathname === to || pathname.startsWith(`${to}/`);
}