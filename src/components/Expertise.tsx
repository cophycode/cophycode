import { useEffect, useRef } from "react";

const SERVICES = [
  {
    n: "01",
    title: "Web Design & Dev",
    text: "Fast, modern websites that load in a blink and convert visitors into customers. Built on production-grade stacks.",
    tags: ["React", "Next.js", "CMS", "Speed"],
  },
  {
    n: "02",
    title: "Branding & Identity",
    text: "Logos, visual systems and brand guidelines that make small teams look like industry leaders.",
    tags: ["Logo", "System", "Guidelines"],
  },
  {
    n: "03",
    title: "Graphic Design",
    text: "Social creatives, pitch decks, packaging and print — the everyday visual layer of your brand.",
    tags: ["Social", "Print", "Decks"],
  },
  {
    n: "04",
    title: "SEO — Basic & Technical",
    text: "On-page, technical and content SEO foundations so people actually find what you built.",
    tags: ["On-page", "Technical", "Audit"],
  },
  {
    n: "05",
    title: "Digital Marketing",
    text: "Lean marketing support — campaigns, copy, ads setup and content systems that compound.",
    tags: ["Ads", "Content", "Email"],
  },
  {
    n: "06",
    title: "Maintenance & Growth",
    text: "Ongoing iteration, A/B tests and performance work to keep your site shipping results month over month.",
    tags: ["Care", "A/B", "Analytics"],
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
    <section ref={ref} id="services" className="relative bg-ink py-24 md:py-36">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">( Services )</p>
            <h2 className="mt-4 font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.95] text-cream">
              What we <em className="text-acid italic">do best</em>
            </h2>
          </div>
          <span className="hidden text-sm text-muted-foreground md:block">
            Six lean offerings · One studio
          </span>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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
                <h3 className="font-display text-3xl text-cream md:text-4xl">{s.title}</h3>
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
