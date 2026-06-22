import { useEffect, useRef } from "react";

interface Props {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3";
  trigger?: "load" | "scroll";
  delay?: number;
}

export function SplitHeading({ text, className = "", as = "h2", trigger = "scroll", delay = 0 }: Props) {
  const ref = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cleanup: (() => void) | undefined;
    (async () => {
      const gsapMod = await import("gsap");
      const stMod = await import("gsap/ScrollTrigger");
      const gsap = gsapMod.gsap ?? gsapMod.default;
      const ScrollTrigger = stMod.ScrollTrigger ?? stMod.default;
      gsap.registerPlugin(ScrollTrigger);

      const words = el.querySelectorAll<HTMLElement>("[data-word]");
      const ctx = gsap.context(() => {
        const anim = gsap.fromTo(
          words,
          { yPercent: 110, rotate: 6, opacity: 0 },
          {
            yPercent: 0,
            rotate: 0,
            opacity: 1,
            duration: 1.1,
            ease: "expo.out",
            stagger: 0.06,
            delay,
            paused: trigger === "scroll",
          },
        );
        if (trigger === "scroll") {
          ScrollTrigger.create({
            trigger: el,
            start: "top 85%",
            onEnter: () => anim.play(),
          });
        } else {
          anim.play();
        }
      });
      cleanup = () => ctx.revert();
    })();
    return () => cleanup?.();
  }, [delay, trigger]);

  const Tag = as;
  const parts = text.split(" ");

  return (
    <Tag ref={ref} className={className}>
      {parts.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom pr-[0.25em]">
          <span data-word className="inline-block will-change-transform">
            {w}
          </span>
        </span>
      ))}
    </Tag>
  );
}
