import { createFileRoute, Link } from "@tanstack/react-router";
import {
  useProjects,
  useServices,
  useTestimonials,
  usePackages,
} from "../../lib/cms";

export const Route = createFileRoute("/admin/")({
  component: AdminHome,
});

function AdminHome() {
  const p = useProjects();
  const s = useServices();
  const t = useTestimonials();
  const k = usePackages();

  const cards = [
    { to: "/admin/projects", label: "Projects", count: p.data?.length ?? 0 },
    { to: "/admin/services", label: "Services", count: s.data?.length ?? 0 },
    { to: "/admin/packages", label: "Packages", count: k.data?.length ?? 0 },
    { to: "/admin/testimonials", label: "Testimonials", count: t.data?.length ?? 0 },
  ];

  return (
    <div>
      <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">( Overview )</p>
      <h1 className="mt-3 font-display text-4xl text-cream md:text-5xl">Dashboard</h1>
      <p className="mt-3 max-w-xl text-sm text-muted-foreground">
        Manage all content rendered on the public site. Changes go live immediately.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {cards.map((c) => (
          <Link
            key={c.to}
            to={c.to}
            className="group flex items-end justify-between rounded-sm border border-cream/10 bg-card p-6 transition-colors hover:border-acid"
          >
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                {c.label}
              </p>
              <p className="mt-3 font-display text-5xl text-cream">{c.count}</p>
            </div>
            <span className="font-display text-2xl text-cream/40 transition-colors group-hover:text-acid">
              →
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
