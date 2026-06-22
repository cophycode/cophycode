import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import portrait from "../assets/portrait.jpg";
import { Reveal } from "../components/Reveal";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Studio — Shahan K" },
      { name: "description", content: "About Shahan K — independent graphic designer based in Kerala, India. Practice, process and philosophy." },
      { property: "og:title", content: "Studio — Shahan K" },
      { property: "og:description", content: "Practice, process and philosophy." },
    ],
  }),
  component: About,
});

const STATS = [
  { v: 42, label: "Projects shipped" },
  { v: 18, label: "Studios trusted" },
  { v: 7, label: "Years independent" },
  { v: 3, label: "Awards collected" },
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
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">( About · 003 )</p>
        <h1 className="mt-6 font-display text-[clamp(3rem,11vw,11rem)] leading-[0.88] text-cream">
          A designer who <em className="italic text-acid">reads the brief</em> twice.
        </h1>

        <div className="mt-20 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="relative overflow-hidden rounded-sm border border-border">
              <img
                src={portrait}
                alt="Shahan K portrait"
                loading="lazy"
                className="aspect-[3/4] w-full object-cover grayscale"
              />
              <div className="absolute bottom-3 left-3 text-[10px] uppercase tracking-[0.3em] text-cream/80">
                Shahan K · 1996
              </div>
            </div>
          </div>

          <div className="space-y-6 text-lg leading-relaxed text-cream/85 md:col-span-7">
            <Reveal>
              <p>
                I&rsquo;m an independent graphic designer based in Kerala, India.
                I work with founders, editors and small teams on brand systems,
                printed matter and the slow craft of typography.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p>
                My practice sits between the analogue and the algorithmic. I
                still draw with mechanical pencils. I also prompt image models
                like a director casts a film. The tool is never the point.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p>
                When the studio is quiet I make zines, run printmaking
                workshops, and write occasionally about the discipline of
                paying attention.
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
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">( Process )</p>
        <h2 className="mt-4 font-display text-[clamp(2.5rem,6vw,5rem)] text-cream">
          Four <em className="italic text-acid">slow</em> steps
        </h2>
        <ol className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { n: "01", t: "Listen", d: "We talk. I ask uncomfortable questions about the audience and the ambition." },
            { n: "02", t: "Sketch", d: "Reference, paper, broad strokes. Before any pixel touches a screen." },
            { n: "03", t: "Refine", d: "Iterate in tight loops. Bring the team in. Defend every decision." },
            { n: "04", t: "Ship", d: "Hand-off with guidelines, source files and rollout support." },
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
