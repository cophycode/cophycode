import { useEffect, useRef } from "react";

const CHAPTERS = [
  { year: "2018", title: "First print", text: "Self-publishing zines from a borrowed Risograph in Kochi." },
  { year: "2020", title: "Studio life", text: "In-house at a boutique branding studio. Learned the discipline of the grid." },
  { year: "2022", title: "Independent", text: "Started taking commissions full-time. Editorial, music, hospitality." },
  { year: "2024", title: "Prompt design", text: "Began directing image models as a craft, not a shortcut." },
  { year: "2025", title: "New room", text: "Opening a small studio for two — books, motion, identity." },
];

export function Timeline() {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cleanup: (() => void) | undefined;
    (async () => {
      const gsapMod = await import("gsap");
      const stMod = await import("gsap/ScrollTrigger");
      const gsap = gsapMod.gsap ?? gsapMod.default;
      const ScrollTrigger = stMod.ScrollTrigger ?? stMod.default;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        gsap.to("[data-progress]", {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top",
          scrollTrigger: {
            trigger: root,
            start: "top 30%",
            end: "bottom 70%",
            scrub: 0.5,
          },
        });

        const items = root.querySelectorAll<HTMLElement>("[data-chapter]");
        items.forEach((it) => {
          gsap.fromTo(
            it,
            { x: -40, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 1,
              ease: "expo.out",
              scrollTrigger: { trigger: it, start: "top 80%" },
            },
          );
        });
      });
      cleanup = () => ctx.revert();
    })();
    return () => cleanup?.();
  }, []);

  return (
    <section ref={ref} className="relative bg-background py-32 md:py-44">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
          ( Timeline )
        </p>
        <h2 className="mt-4 font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.95] text-cream">
          Eight years, <em className="italic text-acid">one obsession</em>
        </h2>

        <div className="relative mt-20 grid grid-cols-12 gap-6">
          {/* progress line */}
          <div className="relative col-span-2 hidden md:block">
            <div className="absolute left-2 top-0 h-full w-px bg-border" />
            <div
              data-progress
              className="absolute left-2 top-0 h-full w-px origin-top scale-y-0 bg-acid"
            />
          </div>

          <ol className="col-span-12 space-y-16 md:col-span-10">
            {CHAPTERS.map((c, i) => (
              <li key={c.year} data-chapter className="grid grid-cols-12 gap-6">
                <div className="col-span-12 md:col-span-3">
                  <p className="font-mono text-xs text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <p className="mt-2 font-display text-5xl text-acid">{c.year}</p>
                </div>
                <div className="col-span-12 md:col-span-9">
                  <h3 className="font-display text-3xl text-cream md:text-4xl">
                    {c.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
                    {c.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
