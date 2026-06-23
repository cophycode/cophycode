import { useEffect, useRef } from "react";

const STEPS = [
  { n: "01", title: "Discover", text: "We start with a deep-dive call. Goals, audience, competition, technical constraints — written into a clear brief." },
  { n: "02", title: "Design", text: "Moodboards, wireframes, then high-fidelity design in your brand system. Every screen reviewed together." },
  { n: "03", title: "Build", text: "Production-grade development. Fast, accessible, responsive, SEO-ready and integrated with your tools." },
  { n: "04", title: "Grow", text: "Launch, measure, iterate. Analytics, SEO and content systems that compound month over month." },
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
          scrollTrigger: { trigger: root, start: "top 30%", end: "bottom 70%", scrub: 0.5 },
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
    <section ref={ref} id="process" className="relative bg-background py-32 md:py-44">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">( Process )</p>
        <h2 className="mt-4 font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.95] text-cream">
          Four steps. <em className="italic text-acid">One outcome.</em>
        </h2>

        <div className="relative mt-20 grid grid-cols-12 gap-6">
          <div className="relative col-span-2 hidden md:block">
            <div className="absolute left-2 top-0 h-full w-px bg-border" />
            <div data-progress className="absolute left-2 top-0 h-full w-px origin-top scale-y-0 bg-acid" />
          </div>

          <ol className="col-span-12 space-y-16 md:col-span-10">
            {STEPS.map((c) => (
              <li key={c.n} data-chapter className="grid grid-cols-12 gap-6">
                <div className="col-span-12 md:col-span-3">
                  <p className="font-mono text-xs text-muted-foreground">{c.n}</p>
                  <p className="mt-2 font-display text-5xl text-acid">{c.title}</p>
                </div>
                <div className="col-span-12 md:col-span-9">
                  <h3 className="font-display text-3xl text-cream md:text-4xl">
                    Phase {c.n}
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
