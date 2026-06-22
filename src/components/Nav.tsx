import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";

const LINKS = [
  { to: "/", label: "Index", n: "01" },
  { to: "/projects", label: "Work", n: "02" },
  { to: "/about", label: "Studio", n: "03" },
  { to: "/contact", label: "Contact", n: "04" },
] as const;

export function Nav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-6"
      }`}
    >
      <div
        className={`mx-auto flex max-w-[1600px] items-center justify-between px-6 transition-all duration-500 md:px-10 ${
          scrolled ? "" : ""
        }`}
      >
        <Link
          to="/"
          data-cursor="hover"
          className="flex items-baseline gap-2 font-display text-2xl leading-none tracking-tight text-cream"
        >
          <span>Shahan</span>
          <span className="text-acid">.</span>
          <span className="text-xs font-sans uppercase tracking-[0.3em] text-muted-foreground">K</span>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-cream/15 bg-ink/40 px-2 py-2 backdrop-blur-md md:flex">
          {LINKS.map((l) => {
            const active = l.to === "/" ? pathname === "/" : pathname.startsWith(l.to);
            return (
              <Link
                key={l.to}
                to={l.to}
                data-cursor="hover"
                className={`group relative flex items-center gap-2 rounded-full px-4 py-2 text-xs uppercase tracking-[0.18em] transition-colors ${
                  active ? "text-ink" : "text-cream/70 hover:text-cream"
                }`}
              >
                {active && (
                  <span className="absolute inset-0 -z-10 rounded-full bg-acid" />
                )}
                <span className="font-mono text-[10px] opacity-60">{l.n}</span>
                <span>{l.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-acid animate-pulse" />
          <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Available · 2026
          </span>
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          className="flex flex-col items-end gap-1.5 md:hidden"
          aria-label="Menu"
        >
          <span className={`h-px w-7 bg-cream transition ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-px w-5 bg-cream transition ${open ? "opacity-0" : ""}`} />
          <span className={`h-px w-7 bg-cream transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-40 origin-top bg-ink transition-transform duration-500 md:hidden ${
          open ? "scale-y-100" : "scale-y-0"
        }`}
      >
        <div className="flex h-full flex-col justify-center gap-6 px-8">
          {LINKS.map((l, i) => (
            <Link
              key={l.to}
              to={l.to}
              className="flex items-baseline gap-4 font-display text-5xl text-cream"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <span className="font-sans text-xs text-muted-foreground">{l.n}</span>
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
