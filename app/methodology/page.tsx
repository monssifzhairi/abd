import type { Metadata } from "next";
import {
  MethodologyHero,
  MethodologyDisciplines,
  MethodologyClosing,
} from "@/components/sections/MethodologySections";

export const metadata: Metadata = {
  title: "Approach",
  description:
    "Explore the training approach of Abd El Ghafour — strength, conditioning, movement, and private coaching built on discipline and performance.",
  alternates: {
    canonical: "/methodology",
  },
  openGraph: {
    title: "Approach — ABD EL GHAFOUR",
    description:
      "Explore the training approach of Abd El Ghafour — strength, conditioning, movement, and private coaching.",
    url: "/methodology",
  },
};

export default function MethodologyPage() {
  return (
    <main>
      <MethodologyHero />
      <MethodologyDisciplines />
      <MethodologyClosing />
    </main>
  );
}
