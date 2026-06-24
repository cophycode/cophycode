import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { MagneticButton } from "./MagneticButton";
import { useCompanyStore } from "../lib/store";

export function Hero() {
  const { details } = useCompanyStore();
  const rootRef = useRef<HTMLElement | null>(null);
  const headlineRef = useRef<HTMLDivElement | null>(null);
  const orbRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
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
        const fragments = root.querySelectorAll<HTMLElement>("[data-frag]");
        gsap.fromTo(
          fragments,
          { yPercent: 110, opacity: 0, rotateX: -40 },
          {
            yPercent: 0,
            opacity: 1,
            rotateX: 0,
            duration: 1.4,
            ease: "expo.out",
            stagger: 0.08,
            delay: 0.15,
          },
        );
        gsap.fromTo(
          "[data-hero-meta]",
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, ease: "expo.out", delay: 1, stagger: 0.08 },
        );
        gsap.fromTo(
          orbRef.current,
          { scale: 0.6, opacity: 0, filter: "blur(40px)" },
          {
            scale: 1,
            opacity: 1,
            filter: "blur(0px)",
            duration: 2,
            ease: "expo.out",
            delay: 0.3,
          },
        );

        gsap.to(headlineRef.current, {
          scale: 0.7,
          yPercent: -15,
          opacity: 0.2,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: 0.6 },
        });
        gsap.to(orbRef.current, {
          scale: 1.4,
          rotate: 90,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: 0.6 },
        });

        const onMove = (e: MouseEvent) => {
          const rx = (e.clientY / window.innerHeight - 0.5) * -10;
          const ry = (e.clientX / window.innerWidth - 0.5) * 14;
          gsap.to(orbRef.current, {
            rotateX: rx,
            rotateY: ry,
            duration: 0.9,
            ease: "power2.out",
            transformPerspective: 1000,
          });
        };
        window.addEventListener("mousemove", onMove, { passive: true });
        return () => window.removeEventListener("mousemove", onMove);
      });

      cleanup = () => ctx.revert();
    })();
    return () => cleanup?.();
  }, []);

  return (
    <section
      ref={rootRef}
      className="noise mesh-gradient relative flex min-h-[100svh] flex-col justify-between overflow-hidden px-6 pt-32 md:px-10 md:pt-40"
    >
      <div
        data-hero-meta
        className="flex items-start justify-between text-xs uppercase tracking-[0.3em] text-muted-foreground"
        style={{ opacity: 0 }}
      >
        <span>{details.name} · {details.subtitle}</span>
        <span className="hidden md:block">Lean Creative & Marketing Agency</span>
        <span>Est. {details.established}</span>
      </div>

      <div className="relative mx-auto grid w-full max-w-[1600px] flex-1 grid-cols-12 items-end gap-6 pb-12">
        <div ref={headlineRef} className="col-span-12 md:col-span-9">
          <h1 className="font-display text-[clamp(3.6rem,13vw,15rem)] leading-[0.84] tracking-[-0.04em] text-cream">
            {details.tagline.split(".").map((p) => p.trim()).filter(Boolean)[0] && (
              <span className="block overflow-hidden">
                <span data-frag className="inline-block">
                  {details.tagline.split(".").map((p) => p.trim()).filter(Boolean)[0]}.
                </span>
              </span>
            )}
            {details.tagline.split(".").map((p) => p.trim()).filter(Boolean)[1] && (
              <span className="block overflow-hidden">
                <span data-frag className="inline-block pl-[10%]">
                  <em className="italic text-acid">
                    {details.tagline.split(".").map((p) => p.trim()).filter(Boolean)[1]}.
                  </em>
                </span>
              </span>
            )}
            {details.tagline.split(".").map((p) => p.trim()).filter(Boolean)[2] && (
              <span className="block overflow-hidden">
                <span data-frag className="inline-block">
                  {details.tagline.split(".").map((p) => p.trim()).filter(Boolean)[2]}.
                </span>
              </span>
            )}
          </h1>
        </div>

        <div className="col-span-12 md:col-span-3">
          <div
            ref={orbRef}
            className="relative ml-auto aspect-square w-full max-w-[280px] md:max-w-none"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_30%,_var(--acid),_transparent_65%)] opacity-90 blur-2xl" />
            <div className="absolute inset-6 rounded-full border border-acid/40" />
            <div className="absolute inset-12 rounded-full border border-cream/15" />
            <div className="absolute inset-20 rounded-full border border-cream/10" />
            <div className="absolute bottom-3 left-3 text-[10px] uppercase tracking-[0.3em] text-cream/80">
              ◉ Live
            </div>
          </div>
        </div>
      </div>

      <div
        data-hero-meta
        className="mx-auto flex w-full max-w-[1600px] flex-col gap-8 pb-10 md:flex-row md:items-end md:justify-between"
        style={{ opacity: 0 }}
      >
        <div className="max-w-md text-cream/80">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">( About )</p>
          <p className="mt-3 text-base leading-relaxed text-balance">
            <span className="text-cream">{details.name}.</span> {details.description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <MagneticButton
            variant="primary"
            onClick={() => document.getElementById("featured")?.scrollIntoView({ behavior: "smooth" })}
          >
            <span>See our work</span>
            <span className="text-base">↘</span>
          </MagneticButton>
          <Link to="/contact" data-cursor="link" data-cursor-text="Inquire">
            <MagneticButton variant="ghost">
              <span>Start a project</span>
            </MagneticButton>
          </Link>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.4em] text-muted-foreground">
        <span className="inline-block animate-bounce">↓</span> Scroll
      </div>
    </section>
  );
}
