import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { MagneticButton } from "./MagneticButton";

const PACKAGES = [
  {
    n: "01",
    name: "Launch Website",
    price: "₹4,999",
    tagline: "Get online, fast.",
    features: [
      "Up to 3 pages",
      "Mobile-responsive design",
      "Contact form + WhatsApp",
      "Basic on-page SEO",
      "1 round of revisions",
      "Delivery in 7 days",
    ],
    cta: "Start small",
    featured: false,
  },
  {
    n: "02",
    name: "Business Website",
    price: "₹9,999",
    tagline: "The complete online home.",
    features: [
      "Up to 7 custom pages",
      "Custom brand-aligned design",
      "Blog or CMS setup",
      "Technical + on-page SEO",
      "Google Analytics + Search Console",
      "2 rounds of revisions",
      "Delivery in 14 days",
    ],
    cta: "Most popular",
    featured: true,
  },
  {
    n: "03",
    name: "Growth Package",
    price: "₹14,999+",
    tagline: "Website + brand + marketing.",
    features: [
      "Everything in Business",
      "Logo + brand identity kit",
      "Social media templates",
      "Monthly SEO + content support",
      "Ads setup (Meta / Google)",
      "Priority support",
      "Custom scope on request",
    ],
    cta: "Scale up",
    featured: false,
  },
];

export function Pricing() {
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
          root.querySelectorAll<HTMLElement>("[data-pack]"),
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: "expo.out",
            stagger: 0.12,
            scrollTrigger: { trigger: root, start: "top 75%" },
          },
        );
      });
      cleanup = () => ctx.revert();
    })();
    return () => cleanup?.();
  }, []);

  return (
    <section ref={ref} id="pricing" className="relative bg-background py-32 md:py-44">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">( Pricing )</p>
            <h2 className="mt-4 font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.95] text-cream">
              Transparent <em className="italic text-acid">packages</em>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground">
            One-time builds with optional monthly care. Custom scopes available
            for larger projects.
          </p>
        </div>

        <div className="mt-20 grid gap-6 md:grid-cols-3">
          {PACKAGES.map((p) => (
            <article
              key={p.n}
              data-pack
              data-cursor="hover"
              className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-sm border p-8 transition-all duration-500 ${
                p.featured
                  ? "border-acid bg-acid/[0.04] md:scale-[1.03]"
                  : "border-border bg-card hover:border-cream/40"
              }`}
            >
              {p.featured && (
                <span className="absolute right-5 top-5 rounded-full bg-acid px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-ink">
                  ★ Popular
                </span>
              )}

              <div>
                <span className="font-mono text-xs text-muted-foreground">{p.n}</span>
                <h3 className="mt-4 font-display text-4xl text-cream">{p.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.tagline}</p>

                <p className="mt-8 font-display text-6xl text-cream">
                  {p.price}
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                  One-time · GST extra
                </p>

                <ul className="mt-8 space-y-3 text-sm text-cream/85">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <span className="mt-1 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-acid" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to="/contact"
                data-cursor="link"
                data-cursor-text="Inquire"
                className="mt-10 inline-block"
              >
                <MagneticButton variant={p.featured ? "primary" : "ghost"}>
                  <span>{p.cta}</span>
                  <span>↗</span>
                </MagneticButton>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
