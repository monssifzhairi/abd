"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { homeContent, siteConfig } from "@/lib/config";

gsap.registerPlugin(ScrollTrigger);

export function Philosophy() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Header reveal
      gsap.fromTo(
        "[data-ph-eyebrow]",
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
        "[data-ph-headline] .ph-line",
        { yPercent: 120, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.1,
          stagger: 0.1,
          ease: "power4.out",
          scrollTrigger: { trigger: "[data-ph-headline]", start: "top 80%" },
        }
      );

      // Image reveal
      gsap.fromTo(
        "[data-ph-image-wrap]",
        { clipPath: "inset(12% 12% 12% 12%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.4,
          ease: "power3.inOut",
          scrollTrigger: { trigger: "[data-ph-image-wrap]", start: "top 78%" },
        }
      );

      gsap.fromTo(
        "[data-ph-image]",
        { scale: 1.15 },
        {
          scale: 1,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: { trigger: "[data-ph-image-wrap]", start: "top 78%" },
        }
      );

      // Body
      gsap.fromTo(
        "[data-ph-body]",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-ph-body-wrap]", start: "top 80%" },
        }
      );

      // Accent rule
      gsap.fromTo(
        "[data-ph-rule]",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.1,
          ease: "power3.inOut",
          scrollTrigger: { trigger: "[data-ph-rule]", start: "top 85%" },
        }
      );

      // Parallax on image
      gsap.to("[data-ph-image]", {
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-ph-image-wrap]",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const { philosophy } = homeContent;

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#080808] section-pad"
      aria-labelledby="philosophy-heading"
    >
      <div className="container-shell">
        {/* Eyebrow */}
        <div data-ph-eyebrow className="section-index">
          <span className="section-index-line" />
          <span className="section-index-text">{philosophy.eyebrow}</span>
          <span className="ml-auto hidden font-body text-[0.625rem] tracking-[0.2em] text-[#92918D]/60 sm:inline">
            02 / 04
          </span>
        </div>

        {/* Headline */}
        <h2
          id="philosophy-heading"
          data-ph-headline
          className="type-display-section max-w-[1200px] text-[#F2F0EB]"
        >
          <span className="block overflow-hidden pb-[0.04em]">
            <span className="ph-line block">DISCIPLINE IS A</span>
          </span>
          <span className="block overflow-hidden pb-[0.04em]">
            <span className="ph-line block text-[#B58A55]">LIFESTYLE.</span>
          </span>
        </h2>

        {/* Content grid */}
        <div className="mt-12 grid grid-cols-1 gap-10 md:mt-16 lg:mt-20 lg:grid-cols-12 lg:gap-8 xl:gap-12">
          {/* Image */}
          <div className="lg:col-span-5 xl:col-span-5">
            <div
              data-ph-image-wrap
              className="relative aspect-[4/5] overflow-hidden bg-[#141414]"
            >
              <div data-ph-image className="absolute inset-0 h-[116%] w-full -top-[8%]">
                <Image
                  src={siteConfig.images.editorial}
                  alt="Abd El Ghafour — editorial training atmosphere"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover grayscale brightness-[0.82] contrast-[1.08]"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/55 via-transparent to-transparent" />
              {/* Corner mark */}
              <div className="absolute bottom-5 left-5 z-10">
                <span className="font-body text-[0.5625rem] tracking-[0.24em] text-[#F2F0EB]/60 uppercase">
                  The standard is the work
                </span>
              </div>
            </div>
          </div>

          {/* Text */}
          <div
            data-ph-body-wrap
            className="flex flex-col justify-end lg:col-span-6 lg:col-start-7 xl:col-span-6 xl:col-start-7"
          >
            <div className="max-w-xl">
              <p
                data-ph-body
                className="font-serif text-[1.65rem] leading-[1.35] tracking-[-0.01em] text-[#F2F0EB] sm:text-[2rem] md:text-[2.35rem]"
              >
                Performance is not a moment.{" "}
                <span className="text-[#B58A55] italic">It’s a practice.</span>
              </p>

              <div
                data-ph-rule
                className="my-8 h-px w-full origin-left bg-[#292929] md:my-10"
              />

              {philosophy.body.map((paragraph, i) => (
                <p
                  key={i}
                  data-ph-body
                  className="type-body mt-6 first:mt-0"
                >
                  {paragraph}
                </p>
              ))}

              <div data-ph-body className="mt-10 flex items-center gap-4">
                <span className="h-px w-8 bg-[#B58A55]" />
                <span className="font-body text-[0.625rem] font-semibold tracking-[0.24em] text-[#F2F0EB] uppercase">
                  {siteConfig.brand.name}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
