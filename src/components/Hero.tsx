import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import portrait from "../assets/portrait.jpg";
import { MagneticButton } from "./MagneticButton";

export function Hero() {
  const rootRef = useRef<HTMLElement | null>(null);
  const portraitRef = useRef<HTMLDivElement | null>(null);
  const headlineRef = useRef<HTMLDivElement | null>(null);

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
        // Entry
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
          portraitRef.current,
          { scale: 0.85, opacity: 0, filter: "blur(20px)" },
          {
            scale: 1,
            opacity: 1,
            filter: "blur(0px)",
            duration: 1.8,
            ease: "expo.out",
            delay: 0.4,
          },
        );

        // Scroll-driven compression
        gsap.to(headlineRef.current, {
          scale: 0.65,
          yPercent: -20,
          opacity: 0.15,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
        gsap.to(portraitRef.current, {
          scale: 1.2,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });

        // Mouse parallax on portrait
        const onMove = (e: MouseEvent) => {
          const rx = (e.clientY / window.innerHeight - 0.5) * -6;
          const ry = (e.clientX / window.innerWidth - 0.5) * 10;
          gsap.to(portraitRef.current, {
            rotateX: rx,
            rotateY: ry,
            duration: 0.8,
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
      {/* Top meta row */}
      <div
        data-hero-meta
        className="flex items-start justify-between text-xs uppercase tracking-[0.3em] text-muted-foreground"
        style={{ opacity: 0 }}
      >
        <span>Portfolio · Vol. 04</span>
        <span className="hidden md:block">N 9.9312° · E 76.2673°</span>
        <span>2018 — Now</span>
      </div>

      <div className="relative mx-auto grid w-full max-w-[1600px] flex-1 grid-cols-12 items-end gap-6 pb-12">
        <div ref={headlineRef} className="col-span-12 md:col-span-9">
          <h1 className="font-display text-[clamp(4.5rem,15vw,17rem)] leading-[0.82] tracking-[-0.04em] text-cream">
            <span className="block overflow-hidden">
              <span data-frag className="inline-block">
                Graphic
              </span>
            </span>
            <span className="block overflow-hidden">
              <span data-frag className="inline-block pl-[12%]">
                <em className="italic text-acid">designer</em>
              </span>
            </span>
            <span className="block overflow-hidden">
              <span data-frag className="inline-block">
                &amp; image-maker.
              </span>
            </span>
          </h1>
        </div>

        {/* Portrait */}
        <div className="col-span-12 md:col-span-3">
          <div
            ref={portraitRef}
            className="relative ml-auto aspect-[3/4] w-full max-w-[280px] overflow-hidden rounded-sm border border-border md:max-w-none"
            style={{ transformStyle: "preserve-3d" }}
          >
            <img
              src={portrait}
              alt="Shahan K portrait"
              width={896}
              height={1280}
              className="h-full w-full object-cover grayscale"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
            <div className="absolute bottom-3 left-3 text-[10px] uppercase tracking-[0.3em] text-cream/80">
              Plate 01 / Self
            </div>
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div
        data-hero-meta
        className="mx-auto flex w-full max-w-[1600px] flex-col gap-8 pb-10 md:flex-row md:items-end md:justify-between"
        style={{ opacity: 0 }}
      >
        <div className="max-w-md text-cream/80">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
            ( About )
          </p>
          <p className="mt-3 text-base leading-relaxed text-balance">
            I&rsquo;m <span className="text-cream">Shahan K</span>, an independent
            designer crafting brand systems, editorial and motion identities for
            studios that care about the small things.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <MagneticButton
            variant="primary"
            onClick={() => {
              const next = document.getElementById("featured");
              next?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <span>View Work</span>
            <span className="text-base">↘</span>
          </MagneticButton>
          <Link to="/contact" data-cursor="link" data-cursor-text="Write">
            <MagneticButton variant="ghost">
              <span>Start a project</span>
            </MagneticButton>
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.4em] text-muted-foreground">
        <span className="inline-block animate-bounce">↓</span> Scroll
      </div>
    </section>
  );
}
