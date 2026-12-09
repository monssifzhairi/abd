import type { Metadata } from "next";
import {
  AboutHero,
  AboutBiography,
  AboutPhilosophy,
  AboutMilestones,
  AboutCredentials,
  AboutClosingCta,
} from "@/components/sections/AboutSections";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Abd El Ghafour — a personal fitness coach built on discipline, consistency, and performance. Based in Kenitra, Morocco.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About — ABD EL GHAFOUR",
    description:
      "Learn about Abd El Ghafour — a personal fitness coach built on discipline, consistency, and performance.",
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <AboutBiography />
      <AboutPhilosophy />
      <AboutMilestones />
      <AboutCredentials />
      <AboutClosingCta />
    </main>
  );
}
