import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/lib/config";

export function Footer() {
  const wa = getWhatsAppUrl();
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[#080808] border-t border-[#292929]">
      <div className="container-shell section-pad">
        {/* Top CTA row */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8 lg:items-end">
          <div className="lg:col-span-7">
            <p className="type-eyebrow mb-6 flex items-center gap-4">
              <span className="inline-block h-px w-8 bg-[#B58A55]" />
              The next step
            </p>
            <h2 className="font-display text-[clamp(2.4rem,7vw,6.5rem)] leading-[0.9] tracking-[-0.01em] text-[#F2F0EB]">
              FORGED BY
              <br />
              <span className="text-[#B58A55]">DISCIPLINE.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:flex lg:justify-end">
            <Link
              href="/contact"
              data-magnetic
              className="group inline-flex items-center gap-4 border border-[#292929] px-7 py-5 transition-all duration-500 hover:border-[#B58A55]"
            >
              <span className="font-body text-[0.6875rem] font-semibold tracking-[0.22em] text-[#F2F0EB] uppercase transition-colors duration-300 group-hover:text-[#B58A55]">
                Start a conversation
              </span>
              <ArrowUpRight className="h-4 w-4 text-[#B58A55] transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>
        </div>

        <div className="my-12 h-px w-full bg-[#292929] md:my-16" />

        {/* Middle */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-5">
            <Link href="/" className="inline-block">
              <span className="font-serif text-[2.8rem] leading-none tracking-[0.06em] text-[#F2F0EB]">
                AG
              </span>
            </Link>
            <p className="mt-5 font-display text-[1.6rem] leading-[0.95] tracking-[0.01em] text-[#F2F0EB]">
              ABD EL GHAFOUR
            </p>
            <p className="mt-4 max-w-sm font-body text-sm leading-[1.9] text-[#92918D]">
              Personal fitness coach. Built on discipline, consistency, and the
              pursuit of real performance.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 md:col-start-7">
            <p className="mb-5 font-body text-[0.625rem] font-semibold tracking-[0.24em] text-[#92918D] uppercase">
              Navigation
            </p>
            <ul className="space-y-3">
              {siteConfig.nav.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-sm text-[#F2F0EB]/80 transition-colors duration-300 hover:text-[#B58A55]"
                  >
                    {link.label.charAt(0) + link.label.slice(1).toLowerCase()}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-3">
            <p className="mb-5 font-body text-[0.625rem] font-semibold tracking-[0.24em] text-[#92918D] uppercase">
              Connect
            </p>
            <ul className="space-y-3">
              <li>
                <a
                  href={siteConfig.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-body text-sm text-[#F2F0EB]/80 transition-colors duration-300 hover:text-[#B58A55]"
                >
                  Instagram
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                {wa ? (
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-body text-sm text-[#F2F0EB]/80 transition-colors duration-300 hover:text-[#B58A55]"
                  >
                    WhatsApp
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 font-body text-sm text-[#92918D]">
                    WhatsApp
                    <span className="text-[0.6rem] tracking-[0.12em] text-[#92918D]/60 uppercase">
                      Soon
                    </span>
                  </span>
                )}
              </li>
              {siteConfig.brand.email ? (
                <li>
                  <a
                    href={`mailto:${siteConfig.brand.email}`}
                    className="inline-flex items-center gap-2 font-body text-sm text-[#F2F0EB]/80 transition-colors duration-300 hover:text-[#B58A55]"
                  >
                    Email
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              ) : null}
            </ul>

            <p className="mt-8 font-body text-[0.625rem] tracking-[0.18em] text-[#92918D] uppercase">
              {siteConfig.brand.location}
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-14 flex flex-col gap-4 border-t border-[#292929] pt-6 md:mt-16 md:flex-row md:items-end md:justify-between">
          <p className="font-body text-[0.625rem] tracking-[0.16em] text-[#92918D]">
            © {year} {siteConfig.brand.fullName}. All rights reserved.
          </p>
          <p className="font-body text-[0.625rem] tracking-[0.16em] text-[#92918D]">
            <span className="text-[#B58A55]">Discipline</span> over motivation.
          </p>
        </div>
      </div>

      {/* Big background word */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden" aria-hidden="true">
        <p className="translate-y-[22%] text-center font-display text-[18vw] leading-none tracking-[-0.02em] text-[#F2F0EB]/[0.025]">
          PERFORMANCE
        </p>
      </div>
    </footer>
  );
}
