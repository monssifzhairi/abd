import type { Metadata } from "next";
import { ContactHero, ContactBody } from "@/components/sections/ContactSections";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a conversation with Abd El Ghafour. Reach out on Instagram or WhatsApp and take the next step in your performance journey.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact — ABD EL GHAFOUR",
    description:
      "Start a conversation with Abd El Ghafour. Reach out on Instagram or WhatsApp.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <main>
      <ContactHero />
      <ContactBody />
    </main>
  );
}
