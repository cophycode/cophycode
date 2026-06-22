import { useEffect, useRef } from "react";

const SERVICES = [
  {
    n: "01",
    title: "Brand Identity",
    text: "Logomarks, visual systems, brand guidelines and rollout. Built for longevity.",
    tags: ["Logo", "System", "Guidelines"],
  },
  {
    n: "02",
    title: "Editorial Design",
    text: "Magazines, books and long-form layouts. Typography that earns the page.",
    tags: ["Print", "Layout", "Type"],
  },
  {
    n: "03",
    title: "Motion / Reels",
    text: "Brand motion kits, title sequences and social reels. Animation with intent.",
    tags: ["GSAP", "AfterFX", "Reels"],
  },
  {
    n: "04",
    title: "Prompt Direction",
    text: "Generative image direction, model prompting and curation for campaigns.",
    tags: ["AI", "Curation", "Image"],
  },
];

export function Expertise() {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    let cleanup: (() => void) | undefined;
    (async () => {
      const gsapMod = await import("gsap");
      const stMod = await import("gsap/ScrollTrigger");
      const gsap = gsapMod.gsap ?? gsapMod.default;
      const ScrollTrigger = stMod.ScrollTrigger ?? stMod.default;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        const cards = root.querySelectorAll<HTMLElement>("[data-card]");
        gsap.fromTo(
          cards,
          { y: 60, opacity: 0, rotate: 2 },
          {
            y: 0,
            opacity: 1,
            rotate: 0,
            duration: 1.1,
            ease: "expo.out",
            stagger: 0.08,
            scrollTrigger: { trigger: root, start: "top 75%" },
          },
        );

        // 3D tilt on each card
        cards.forEach((card) => {
          const onMove = (e: MouseEvent) => {
            const r = card.getBoundingClientRect();
            const rx = ((e.clientY - r.top) / r.height - 0.5) * -10;
            const ry = ((e.clientX - r.left) / r.width - 0.5) * 12;
            gsap.to(card, {
              rotateX: rx,
              rotateY: ry,
              duration: 0.6,
              ease: "power2.out",
              transformPerspective: 900,
            });
          };
          const onLeave = () =>
            gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.8, ease: "expo.out" });
          card.addEventListener("mousemove", onMove);
          card.addEventListener("mouseleave", onLeave);
        });
      });
      cleanup = () => ctx.revert();
    })();
    return () => cleanup?.();
  }, []);

  return (
    <section ref={ref} className="relative bg-ink py-24 md:py-36">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
              ( Practice )
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.95] text-cream">
              Four ways <em className="text-acid italic">we work</em>
            </h2>
          </div>
          <span className="hidden text-sm text-muted-foreground md:block">
            Available Q1 — Q2 2026
          </span>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {SERVICES.map((s) => (
            <article
              key={s.n}
              data-card
              data-cursor="hover"
              className="group relative flex min-h-[320px] flex-col justify-between overflow-hidden rounded-sm border border-border bg-card p-8 transition-colors duration-500 hover:border-acid"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100 mesh-gradient" />

              <div className="flex items-start justify-between">
                <span className="font-mono text-xs text-muted-foreground">{s.n}</span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream transition-all duration-500 group-hover:border-acid group-hover:bg-acid group-hover:text-ink">
                  →
                </span>
              </div>

              <div>
                <h3 className="font-display text-4xl text-cream md:text-5xl">
                  {s.title}
                </h3>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
                  {s.text}
                </p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-border px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-cream/70"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
