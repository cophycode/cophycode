import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "../components/Hero";
import { FeaturedWork } from "../components/FeaturedWork";
import { Identity } from "../components/Identity";
import { Expertise } from "../components/Expertise";
import { Timeline } from "../components/Timeline";
import { Pricing } from "../components/Pricing";
import { WhyUs } from "../components/WhyUs";
import { Testimonials } from "../components/Testimonials";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "cophycode. — Design. Develop. Grow." },
      {
        name: "description",
        content:
          "cophycode. is a lean creative & digital marketing agency helping small businesses, creators and startups build a strong online presence — websites, branding, SEO and growth.",
      },
      { property: "og:title", content: "cophycode. — Design. Develop. Grow." },
      {
        property: "og:description",
        content: "Websites, branding, SEO and digital marketing — done right, by a lean creative studio.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <Expertise />
      <FeaturedWork />
      <Identity />
      <Timeline />
      <Pricing />
      <WhyUs />
      <Testimonials />
    </>
  );
}
