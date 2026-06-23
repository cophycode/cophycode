import { useEffect, useRef } from "react";

const REASONS = [
  { n: "01", t: "Lean, not corporate", d: "Direct line to the people doing the work. No account managers, no friction." },
  { n: "02", t: "Premium craft", d: "Agency-grade design and engineering — at indie-studio prices." },
  { n: "03", t: "Speed without shortcuts", d: "Most websites ship in 7–14 days. Built right, not just built fast." },
  { n: "04", t: "Built to grow", d: "SEO, analytics and content systems baked in from day one." },
  { n: "05", t: "Honest pricing", d: "Clear packages, fixed scope, no surprise invoices." },
  { n: "06", t: "Long-term partner", d: "Most clients stay on for monthly care. We grow when you grow." },
];

export function WhyUs() {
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
        gsap.fromTo(
          root.querySelectorAll<HTMLElement>("[data-reason]"),
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "expo.out",
            stagger: 0.06,
            scrollTrigger: { trigger: root, start: "top 78%" },
          },
        );
      });
      cleanup = () => ctx.revert();
    })();
    return () => cleanup?.();
  }, []);

  return (
    <section ref={ref} className="relative border-y border-border bg-ink py-32 md:py-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">( Why cophycode )</p>
        <h2 className="mt-4 font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.95] text-cream">
          Six reasons <em className="italic text-acid">clients stay</em>
        </h2>

        <div className="mt-20 grid gap-px overflow-hidden rounded-sm border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((r) => (
            <div
              key={r.n}
              data-reason
              className="group relative flex flex-col gap-6 bg-ink p-8 transition-colors duration-500 hover:bg-card md:p-10"
            >
              <span className="font-mono text-xs text-muted-foreground">{r.n}</span>
              <h3 className="font-display text-3xl text-cream md:text-4xl">
                {r.t}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{r.d}</p>
              <span className="mt-2 h-px w-10 bg-acid transition-all duration-500 group-hover:w-24" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
