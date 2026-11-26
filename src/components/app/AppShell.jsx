import { Loader2 } from "lucide-react";
import AppSidebar from "@/components/app/AppSidebar";
import AppTopbar from "@/components/app/AppTopbar";
import MobileNav from "@/components/app/MobileNav";

export default function AppShell({ children }) {
  return (
    <div className="min-h-screen bg-background">
      <AppSidebar />
      <div className="lg:pl-[260px]">
        <AppTopbar />
        <main className="mx-auto w-full max-w-6xl px-4 pb-28 pt-6 sm:px-6 lg:px-8 lg:pb-16">
          {children}
        </main>
      </div>
      <MobileNav />
    </div>
  );
}

export function AppLoading({ label = "Loading your workspace" }) {
  return (
    <div className="grid min-h-screen place-items-center bg-background">
      <div className="flex flex-col items-center gap-3 text-slate-400">
        <Loader2 className="h-6 w-6 animate-spin text-electric" />
        <p className="text-sm">{label}…</p>
      </div>
    </div>
  );
}