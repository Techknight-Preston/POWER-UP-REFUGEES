import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import Wordmark from "@/components/brand/Wordmark";
import { Button } from "@/components/ui/button";

const links = [
  { href: "#problem", label: "The problem" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#impact", label: "Impact" },
  { href: "#sdg", label: "SDG alignment" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[hsl(var(--background))]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Wordmark />

        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-400 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="hidden rounded-full border border-white/10 px-4 text-slate-200 hover:bg-white/5 hover:text-white sm:inline-flex"
          >
            <Link to="/login" search={{ demo: "1" }}>
              Demo login
            </Link>
          </Button>
          <Button asChild size="sm" className="rounded-full px-4 shadow-glow">
            <Link to="/login">Get started</Link>
          </Button>
          <Button
            asChild
            variant="ghost"
            size="icon"
            className="rounded-full text-slate-300 lg:hidden"
          >
            <Link to="/login" aria-label="Open sign in">
              <Menu className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}