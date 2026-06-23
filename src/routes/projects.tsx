import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import work1 from "../assets/work-1.jpg";
import work2 from "../assets/work-2.jpg";
import work3 from "../assets/work-3.jpg";
import work4 from "../assets/work-4.jpg";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Work — cophycode." },
      { name: "description", content: "Selected websites, brands and growth work shipped by cophycode. for small businesses, startups and creators." },
      { property: "og:title", content: "Work — cophycode." },
      { property: "og:description", content: "Selected work 2024–now." },
    ],
  }),
  component: ProjectsPage,
});

type Project = {
  id: string; n: string; title: string; client: string; year: string;
  tag: "Website" | "Branding" | "SEO" | "Graphic";
  img: string;
};

const PROJECTS: Project[] = [
  { id: "verra",     n: "01", title: "Verra Studio",        client: "Verra Co.",         year: "2025", tag: "Website",  img: work1 },
  { id: "northbean", n: "02", title: "Northbean Coffee",    client: "Northbean Roasters",year: "2025", tag: "Website",  img: work2 },
  { id: "lumen",     n: "03", title: "Lumen Wellness",      client: "Lumen Labs",        year: "2024", tag: "Branding", img: work3 },
  { id: "helio",     n: "04", title: "Helio Magazine CMS",  client: "Helio Press",       year: "2024", tag: "Website",  img: work4 },
  { id: "field",     n: "05", title: "Field Notes Identity",client: "Field Studio",      year: "2024", tag: "Branding", img: work1 },
  { id: "noor",      n: "06", title: "Noor Boutique SEO",   client: "Noor Hospitality",  year: "2025", tag: "SEO",      img: work3 },
  { id: "campus",    n: "07", title: "Campus Fest Posters", client: "Student Council",   year: "2024", tag: "Graphic",  img: work2 },
  { id: "atlas",     n: "08", title: "Atlas Studio Brand",  client: "Atlas Studio",      year: "2025", tag: "Branding", img: work4 },
];

const FILTERS = ["All", "Website", "Branding", "SEO", "Graphic"] as const;

function ProjectsPage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const gridRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);

  const visible = PROJECTS.filter((p) => filter === "All" || p.tag === filter);

  useEffect(() => {
    if (!titleRef.current) return;
    let cleanup: (() => void) | undefined;
    (async () => {
      const gsapMod = await import("gsap");
      const gsap = gsapMod.gsap ?? gsapMod.default;
      const ctx = gsap.context(() => {
        gsap.fromTo(
          "[data-letter]",
          { yPercent: 110, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 1.1, ease: "expo.out", stagger: 0.04 },
        );
      });
      cleanup = () => ctx.revert();
    })();
    return () => cleanup?.();
  }, []);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    let cleanup: (() => void) | undefined;
    (async () => {
      const gsapMod = await import("gsap");
      const flipMod = await import("gsap/Flip");
      const gsap = gsapMod.gsap ?? gsapMod.default;
      const Flip = flipMod.Flip ?? flipMod.default;
      gsap.registerPlugin(Flip);
      const items = grid.querySelectorAll<HTMLElement>("[data-item]");
      const state = Flip.getState(items);
      Flip.from(state, {
        duration: 0.8,
        ease: "expo.out",
        stagger: 0.04,
        absolute: true,
        scale: true,
      });
    })();
    return () => cleanup?.();
  }, [filter]);

  const title = "Selected Work";
  return (
    <div className="bg-background pb-32 pt-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
          ( Index · {String(visible.length).padStart(2, "0")} projects )
        </p>
        <h1
          ref={titleRef}
          className="mt-6 font-display text-[clamp(3.5rem,12vw,12rem)] leading-[0.85] text-cream"
        >
          {title.split("").map((ch, i) => (
            <span key={i} className="inline-block overflow-hidden align-bottom">
              <span data-letter className="inline-block">
                {ch === " " ? "\u00a0" : ch}
              </span>
            </span>
          ))}
        </h1>

        <div className="mt-12 flex flex-wrap items-center gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              data-cursor="hover"
              className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.2em] transition-all ${
                filter === f
                  ? "border-acid bg-acid text-ink"
                  : "border-cream/20 text-cream/70 hover:border-cream"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div ref={gridRef} className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((p, i) => (
            <article
              key={p.id}
              data-item
              data-cursor="view"
              data-cursor-text="Open"
              className={`group relative overflow-hidden rounded-sm border border-border bg-card ${
                i % 5 === 0 ? "lg:col-span-2 lg:row-span-2" : ""
              }`}
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/0 to-ink/0" />
              </div>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-acid">
                    {p.tag} · {p.year}
                  </p>
                  <h3 className="mt-2 font-display text-3xl text-cream md:text-4xl">{p.title}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">{p.client}</p>
                </div>
                <span className="font-mono text-xs text-cream/60">{p.n}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
