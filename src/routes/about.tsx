import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { Reveal } from "../components/Reveal";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Studio — cophycode." },
      { name: "description", content: "About cophycode. — a lean creative & digital marketing agency helping small businesses and creators build premium digital brands." },
      { property: "og:title", content: "Studio — cophycode." },
      { property: "og:description", content: "Lean studio. Premium standards. Built to help small brands grow." },
    ],
  }),
  component: About,
});

const STATS = [
  { v: 38, label: "Websites shipped" },
  { v: 24, label: "Brands launched" },
  { v: 96, label: "Avg. PageSpeed" },
  { v: 7, label: "Day avg. delivery" },
];

function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let cleanup: (() => void) | undefined;
    (async () => {
      const gsapMod = await import("gsap");
      const stMod = await import("gsap/ScrollTrigger");
      const gsap = gsapMod.gsap ?? gsapMod.default;
      const ScrollTrigger = stMod.ScrollTrigger ?? stMod.default;
      gsap.registerPlugin(ScrollTrigger);
      const obj = { v: 0 };
      const ctx = gsap.context(() => {
        gsap.to(obj, {
          v: to,
          duration: 1.8,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
          onUpdate: () => (el.textContent = String(Math.floor(obj.v))),
        });
      });
      cleanup = () => ctx.revert();
    })();
    return () => cleanup?.();
  }, [to]);
  return <span ref={ref}>0</span>;
}

function About() {
  return (
    <div className="bg-background pb-32 pt-32">
      <section className="mx-auto max-w-[1600px] px-6 md:px-10">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">( About · 03 )</p>
        <h1 className="mt-6 font-display text-[clamp(3rem,11vw,11rem)] leading-[0.88] text-cream">
          A studio that <em className="italic text-acid">ships</em>.
        </h1>

        <div className="mt-20 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="relative aspect-[3/4] overflow-hidden rounded-sm border border-border bg-card">
              <div className="absolute inset-0 mesh-gradient opacity-80" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-display text-[18vw] leading-none text-cream md:text-[10vw]">
                  cc<span className="text-acid">.</span>
                </span>
              </div>
              <div className="absolute bottom-3 left-3 text-[10px] uppercase tracking-[0.3em] text-cream/80">
                cophycode · est. 2025
              </div>
            </div>
          </div>

          <div className="space-y-6 text-lg leading-relaxed text-cream/85 md:col-span-7">
            <Reveal>
              <p>
                <span className="text-cream">cophycode.</span> is a lean creative
                &amp; digital marketing agency. We help small businesses,
                creators and student-led brands look as good online as the
                companies they admire.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p>
                We&rsquo;re built around three jobs: <em className="text-acid">design</em>{" "}
                that earns trust, <em className="text-acid">development</em> that
                actually performs, and <em className="text-acid">growth</em> that
                compounds — SEO, content, and the boring-but-vital marketing
                stack.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p>
                No bloated retainers, no 12-person meetings. Direct line to the
                people doing the work — and a clear price before we start.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="mt-32 border-y border-border bg-ink py-20">
        <div className="mx-auto grid max-w-[1600px] grid-cols-2 gap-10 px-6 md:grid-cols-4 md:px-10">
          {STATS.map((s) => (
            <div key={s.label}>
              <p className="font-display text-7xl text-acid md:text-8xl">
                <CountUp to={s.v} />
              </p>
              <p className="mt-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-32 max-w-[1600px] px-6 md:px-10">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">( Who we work with )</p>
        <h2 className="mt-4 font-display text-[clamp(2.5rem,6vw,5rem)] text-cream">
          Built for <em className="italic text-acid">small &amp; ambitious</em>
        </h2>
        <ol className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { n: "01", t: "Small businesses", d: "Local shops, salons, restaurants, studios — getting online with confidence." },
            { n: "02", t: "Startups", d: "Pre-seed to Series A teams that need a landing page, brand or full marketing site." },
            { n: "03", t: "Creators", d: "Personal brands, coaches and authors who need a serious online home." },
            { n: "04", t: "Student-led orgs", d: "Clubs, fests and campus startups that punch above their weight." },
          ].map((s) => (
            <Reveal key={s.n} className="rounded-sm border border-border bg-card p-6">
              <p className="font-mono text-xs text-muted-foreground">{s.n}</p>
              <h3 className="mt-3 font-display text-3xl text-cream">{s.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
            </Reveal>
          ))}
        </ol>
      </section>
    </div>
  );
}
