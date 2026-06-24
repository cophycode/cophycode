import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { MagneticButton } from "../components/MagneticButton";
import { useCompanyStore } from "../lib/store";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — cophycode." },
      { name: "description", content: "Start a project with cophycode. — websites, branding, SEO and digital marketing for small businesses and creators." },
      { property: "og:title", content: "Contact — cophycode." },
      { property: "og:description", content: "Tell us about your project. We reply within 24 hours." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const { details } = useCompanyStore();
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
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">( Contact · 05 )</p>
        <h1 className="mt-6 font-display text-[clamp(3rem,12vw,12rem)] leading-[0.88] text-cream">
          Let&rsquo;s <em className="italic text-acid">build it</em>.
        </h1>
        <p className="mt-6 max-w-lg text-lg text-muted-foreground">
          Tell us about your business and what you want to ship. We reply within
          24 hours — usually with a clear next step and rough timeline.
        </p>

        <div className="mt-20 grid gap-16 md:grid-cols-12">
          <div className="space-y-10 md:col-span-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Email</p>
              <a
                href={`mailto:${details.contact.email}`}
                data-cursor="link"
                data-cursor-text="Copy"
                className="mt-2 block font-display text-3xl text-cream"
              >
                {details.contact.email}
              </a>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">WhatsApp</p>
              <a
                href={details.contact.whatsapp.startsWith("http") ? details.contact.whatsapp : `https://wa.me/${details.contact.whatsapp.replace(/[^0-9]/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="link"
                data-cursor-text="Chat"
                className="mt-2 block font-display text-2xl text-cream"
              >
                {details.contact.whatsapp}
              </a>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Studio</p>
              <p className="mt-2 text-cream">{details.contact.location}</p>
              <p className="text-sm text-muted-foreground">{details.contact.timezone}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Elsewhere</p>
              <ul className="mt-2 space-y-1 text-cream">
                <li><a href={details.contact.instagram} target="_blank" rel="noopener noreferrer" data-cursor="hover">Instagram ↗</a></li>
                <li><a href={details.contact.linkedin} target="_blank" rel="noopener noreferrer" data-cursor="hover">LinkedIn ↗</a></li>
                <li><a href={details.contact.dribbble} target="_blank" rel="noopener noreferrer" data-cursor="hover">Dribbble ↗</a></li>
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
                  Thanks for reaching out. We&rsquo;ll reply within one working
                  day with next steps.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-8">
                <Field label="Your name" data-field>
                  <input
                    required
                    className="w-full border-b border-border bg-transparent py-3 text-2xl text-cream outline-none transition-colors focus:border-acid"
                    placeholder="Priya M."
                  />
                </Field>
                <Field label="Email" data-field>
                  <input
                    type="email"
                    required
                    className="w-full border-b border-border bg-transparent py-3 text-2xl text-cream outline-none focus:border-acid"
                    placeholder="you@business.com"
                  />
                </Field>
                <Field label="What do you need?" data-field>
                  <div className="flex flex-wrap gap-2 pt-3">
                    {["Website", "Branding", "Graphic Design", "SEO", "Marketing", "Other"].map((t) => (
                      <label
                        key={t}
                        className="cursor-pointer rounded-full border border-cream/20 px-4 py-2 text-xs uppercase tracking-[0.2em] text-cream/70 transition-all has-[:checked]:border-acid has-[:checked]:bg-acid has-[:checked]:text-ink"
                      >
                        <input type="checkbox" name="type" value={t} className="sr-only" />
                        {t}
                      </label>
                    ))}
                  </div>
                </Field>
                <Field label="Budget range" data-field>
                  <div className="flex flex-wrap gap-2 pt-3">
                    {["< ₹5k", "₹5k–10k", "₹10k–25k", "₹25k+", "Not sure"].map((t) => (
                      <label
                        key={t}
                        className="cursor-pointer rounded-full border border-cream/20 px-4 py-2 text-xs uppercase tracking-[0.2em] text-cream/70 transition-all has-[:checked]:border-acid has-[:checked]:bg-acid has-[:checked]:text-ink"
                      >
                        <input type="radio" name="budget" value={t} className="sr-only" />
                        {t}
                      </label>
                    ))}
                  </div>
                </Field>
                <Field label="Tell us about your project" data-field>
                  <textarea
                    rows={4}
                    required
                    className="w-full resize-none border-b border-border bg-transparent py-3 text-xl text-cream outline-none focus:border-acid"
                    placeholder="A small coffee brand. Need a website + logo + Instagram setup..."
                  />
                </Field>
                <div data-field className="pt-4">
                  <MagneticButton variant="primary" type="submit">
                    Send inquiry <span>↗</span>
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
