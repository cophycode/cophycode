import { useEffect, useRef } from "react";
import work1 from "../assets/work-1.jpg";
import work2 from "../assets/work-2.jpg";
import work3 from "../assets/work-3.jpg";
import work4 from "../assets/work-4.jpg";

const PROJECTS = [
  { n: "01", title: "Lumen", tag: "Brand Identity", year: "2025", img: work1, color: "#d4ff3a" },
  { n: "02", title: "Helio Press", tag: "Editorial · Print", year: "2024", img: work2, color: "#f5f1ea" },
  { n: "03", title: "Flunr", tag: "Type · Poster", year: "2024", img: work3, color: "#d4ff3a" },
  { n: "04", title: "Hebsene", tag: "Magazine Design", year: "2023", img: work4, color: "#f5f1ea" },
];

export function FeaturedWork() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const wrapRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cleanup: (() => void) | undefined;
    (async () => {
      const gsapMod = await import("gsap");
      const stMod = await import("gsap/ScrollTrigger");
      const gsap = gsapMod.gsap ?? gsapMod.default;
      const ScrollTrigger = stMod.ScrollTrigger ?? stMod.default;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        const mm = gsap.matchMedia();
        mm.add("(min-width: 768px)", () => {
          const distance = () => track.scrollWidth - window.innerWidth + 80;
          gsap.to(track, {
            x: () => -distance(),
            ease: "none",
            scrollTrigger: {
              trigger: wrap,
              start: "top top",
              end: () => `+=${distance()}`,
              scrub: 1,
              pin: true,
              invalidateOnRefresh: true,
              anticipatePin: 1,
            },
          });
        });
      });
      cleanup = () => ctx.revert();
    })();
    return () => cleanup?.();
  }, []);

  return (
    <section id="featured" ref={wrapRef} className="relative overflow-hidden bg-ink py-24">
      <div className="mx-auto mb-12 flex max-w-[1600px] items-end justify-between px-6 md:px-10">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
            ( Selected · 2023—2025 )
          </p>
          <h2 className="mt-4 font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.95] text-cream">
            Featured <em className="italic text-acid">work</em>
          </h2>
        </div>
        <p className="hidden max-w-xs text-sm text-muted-foreground md:block">
          A drift through the last twelve months. Drag, scroll, or click any
          piece to open the case study.
        </p>
      </div>

      <div
        ref={trackRef}
        className="flex w-max gap-6 px-6 will-change-transform md:gap-10 md:px-10"
      >
        {PROJECTS.map((p, i) => (
          <article
            key={p.n}
            data-cursor="view"
            data-cursor-text="View"
            className={`group relative shrink-0 overflow-hidden rounded-sm border border-border bg-card transition-transform duration-700 ${
              i % 2 === 0 ? "translate-y-0" : "md:translate-y-12"
            }`}
            style={{ width: "clamp(280px, 42vw, 560px)" }}
          >
            <div className="relative aspect-[3/4] overflow-hidden">
              <img
                src={p.img}
                alt={p.title}
                loading="lazy"
                width={1280}
                height={1600}
                className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-40" />
              <div className="absolute left-5 top-5 flex items-center gap-2">
                <span className="font-mono text-xs text-cream/70">{p.n} /</span>
                <span className="text-xs uppercase tracking-[0.2em] text-cream/70">
                  {p.year}
                </span>
              </div>
            </div>
            <div className="flex items-end justify-between gap-4 p-5">
              <div>
                <h3 className="font-display text-3xl text-cream md:text-4xl">
                  {p.title}
                </h3>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {p.tag}
                </p>
              </div>
              <span
                className="flex h-12 w-12 items-center justify-center rounded-full border border-cream/20 text-cream transition-all group-hover:border-acid group-hover:bg-acid group-hover:text-ink"
              >
                →
              </span>
            </div>
          </article>
        ))}

        {/* End card */}
        <article
          className="flex shrink-0 flex-col justify-between rounded-sm border border-dashed border-cream/30 p-8"
          style={{ width: "clamp(260px, 30vw, 420px)" }}
        >
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
            ( End of reel )
          </p>
          <div>
            <h3 className="font-display text-4xl text-cream">
              See <em className="text-acid">everything</em> →
            </h3>
            <p className="mt-3 text-sm text-muted-foreground">
              Full archive of 40+ projects in the work index.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
