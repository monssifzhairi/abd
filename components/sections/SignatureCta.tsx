"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { homeContent, siteConfig } from "@/lib/config";

gsap.registerPlugin(ScrollTrigger);

export function SignatureCta() {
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
        "[data-cta-eyebrow]",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 75%" },
        }
      );

      gsap.fromTo(
        "[data-cta-headline] .cta-line",
        { yPercent: 120, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.15,
          stagger: 0.1,
          ease: "power4.out",
          scrollTrigger: { trigger: "[data-cta-headline]", start: "top 78%" },
        }
      );

      gsap.fromTo(
        "[data-cta-body]",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-cta-body]", start: "top 85%" },
        }
      );

      gsap.fromTo(
        "[data-cta-action]",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-cta-action]", start: "top 88%" },
        }
      );

      // Parallax image
      gsap.to("[data-cta-bg]", {
        yPercent: -10,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const { signatureCta } = homeContent;

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#080808]"
      aria-labelledby="signature-cta-heading"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <div data-cta-bg className="absolute inset-0 h-[120%] -top-[10%] w-full">
          <Image
            src={siteConfig.images.lifestyle[0]}
            alt="Abd El Ghafour training atmosphere"
            fill
            sizes="100vw"
            className="object-cover object-center grayscale brightness-[0.35] contrast-[1.1]"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/90 via-[#080808]/70 to-[#080808]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/60" />
      </div>

      <div className="container-shell relative z-10 section-pad">
        <div className="grid min-h-[60vh] grid-cols-1 items-end gap-10 py-8 lg:grid-cols-12 lg:gap-8 lg:py-10">
          <div className="lg:col-span-9">
            <div data-cta-eyebrow className="section-index">
              <span className="section-index-line" />
              <span className="section-index-text">{signatureCta.eyebrow}</span>
              <span className="ml-auto hidden font-body text-[0.625rem] tracking-[0.2em] text-[#92918D]/60 sm:inline">
                04 / 04
              </span>
            </div>

            <h2
              id="signature-cta-heading"
              data-cta-headline
              className="type-display-section text-[#F2F0EB]"
            >
              <span className="block overflow-hidden pb-[0.04em]">
                <span className="cta-line block">YOUR NEXT</span>
              </span>
              <span className="block overflow-hidden pb-[0.04em]">
                <span className="cta-line block">CHAPTER STARTS</span>
              </span>
              <span className="block overflow-hidden pb-[0.04em]">
                <span className="cta-line block text-[#B58A55]">WITH A DECISION.</span>
              </span>
            </h2>

            <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <p
                data-cta-body
                className="max-w-md font-serif text-[1.35rem] leading-[1.5] text-[#F2F0EB]/80 sm:text-[1.6rem]"
              >
                {signatureCta.body}
              </p>

              <div data-cta-action>
                <Link href={signatureCta.cta.href} className="btn-solid group">
                  <span>{signatureCta.cta.label}</span>
                  <ArrowRight className="btn-arrow h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          <div className="hidden lg:col-span-3 lg:flex lg:justify-end">
            <div className="text-right">
              <p className="font-display text-[5rem] leading-none text-[#F2F0EB]/[0.06]">
                AG
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
