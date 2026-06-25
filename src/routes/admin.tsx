import { createFileRoute, Outlet, Link, useRouter, useRouterState } from "@tanstack/react-router";
import { useAdminSession, adminSignOut, ADMIN_EMAIL } from "../lib/cms";
import { useEffect } from "react";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin — cophycode." },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: AdminLayout,
});

const NAV: { to: string; label: string; exact?: boolean }[] = [
  { to: "/admin", label: "Overview", exact: true },
  { to: "/admin/projects", label: "Projects" },
  { to: "/admin/services", label: "Services" },
  { to: "/admin/packages", label: "Packages" },
  { to: "/admin/testimonials", label: "Testimonials" },
];

function AdminLayout() {
  const session = useAdminSession();
  const router = useRouter();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isLogin = pathname === "/admin/login";

  useEffect(() => {
    if (session.loading) return;
    if (!session.isAdmin && !isLogin) {
      router.navigate({ to: "/admin/login" });
    }
    if (session.isAdmin && isLogin) {
      router.navigate({ to: "/admin" });
    }
  }, [session, isLogin, router]);

  if (isLogin) {
    return (
      <div className="min-h-screen bg-ink text-cream">
        <Outlet />
      </div>
    );
  }

  if (session.loading || !session.isAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ink text-cream/60">
        <p className="text-xs uppercase tracking-[0.3em]">Checking access…</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ink text-cream">
      <header className="border-b border-cream/10">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-6 py-5 md:px-10">
          <Link to="/" className="flex items-baseline gap-1 font-display text-xl">
            <span>cophycode</span>
            <span className="text-acid">.</span>
            <span className="ml-3 text-xs font-sans uppercase tracking-[0.3em] text-muted-foreground">
              Admin
            </span>
          </Link>
          <div className="flex items-center gap-4 text-xs">
            <span className="hidden text-muted-foreground sm:inline">{session.email}</span>
            <Link
              to="/"
              className="rounded-full border border-cream/20 px-3 py-1.5 uppercase tracking-[0.2em] text-cream/70 hover:border-cream"
            >
              View site
            </Link>
            <button
              onClick={async () => {
                await adminSignOut();
                router.navigate({ to: "/admin/login" });
              }}
              className="rounded-full bg-acid px-3 py-1.5 uppercase tracking-[0.2em] text-ink"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1400px] gap-8 px-6 py-10 md:grid-cols-[220px_1fr] md:px-10">
        <nav className="flex flex-row gap-2 overflow-x-auto md:flex-col">
          {NAV.map((l) => {
            const active = l.exact ? pathname === l.to : pathname.startsWith(l.to);
            return (
              <Link
                key={l.to}
                to={l.to as "/admin"}
                className={`whitespace-nowrap rounded-sm border px-4 py-2.5 text-xs uppercase tracking-[0.2em] transition-colors ${
                  active
                    ? "border-acid bg-acid text-ink"
                    : "border-cream/10 text-cream/70 hover:border-cream/40 hover:text-cream"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
          <p className="mt-4 hidden text-[10px] uppercase tracking-[0.25em] text-muted-foreground md:block">
            Logged in as<br />
            <span className="text-cream/80">{session.email}</span>
            <br />
            <span className="text-cream/40">admin = {ADMIN_EMAIL}</span>
          </p>
        </nav>
        <main className="min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
