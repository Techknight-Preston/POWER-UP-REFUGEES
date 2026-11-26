import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, ShieldCheck, UserRound } from "lucide-react";
import Wordmark from "@/components/brand/Wordmark";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ALL_NAV } from "@/lib/nav";
import { useApp } from "@/lib/store";
import { initials } from "@/lib/app-logic";

export default function AppTopbar() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const { sessionUser, logout } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const isAssessor = sessionUser?.role === "assessor";

  return (
    <header className="sticky top-0 z-30 border-b border-white/[0.07] bg-[hsl(var(--background))]/85 backdrop-blur-xl">
      <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 lg:hidden">
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-xl text-slate-300">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Open navigation</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[290px] border-white/10 bg-[#070C16] p-0">
              <SheetHeader className="px-5 pb-3 pt-6 text-left">
                <SheetTitle>
                  <Wordmark to="/app/dashboard" />
                </SheetTitle>
              </SheetHeader>
              <div className="space-y-1 px-3 pb-6">
                {ALL_NAV.map((item) => {
                  const Icon = item.icon;
                  const active = pathname === item.to || pathname.startsWith(`${item.to}/`);
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium ${
                        active ? "bg-electric/15 text-white" : "text-slate-300 hover:bg-white/5"
                      }`}
                    >
                      <Icon className="h-4 w-4" /> {item.label}
                    </Link>
                  );
                })}
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    logout();
                  }}
                  className="mt-3 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-400 hover:bg-white/5"
                >
                  Sign out
                </button>
              </div>
            </SheetContent>
          </Sheet>
          <Wordmark to="/app/dashboard" />
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[0.68rem] font-medium text-slate-300">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-verified" />
            Simulated demo environment
          </span>
          <span className="text-xs text-slate-500">
            {isAssessor ? "Reviewing candidate files" : "Building your skills passport"}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="hidden rounded-full border border-white/10 px-3.5 text-slate-200 hover:bg-white/[0.06] hover:text-white sm:inline-flex"
          >
            <Link to={isAssessor ? "/app/dashboard" : "/app/assessor"}>
              {isAssessor ? (
                <>
                  <UserRound className="mr-1.5 h-3.5 w-3.5" /> Refugee view
                </>
              ) : (
                <>
                  <ShieldCheck className="mr-1.5 h-3.5 w-3.5" /> Assessor view
                </>
              )}
            </Link>
          </Button>
          <Link
            to="/app/profile"
            className="grid h-9 w-9 place-items-center rounded-full bg-electric/20 text-xs font-bold text-blue-200 ring-1 ring-inset ring-electric/40"
          >
            {initials(sessionUser?.profile?.fullName ?? "Guest")}
          </Link>
        </div>
      </div>
    </header>
  );
}