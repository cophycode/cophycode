import { useEffect, useRef } from "react";

const QUOTES = [
  { q: "Shahan reads briefs like a novelist. The work comes back richer than expected.", a: "Aanya R.", r: "Founder, Lumen" },
  { q: "Rare to find someone who can move between typography and motion this cleanly.", a: "Mark D.", r: "ECD, Helio" },
  { q: "Calm under deadline. Honest in the work. We'll keep coming back.", a: "Ishita P.", r: "Editor, Hebsene" },
  { q: "Made our brand feel inevitable. That's the highest compliment.", a: "Jonas V.", r: "Co-founder, Field" },
  { q: "Generous, precise, and unusually opinionated. The work is better for it.", a: "Priya M.", r: "Curator" },
];

export function Testimonials() {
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
        const cards = root.querySelectorAll<HTMLElement>("[data-quote]");
        cards.forEach((c, i) => {
          gsap.to(c, {
            y: i % 2 ? 60 : -60,
            rotate: i % 2 ? -3 : 3,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          });
        });
      });
      cleanup = () => ctx.revert();
    })();
    return () => cleanup?.();
  }, []);

  return (
    <section ref={ref} className="relative overflow-hidden bg-ink py-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
          ( Kind words )
        </p>
        <h2 className="mt-4 font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.95] text-cream">
          From the <em className="italic text-acid">desks of</em>
        </h2>

        <div className="mt-20 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {QUOTES.map((q, i) => (
            <figure
              key={i}
              data-quote
              data-cursor="hover"
              className="group relative flex h-full flex-col justify-between rounded-sm border border-border bg-card p-8 transition-all duration-500 hover:border-acid"
              style={{ minHeight: 260 }}
            >
              <blockquote className="font-display text-2xl leading-snug text-cream">
                &ldquo;{q.q}&rdquo;
              </blockquote>
              <figcaption className="mt-8 flex items-center justify-between border-t border-border pt-5 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                <span className="text-cream">{q.a}</span>
                <span>{q.r}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
