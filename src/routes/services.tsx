import { createFileRoute } from "@tanstack/react-router";
import { Expertise } from "../components/Expertise";
import { Timeline } from "../components/Timeline";
import { WhyUs } from "../components/WhyUs";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — cophycode." },
      {
        name: "description",
        content:
          "Web design & development, branding, graphic design, SEO and digital marketing support for small businesses, startups and creators.",
      },
      { property: "og:title", content: "Services — cophycode." },
      { property: "og:description", content: "Websites, branding, SEO and growth — one lean studio." },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <div className="bg-background pt-32">
      <section className="mx-auto max-w-[1600px] px-6 md:px-10">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">( Services · 02 )</p>
        <h1 className="mt-6 font-display text-[clamp(3rem,11vw,11rem)] leading-[0.88] text-cream">
          Everything you need to <em className="italic text-acid">go online &amp; grow</em>.
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          One studio. Six lean offerings. From the first sketch to the
          tenth A/B test — we cover the full lifecycle of building a digital
          brand that actually performs.
        </p>
      </section>
      <Expertise />
      <Timeline />
      <WhyUs />
    </div>
  );
}
