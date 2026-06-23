import { createFileRoute } from "@tanstack/react-router";
import { Pricing } from "../components/Pricing";
import { Testimonials } from "../components/Testimonials";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — cophycode." },
      {
        name: "description",
        content:
          "Transparent packages: Launch Website ₹4,999, Business Website ₹9,999, Growth Package ₹14,999+. One-time builds with optional monthly care.",
      },
      { property: "og:title", content: "Pricing — cophycode." },
      { property: "og:description", content: "Launch · Business · Growth — clear packages, no surprise invoices." },
    ],
  }),
  component: PricingPage,
});

function PricingPage() {
  return (
    <div className="bg-background pt-32">
      <section className="mx-auto max-w-[1600px] px-6 md:px-10">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">( Pricing · 04 )</p>
        <h1 className="mt-6 font-display text-[clamp(3rem,11vw,11rem)] leading-[0.88] text-cream">
          Clear <em className="italic text-acid">prices</em>. <br /> No surprises.
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Fixed scope, fixed price, fixed timelines. Need something larger or
          ongoing? We&rsquo;ll quote it cleanly after a 20-minute call.
        </p>
      </section>
      <Pricing />
      <Testimonials />
    </div>
  );
}
