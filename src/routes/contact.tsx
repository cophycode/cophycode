import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { MagneticButton } from "../components/MagneticButton";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Shahan K" },
      { name: "description", content: "Start a project with Shahan K. Brand, editorial, motion and prompt direction commissions." },
      { property: "og:title", content: "Contact — Shahan K" },
      { property: "og:description", content: "Start a project — currently booking Q1/Q2 2026." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let cleanup: (() => void) | undefined;
    (async () => {
      const gsapMod = await import("gsap");
      const gsap = gsapMod.gsap ?? gsapMod.default;
      const ctx = gsap.context(() => {
        const dots = root.querySelectorAll<HTMLElement>("[data-particle]");
        dots.forEach((d, i) => {
          gsap.to(d, {
            x: gsap.utils.random(-60, 60),
            y: gsap.utils.random(-40, 40),
            duration: gsap.utils.random(5, 10),
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            delay: i * 0.1,
          });
        });

        gsap.fromTo(
          "[data-field]",
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, ease: "expo.out", duration: 1, stagger: 0.08 },
        );
      });
      cleanup = () => ctx.revert();
    })();
    return () => cleanup?.();
  }, []);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div ref={rootRef} className="relative overflow-hidden bg-background pb-32 pt-32">
      <div className="pointer-events-none absolute inset-0">
        {Array.from({ length: 40 }).map((_, i) => (
          <span
            key={i}
            data-particle
            className="absolute h-1 w-1 rounded-full bg-acid/30"
            style={{ left: `${(i * 23) % 100}%`, top: `${(i * 41) % 100}%` }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-[1600px] px-6 md:px-10">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
          ( Contact · 004 )
        </p>
        <h1 className="mt-6 font-display text-[clamp(3rem,12vw,12rem)] leading-[0.88] text-cream">
          Say <em className="italic text-acid">hello</em>.
        </h1>
        <p className="mt-6 max-w-lg text-lg text-muted-foreground">
          I&rsquo;m booking new work for Q1 / Q2 2026. Tell me about the
          project — even if it&rsquo;s still half-formed.
        </p>

        <div className="mt-20 grid gap-16 md:grid-cols-12">
          <div className="space-y-10 md:col-span-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Email</p>
              <a
                href="mailto:hello@shahan.studio"
                data-cursor="link"
                data-cursor-text="Copy"
                className="mt-2 block font-display text-3xl text-cream"
              >
                hello@shahan.studio
              </a>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Studio</p>
              <p className="mt-2 text-cream">Kochi, Kerala · IN</p>
              <p className="text-sm text-muted-foreground">GMT +5:30</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Elsewhere</p>
              <ul className="mt-2 space-y-1 text-cream">
                <li><a href="#" data-cursor="hover">Instagram ↗</a></li>
                <li><a href="#" data-cursor="hover">Behance ↗</a></li>
                <li><a href="#" data-cursor="hover">Are.na ↗</a></li>
              </ul>
            </div>
          </div>

          <div className="md:col-span-8">
            {sent ? (
              <div className="flex h-full flex-col items-center justify-center rounded-sm border border-acid/40 bg-acid/5 p-16 text-center">
                <p className="font-display text-6xl text-acid">✓</p>
                <h3 className="mt-6 font-display text-4xl text-cream">
                  Message <em className="italic text-acid">received</em>
                </h3>
                <p className="mt-3 max-w-sm text-sm text-muted-foreground">
                  I read every note personally and reply within two working
                  days. Thanks for reaching out.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-8">
                <Field label="Your name" data-field>
                  <input
                    required
                    className="w-full border-b border-border bg-transparent py-3 text-2xl text-cream outline-none transition-colors focus:border-acid"
                    placeholder="Aanya R."
                  />
                </Field>
                <Field label="Email" data-field>
                  <input
                    type="email"
                    required
                    className="w-full border-b border-border bg-transparent py-3 text-2xl text-cream outline-none focus:border-acid"
                    placeholder="you@studio.com"
                  />
                </Field>
                <Field label="Project type" data-field>
                  <div className="flex flex-wrap gap-2 pt-3">
                    {["Brand", "Editorial", "Motion", "Prompt", "Other"].map((t) => (
                      <label
                        key={t}
                        className="cursor-pointer rounded-full border border-cream/20 px-4 py-2 text-xs uppercase tracking-[0.2em] text-cream/70 transition-all has-[:checked]:border-acid has-[:checked]:bg-acid has-[:checked]:text-ink"
                      >
                        <input type="radio" name="type" value={t} className="sr-only" />
                        {t}
                      </label>
                    ))}
                  </div>
                </Field>
                <Field label="Tell me about it" data-field>
                  <textarea
                    rows={4}
                    required
                    className="w-full resize-none border-b border-border bg-transparent py-3 text-xl text-cream outline-none focus:border-acid"
                    placeholder="A small magazine. Six issues a year. Looking for..."
                  />
                </Field>
                <div data-field className="pt-4">
                  <MagneticButton variant="primary" type="submit">
                    Send message <span>↗</span>
                  </MagneticButton>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  children,
  ...rest
}: {
  label: string;
  children: React.ReactNode;
} & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div {...rest}>
      <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">{label}</p>
      {children}
    </div>
  );
}
