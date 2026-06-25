import { useEffect, useRef } from "react";
import { useTestimonials } from "../lib/cms";

export function Testimonials() {
  const ref = useRef<HTMLElement | null>(null);
  const { data: quotes = [] } = useTestimonials();

  useEffect(() => {
    const root = ref.current;
    if (!root || quotes.length === 0) return;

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
            scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: 1 },
          });
        });
      });
      cleanup = () => ctx.revert();
    })();
    return () => cleanup?.();
  }, [quotes.length]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-ink py-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">( Clients )</p>
        <h2 className="mt-4 font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.95] text-cream">
          Words from <em className="italic text-acid">the people we built for</em>
        </h2>

        <div className="mt-20 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {quotes.map((q) => (
            <figure
              key={q.id}
              data-quote
              data-cursor="hover"
              className="group relative flex h-full flex-col justify-between rounded-sm border border-border bg-card p-8 transition-all duration-500 hover:border-acid"
              style={{ minHeight: 260 }}
            >
              <blockquote className="font-display text-2xl leading-snug text-cream">
                &ldquo;{q.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-8 flex items-center justify-between border-t border-border pt-5 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                <span className="text-cream">{q.author}</span>
                <span>{q.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
