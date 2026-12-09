"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { aboutContent, siteConfig } from "@/lib/config";

gsap.registerPlugin(ScrollTrigger);

function useReveal(containerRef: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Generic fade-ups
      const fades = el.querySelectorAll("[data-reveal='fade']");
      fades.forEach((node) => {
        gsap.fromTo(
          node,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: node, start: "top 85%" },
          }
        );
      });

      // Lines
      const lines = el.querySelectorAll("[data-reveal='line']");
      lines.forEach((node) => {
        gsap.fromTo(
          node,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.1,
            ease: "power3.inOut",
            scrollTrigger: { trigger: node, start: "top 88%" },
          }
        );
      });

      // Split headlines
      const headlines = el.querySelectorAll("[data-reveal='headline']");
      headlines.forEach((headline) => {
        const innerLines = headline.querySelectorAll(".hl-line");
        if (innerLines.length) {
          gsap.fromTo(
            innerLines,
            { yPercent: 120, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 1.1,
              stagger: 0.1,
              ease: "power4.out",
              scrollTrigger: { trigger: headline, start: "top 82%" },
            }
          );
        }
      });

      // Images
      const images = el.querySelectorAll("[data-reveal='image']");
      images.forEach((wrap) => {
        const img = wrap.querySelector("img");
        gsap.fromTo(
          wrap,
          { clipPath: "inset(10% 10% 10% 10%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.3,
            ease: "power3.inOut",
            scrollTrigger: { trigger: wrap, start: "top 80%" },
          }
        );
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.12 },
            {
              scale: 1,
              duration: 1.5,
              ease: "power2.out",
              scrollTrigger: { trigger: wrap, start: "top 80%" },
            }
          );
        }
      });
    }, el);

    return () => ctx.revert();
  }, [containerRef]);
}

export function AboutHero() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-[#080808] pt-[calc(var(--header-height)+2.5rem)] md:pt-[calc(var(--header-height)+4rem)]"
      aria-labelledby="about-heading"
    >
      <div className="container-shell">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7 lg:pt-8">
            <div data-reveal="fade" className="section-index">
              <span className="section-index-line" />
              <span className="section-index-text">{aboutContent.eyebrow}</span>
            </div>

            <h1
              id="about-heading"
              data-reveal="headline"
              className="type-display-page text-[#F2F0EB]"
            >
              <span className="block overflow-hidden pb-[0.04em]">
                <span className="hl-line block">BEHIND THE</span>
              </span>
              <span className="block overflow-hidden pb-[0.04em]">
                <span className="hl-line block text-[#B58A55]">DISCIPLINE.</span>
              </span>
            </h1>

            <p
              data-reveal="fade"
              className="mt-8 max-w-lg font-serif text-[1.4rem] leading-[1.45] text-[#F2F0EB]/82 sm:text-[1.7rem]"
            >
              {aboutContent.intro}
            </p>

            <div
              data-reveal="fade"
              className="mt-10 flex items-center gap-6"
            >
              <span className="font-body text-[0.625rem] tracking-[0.24em] text-[#92918D] uppercase">
                {siteConfig.brand.fullName}
              </span>
              <span className="h-px w-8 bg-[#292929]" />
              <span className="font-body text-[0.625rem] tracking-[0.24em] text-[#92918D] uppercase">
                {siteConfig.brand.location}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div
              data-reveal="image"
              className="relative aspect-[4/5] overflow-hidden bg-[#141414]"
            >
              <Image
                src={siteConfig.images.aboutPortrait}
                alt="Portrait of Abd El Ghafour, personal fitness coach"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-[center_20%] grayscale brightness-[0.84] contrast-[1.08]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/45 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                <span className="font-body text-[0.5625rem] tracking-[0.22em] text-[#F2F0EB]/65 uppercase">
                  {aboutContent.portraitCaption}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div data-reveal="line" className="mt-12 h-px w-full origin-left bg-[#292929] md:mt-16" />
      </div>
    </section>
  );
}

export function AboutBiography() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);

  return (
    <section
      ref={ref}
      className="bg-[#080808] section-pad"
      aria-labelledby="biography-heading"
    >
      <div className="container-shell">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left image */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div
                data-reveal="image"
                className="relative aspect-[3/4] overflow-hidden bg-[#141414]"
              >
                <Image
                  src={siteConfig.images.aboutSecondary}
                  alt="Abd El Ghafour — training and lifestyle portrait"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover grayscale brightness-[0.8] contrast-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/50 via-transparent to-transparent" />
              </div>
              <p
                data-reveal="fade"
                className="mt-4 font-body text-[0.5625rem] tracking-[0.22em] text-[#92918D] uppercase"
              >
                {siteConfig.brand.location} / Personal Fitness Coach
              </p>
            </div>
          </div>

          {/* Right text */}
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-6">
            <div data-reveal="fade" className="section-index">
              <span className="section-index-line" />
              <span className="section-index-text">The story</span>
            </div>

            <h2
              id="biography-heading"
              data-reveal="headline"
              className="font-display text-[clamp(2.2rem,5vw,4.8rem)] leading-[0.92] tracking-[-0.01em] text-[#F2F0EB]"
            >
              <span className="block overflow-hidden pb-[0.04em]">
                <span className="hl-line block">BUILT ON</span>
              </span>
              <span className="block overflow-hidden pb-[0.04em]">
                <span className="hl-line block text-[#B58A55]">CONSISTENCY.</span>
              </span>
            </h2>

            <div className="mt-10 space-y-7">
              {aboutContent.biography.map((paragraph, i) => (
                <p key={i} data-reveal="fade" className="type-body-lg max-w-xl">
                  {paragraph}
                </p>
              ))}
            </div>

            <div data-reveal="line" className="my-10 h-px w-full origin-left bg-[#292929]" />

            <div data-reveal="fade" className="flex flex-wrap items-center gap-x-10 gap-y-4">
              <a
                href={siteConfig.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 font-body text-[0.6875rem] font-semibold tracking-[0.2em] text-[#F2F0EB] uppercase transition-colors duration-300 hover:text-[#B58A55]"
              >
                <span>Follow on Instagram</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-400 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <span className="font-body text-[0.625rem] tracking-[0.16em] text-[#92918D]">
                {siteConfig.links.instagramHandle}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutPhilosophy() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-[#101010] section-pad"
      aria-labelledby="about-philosophy-heading"
    >
      <div className="container-shell">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <div data-reveal="fade" className="section-index">
              <span className="section-index-line" />
              <span className="section-index-text">Philosophy</span>
            </div>
            <p
              data-reveal="fade"
              className="font-body text-[0.625rem] tracking-[0.24em] text-[#92918D] uppercase"
            >
              The mindset behind the work
            </p>
          </div>

          <div className="lg:col-span-8">
            <h2
              id="about-philosophy-heading"
              data-reveal="headline"
              className="font-display text-[clamp(2.6rem,7vw,7rem)] leading-[0.9] tracking-[-0.01em] text-[#F2F0EB]"
            >
              <span className="block overflow-hidden pb-[0.04em]">
                <span className="hl-line block">THE STANDARD</span>
              </span>
              <span className="block overflow-hidden pb-[0.04em]">
                <span className="hl-line block text-[#B58A55]">IS YOU.</span>
              </span>
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-8">
              <div className="md:col-span-8">
                <p
                  data-reveal="fade"
                  className="font-serif text-[1.5rem] leading-[1.55] text-[#F2F0EB]/88 sm:text-[1.85rem] md:text-[2.1rem]"
                >
                  “{aboutContent.philosophy.body}”
                </p>
                <div data-reveal="fade" className="mt-8 flex items-center gap-4">
                  <span className="h-px w-8 bg-[#B58A55]" />
                  <span className="font-body text-[0.625rem] font-semibold tracking-[0.22em] text-[#F2F0EB] uppercase">
                    {siteConfig.brand.name}
                  </span>
                </div>
              </div>
              <div className="md:col-span-4 md:pt-2">
                <p data-reveal="fade" className="type-body">
                  This is the principle behind every session: no shortcuts, no noise —
                  just honest work repeated until it becomes who you are.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutMilestones() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);

  return (
    <section
      ref={ref}
      className="overflow-hidden bg-[#080808] section-pad"
      aria-labelledby="milestones-heading"
    >
      <div className="container-shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div data-reveal="fade" className="section-index">
              <span className="section-index-line" />
              <span className="section-index-text">Foundations</span>
            </div>
            <h2
              id="milestones-heading"
              data-reveal="headline"
              className="font-display text-[clamp(2rem,5vw,4.5rem)] leading-[0.92] tracking-[-0.01em] text-[#F2F0EB]"
            >
              <span className="block overflow-hidden pb-[0.04em]">
                <span className="hl-line block">WHAT DEFINES</span>
              </span>
              <span className="block overflow-hidden pb-[0.04em]">
                <span className="hl-line block">THE COACH.</span>
              </span>
            </h2>
          </div>
          <p data-reveal="fade" className="type-body max-w-sm md:text-right">
            Built from practice, not promises. The details below reflect what is
            publicly shared by the coach.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-0 border-t border-[#292929] md:mt-16 md:grid-cols-2 xl:grid-cols-4">
          {aboutContent.milestones.map((item, i) => (
            <div
              key={item.label}
              data-reveal="fade"
              className="group border-b border-[#292929] py-8 pr-6 md:pr-10 xl:border-r xl:last:border-r-0 xl:px-8 xl:first:pl-0"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="font-body text-[0.5625rem] font-semibold tracking-[0.22em] text-[#B58A55] uppercase">
                  0{i + 1}
                </span>
                <span className="font-body text-[0.5625rem] tracking-[0.2em] text-[#92918D] uppercase">
                  {item.label}
                </span>
              </div>
              <h3 className="mt-6 font-display text-[1.7rem] leading-[0.95] tracking-[0.01em] text-[#F2F0EB] sm:text-[1.9rem]">
                {item.value.toUpperCase()}
              </h3>
              <p className="mt-4 max-w-[28ch] font-body text-sm leading-[1.8] text-[#92918D]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutCredentials() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);

  return (
    <section
      ref={ref}
      className="overflow-hidden bg-[#101010] section-pad"
      aria-labelledby="credentials-heading"
    >
      <div className="container-shell">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <div data-reveal="fade" className="section-index">
              <span className="section-index-line" />
              <span className="section-index-text">Credentials</span>
            </div>
            <h2
              id="credentials-heading"
              data-reveal="headline"
              className="font-display text-[clamp(2rem,4.5vw,4rem)] leading-[0.92] tracking-[-0.01em] text-[#F2F0EB]"
            >
              <span className="block overflow-hidden pb-[0.04em]">
                <span className="hl-line block">VERIFIED</span>
              </span>
              <span className="block overflow-hidden pb-[0.04em]">
                <span className="hl-line block text-[#B58A55]">DETAILS.</span>
              </span>
            </h2>
            <p data-reveal="fade" className="mt-6 type-body max-w-sm">
              {aboutContent.credentials.note}
            </p>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <div className="border-t border-[#292929]">
              {aboutContent.credentials.items.map((item) => (
                <div
                  key={item.label}
                  data-reveal="fade"
                  className="grid grid-cols-1 gap-2 border-b border-[#292929] py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <p className="font-body text-[0.625rem] font-semibold tracking-[0.22em] text-[#92918D] uppercase sm:col-span-4">
                    {item.label}
                  </p>
                  <p className="font-body text-base text-[#F2F0EB] sm:col-span-8">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            <div data-reveal="fade" className="mt-10">
              <a
                href={siteConfig.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 font-body text-[0.6875rem] font-semibold tracking-[0.2em] text-[#F2F0EB] uppercase transition-colors duration-300 hover:text-[#B58A55]"
              >
                <span>View public profile on Instagram</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-400 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutClosingCta() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);

  return (
    <section ref={ref} className="overflow-hidden bg-[#080808] section-pad">
      <div className="container-shell">
        <div className="grid grid-cols-1 items-end gap-8 border-t border-[#292929] pt-10 lg:grid-cols-12 lg:gap-8 lg:pt-14">
          <div className="lg:col-span-8">
            <p data-reveal="fade" className="type-eyebrow mb-6 flex items-center gap-4">
              <span className="inline-block h-px w-8 bg-[#B58A55]" />
              Work with Abd El Ghafour
            </p>
            <h2
              data-reveal="headline"
              className="font-display text-[clamp(2.4rem,7vw,6.5rem)] leading-[0.9] tracking-[-0.01em] text-[#F2F0EB]"
            >
              <span className="block overflow-hidden pb-[0.04em]">
                <span className="hl-line block">LET&apos;S BUILD YOUR</span>
              </span>
              <span className="block overflow-hidden pb-[0.04em]">
                <span className="hl-line block text-[#B58A55]">NEXT LEVEL.</span>
              </span>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <div data-reveal="fade">
              <Link href="/contact" className="btn-outline">
                <span>Start a conversation</span>
                <ArrowRight className="btn-arrow h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
