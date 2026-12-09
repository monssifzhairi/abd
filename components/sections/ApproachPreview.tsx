"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { homeContent, methodologyContent } from "@/lib/config";

gsap.registerPlugin(ScrollTrigger);

export function ApproachPreview() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-ap-eyebrow]",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 78%" },
        }
      );

      gsap.fromTo(
        "[data-ap-headline] .ap-line",
        { yPercent: 120, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.1,
          stagger: 0.1,
          ease: "power4.out",
          scrollTrigger: { trigger: "[data-ap-headline]", start: "top 80%" },
        }
      );

      gsap.fromTo(
        "[data-ap-intro]",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-ap-intro]", start: "top 82%" },
        }
      );

      // Items
      const items = gsap.utils.toArray<HTMLElement>("[data-ap-item]");
      items.forEach((item, i) => {
        const imgWrap = item.querySelector("[data-ap-img-wrap]");
        const img = item.querySelector("[data-ap-img]");
        const content = item.querySelectorAll("[data-ap-content]");

        if (imgWrap) {
          gsap.fromTo(
            imgWrap,
            { clipPath: "inset(10% 0% 10% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.2,
              ease: "power3.inOut",
              scrollTrigger: { trigger: item, start: "top 80%" },
            }
          );
        }
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.12 },
            {
              scale: 1,
              duration: 1.4,
              ease: "power2.out",
              scrollTrigger: { trigger: item, start: "top 80%" },
            }
          );
          // subtle parallax
          gsap.to(img, {
            yPercent: -6,
            ease: "none",
            scrollTrigger: {
              trigger: item,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        }
        if (content.length) {
          gsap.fromTo(
            content,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              stagger: 0.08,
              ease: "power3.out",
              delay: i * 0.05,
              scrollTrigger: { trigger: item, start: "top 82%" },
            }
          );
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const { approachPreview } = homeContent;
  // Show first 3 disciplines from methodology
  const items = methodologyContent.disciplines.slice(0, 3);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#101010] section-pad"
      aria-labelledby="approach-heading"
    >
      <div className="container-shell">
        {/* Header */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-7">
            <div data-ap-eyebrow className="section-index">
              <span className="section-index-line" />
              <span className="section-index-text">{approachPreview.eyebrow}</span>
              <span className="ml-auto hidden font-body text-[0.625rem] tracking-[0.2em] text-[#92918D]/60 sm:inline">
                03 / 04
              </span>
            </div>
            <h2
              id="approach-heading"
              data-ap-headline
              className="type-display-section text-[#F2F0EB]"
            >
              <span className="block overflow-hidden pb-[0.04em]">
                <span className="ap-line block">BUILT FOR</span>
              </span>
              <span className="block overflow-hidden pb-[0.04em]">
                <span className="ap-line block">PERFORMANCE.</span>
              </span>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p data-ap-intro className="type-body max-w-md">
              {approachPreview.intro}
            </p>
            <div data-ap-intro className="mt-8">
              <Link href={approachPreview.cta.href} className="btn-primary">
                <span>{approachPreview.cta.label}</span>
                <ArrowRight className="btn-arrow h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Disciplines */}
        <div className="mt-14 grid grid-cols-1 gap-10 md:mt-18 md:grid-cols-3 md:gap-5 lg:gap-6">
          {items.map((item, index) => (
            <article
              key={item.slug}
              data-ap-item
              className={`group ${index === 1 ? "md:mt-16 lg:mt-24" : ""}`}
            >
              <Link href="/methodology" className="block">
                <div
                  data-ap-img-wrap
                  className="relative overflow-hidden bg-[#141414]"
                  style={{ aspectRatio: index === 1 ? "3 / 4.5" : "3 / 4" }}
                >
                  <div
                    data-ap-img
                    className="absolute inset-0 h-[115%] w-full -top-[7%]"
                  >
                    <Image
                      src={item.image}
                      alt={`${item.shortTitle} — Abd El Ghafour coaching approach`}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover grayscale brightness-[0.78] contrast-[1.08] transition-all duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] group-hover:grayscale-0 group-hover:brightness-[0.92]"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/70 via-transparent to-transparent" />
                  {/* Number overlay */}
                  <div className="absolute left-5 top-5 z-10">
                    <span className="font-body text-[0.625rem] font-semibold tracking-[0.2em] text-[#F2F0EB]/70">
                      {item.number}
                    </span>
                  </div>
                  {/* Bottom label */}
                  <div className="absolute bottom-5 left-5 right-5 z-10 flex items-end justify-between gap-4">
                    <span className="font-body text-[0.5625rem] tracking-[0.22em] text-[#F2F0EB]/55 uppercase">
                      {item.focus[0]}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F2F0EB]/20 bg-[#080808]/20 backdrop-blur-sm transition-all duration-500 group-hover:border-[#B58A55] group-hover:bg-[#B58A55]/10">
                      <ArrowRight className="h-3.5 w-3.5 text-[#F2F0EB] transition-transform duration-500 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>

                <div className="mt-5">
                  <p
                    data-ap-content
                    className="font-display text-[1.8rem] leading-[0.95] tracking-[0.01em] text-[#F2F0EB] sm:text-[2rem] lg:text-[2.25rem]"
                  >
                    {item.shortTitle.toUpperCase()}
                  </p>
                  <p
                    data-ap-content
                    className="mt-3 max-w-[32ch] font-body text-[0.8125rem] leading-[1.75] text-[#92918D]"
                  >
                    {item.focus.join(" / ")}
                  </p>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
