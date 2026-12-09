"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { methodologyContent, siteConfig } from "@/lib/config";

gsap.registerPlugin(ScrollTrigger);

function useReveal(containerRef: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      el.querySelectorAll("[data-reveal='fade']").forEach((node) => {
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

      el.querySelectorAll("[data-reveal='line']").forEach((node) => {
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

      el.querySelectorAll("[data-reveal='headline']").forEach((headline) => {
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

      el.querySelectorAll("[data-reveal='image']").forEach((wrap) => {
        const img = wrap.querySelector("img");
        gsap.fromTo(
          wrap,
          { clipPath: "inset(8% 8% 8% 8%)" },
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
            { scale: 1.14 },
            {
              scale: 1,
              duration: 1.6,
              ease: "power2.out",
              scrollTrigger: { trigger: wrap, start: "top 80%" },
            }
          );
          gsap.to(img, {
            yPercent: -7,
            ease: "none",
            scrollTrigger: {
              trigger: wrap,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        }
      });
    }, el);

    return () => ctx.revert();
  }, [containerRef]);
}

export function MethodologyHero() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-[#080808] pt-[calc(var(--header-height)+2.5rem)] md:pt-[calc(var(--header-height)+4rem)]"
      aria-labelledby="methodology-heading"
    >
      <div className="container-shell">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-8">
            <div data-reveal="fade" className="section-index">
              <span className="section-index-line" />
              <span className="section-index-text">{methodologyContent.eyebrow}</span>
            </div>
            <h1
              id="methodology-heading"
              data-reveal="headline"
              className="type-display-page text-[#F2F0EB]"
            >
              <span className="block overflow-hidden pb-[0.04em]">
                <span className="hl-line block">THE METHOD</span>
              </span>
              <span className="block overflow-hidden pb-[0.04em]">
                <span className="hl-line block">BEHIND THE</span>
              </span>
              <span className="block overflow-hidden pb-[0.04em]">
                <span className="hl-line block text-[#B58A55]">WORK.</span>
              </span>
            </h1>
          </div>
          <div className="lg:col-span-4 lg:pb-4">
            <p data-reveal="fade" className="type-body-lg max-w-md">
              {methodologyContent.intro}
            </p>
            <div data-reveal="fade" className="mt-8 flex items-center gap-4">
              <span className="font-body text-[0.5625rem] tracking-[0.24em] text-[#92918D] uppercase">
                {methodologyContent.disciplines.length} Disciplines
              </span>
              <span className="h-px w-8 bg-[#292929]" />
              <span className="font-body text-[0.5625rem] tracking-[0.24em] text-[#92918D] uppercase">
                One standard
              </span>
            </div>
          </div>
        </div>

        <div data-reveal="line" className="mt-12 h-px w-full origin-left bg-[#292929] md:mt-16" />
      </div>
    </section>
  );
}

export function MethodologyDisciplines() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);

  return (
    <section
      ref={ref}
      className="overflow-hidden bg-[#080808]"
      aria-label="Training disciplines"
    >
      <div className="container-shell">
        {methodologyContent.disciplines.map((item, index) => {
          const isReversed = index % 2 === 1;
          return (
            <article
              key={item.slug}
              className="grid grid-cols-1 gap-8 border-b border-[#292929] py-14 md:py-18 lg:grid-cols-12 lg:gap-10 lg:py-24"
            >
              {/* Image */}
              <div
                className={`lg:col-span-6 ${
                  isReversed ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <div
                  data-reveal="image"
                  className="relative aspect-[4/5] overflow-hidden bg-[#141414] sm:aspect-[5/6] lg:aspect-[4/5]"
                >
                  <div className="absolute inset-0 h-[114%] -top-[7%] w-full">
                    <Image
                      src={item.image}
                      alt={`${item.shortTitle} training — Abd El Ghafour`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover grayscale brightness-[0.8] contrast-[1.08]"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/60 via-transparent to-transparent" />
                  <div className="absolute left-5 top-5 z-10 flex items-center gap-3">
                    <span className="font-body text-[0.625rem] font-semibold tracking-[0.2em] text-[#F2F0EB]/75">
                      {item.number}
                    </span>
                    <span className="h-px w-6 bg-[#B58A55]/70" />
                    <span className="font-body text-[0.5625rem] tracking-[0.2em] text-[#F2F0EB]/55 uppercase">
                      {item.shortTitle}
                    </span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div
                className={`flex flex-col justify-center lg:col-span-5 ${
                  isReversed
                    ? "lg:order-1 lg:col-start-1"
                    : "lg:order-2 lg:col-start-8"
                }`}
              >
                <div data-reveal="fade" className="flex items-center gap-4">
                  <span className="font-display text-[3.5rem] leading-none text-[#B58A55]/20 sm:text-[4.5rem]">
                    {item.number}
                  </span>
                </div>

                <h2
                  data-reveal="headline"
                  className="mt-4 font-display text-[clamp(2.6rem,6vw,5.2rem)] leading-[0.9] tracking-[-0.01em] text-[#F2F0EB]"
                >
                  {item.title.split("\n").map((line, i) => (
                    <span key={i} className="block overflow-hidden pb-[0.04em]">
                      <span className="hl-line block">{line}</span>
                    </span>
                  ))}
                </h2>

                <div
                  data-reveal="line"
                  className="my-7 h-px w-16 origin-left bg-[#B58A55]/70"
                />

                <p data-reveal="fade" className="type-body-lg max-w-md">
                  {item.description}
                </p>

                <div data-reveal="fade" className="mt-8 flex flex-wrap gap-x-5 gap-y-3">
                  {item.focus.map((focus) => (
                    <span
                      key={focus}
                      className="inline-flex items-center gap-2 font-body text-[0.625rem] tracking-[0.18em] text-[#92918D] uppercase"
                    >
                      <span className="h-[3px] w-[3px] rounded-full bg-[#B58A55]" />
                      {focus}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function MethodologyClosing() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-[#101010] section-pad"
      aria-labelledby="methodology-closing-heading"
    >
      <div className="container-shell">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-8">
            <div data-reveal="fade" className="section-index">
              <span className="section-index-line" />
              <span className="section-index-text">The standard</span>
            </div>
            <h2
              id="methodology-closing-heading"
              data-reveal="headline"
              className="type-display-section text-[#F2F0EB]"
            >
              {methodologyContent.closing.headline.split("\n").map((line, i) => (
                <span key={i} className="block overflow-hidden pb-[0.04em]">
                  <span className={`hl-line block ${i === 1 ? "text-[#B58A55]" : ""}`}>
                    {line}
                  </span>
                </span>
              ))}
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p data-reveal="fade" className="type-body-lg max-w-md">
              {methodologyContent.closing.body}
            </p>
            <div data-reveal="fade" className="mt-8">
              <Link href="/contact" className="btn-outline">
                <span>Start a conversation</span>
                <ArrowRight className="btn-arrow h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 border-t border-[#292929] pt-8 md:mt-18 md:grid-cols-3 md:gap-8">
          <p data-reveal="fade" className="font-body text-[0.625rem] tracking-[0.2em] text-[#92918D] uppercase">
            Strength
          </p>
          <p data-reveal="fade" className="font-body text-[0.625rem] tracking-[0.2em] text-[#92918D] uppercase md:text-center">
            Consistency
          </p>
          <p data-reveal="fade" className="font-body text-[0.625rem] tracking-[0.2em] text-[#92918D] uppercase md:text-right">
            Performance
          </p>
        </div>
      </div>
    </section>
  );
}
