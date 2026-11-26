import { Link, useRouterState } from "@tanstack/react-router";
import { MOBILE_NAV } from "@/lib/nav";

export default function MobileNav() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#070C16]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden">
      <div className="mx-auto flex max-w-md items-stretch justify-between px-2">
        {MOBILE_NAV.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.to || pathname.startsWith(`${item.to}/`);
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`flex flex-1 flex-col items-center gap-1 py-2.5 text-[0.62rem] font-medium transition-colors ${
                active ? "text-blue-300" : "text-slate-500"
              }`}
            >
              <span
                className={`grid h-9 w-12 place-items-center rounded-xl transition-all ${
                  active ? "bg-electric/20 shadow-[0_0_0_1px_rgba(37,99,235,0.35)]" : ""
                }`}
              >
                <Icon className="h-[18px] w-[18px]" />
              </span>
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}