import { useEffect, useRef } from "react";

const WORDS = ["Brand", "Editorial", "Motion", "Type", "Prompt", "Image"];

export function Identity() {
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
        const words = root.querySelectorAll<HTMLElement>("[data-id-word]");
        gsap.fromTo(
          words,
          { xPercent: (i) => (i % 2 ? -100 : 100), opacity: 0, skewX: 12 },
          {
            xPercent: 0,
            opacity: 1,
            skewX: 0,
            ease: "expo.out",
            duration: 1.4,
            stagger: 0.06,
            scrollTrigger: { trigger: root, start: "top 70%" },
          },
        );

        // particles
        const dots = root.querySelectorAll<HTMLElement>("[data-dot]");
        dots.forEach((d, i) => {
          gsap.to(d, {
            y: gsap.utils.random(-40, 40),
            x: gsap.utils.random(-30, 30),
            duration: gsap.utils.random(4, 8),
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            delay: i * 0.1,
          });
        });
      });
      cleanup = () => ctx.revert();
    })();
    return () => cleanup?.();
  }, []);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-background py-32 md:py-48"
    >
      {/* particles */}
      <div className="pointer-events-none absolute inset-0">
        {Array.from({ length: 24 }).map((_, i) => (
          <span
            key={i}
            data-dot
            className="absolute h-1 w-1 rounded-full bg-acid/40"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 100}%`,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-[1600px] px-6 md:px-10">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
          ( Identity )
        </p>

        <div className="mt-10 space-y-1 font-display text-[clamp(3rem,12vw,12rem)] leading-[0.85] text-cream">
          {WORDS.map((w, i) => (
            <div key={w} className="overflow-hidden">
              <div
                data-id-word
                className={`inline-block ${i % 2 ? "italic text-acid" : ""}`}
                style={{ paddingLeft: `${(i % 3) * 6}%` }}
              >
                {w} <span className="text-muted-foreground">—</span>{" "}
                <span className="text-cream/40">{String(i + 1).padStart(2, "0")}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-12">
          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground md:col-span-3">
            Manifesto
          </p>
          <p className="font-display text-2xl leading-snug text-cream md:col-span-9 md:text-4xl">
            Design is the discipline of paying attention. Every glyph, every
            margin, every silent millisecond &mdash; <em className="text-acid">on purpose</em>.
          </p>
        </div>
      </div>
    </section>
  );
}
