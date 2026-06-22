import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "../components/Hero";
import { FeaturedWork } from "../components/FeaturedWork";
import { Identity } from "../components/Identity";
import { Expertise } from "../components/Expertise";
import { Timeline } from "../components/Timeline";
import { Testimonials } from "../components/Testimonials";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shahan K — Graphic Designer & Image-Maker" },
      {
        name: "description",
        content:
          "Independent graphic designer crafting brand systems, editorial design and motion identities. Selected work from 2018 to today.",
      },
      { property: "og:title", content: "Shahan K — Graphic Designer" },
      {
        property: "og:description",
        content: "Brand, editorial, motion and prompt direction by Shahan K.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <FeaturedWork />
      <Identity />
      <Expertise />
      <Timeline />
      <Testimonials />
    </>
  );
}
