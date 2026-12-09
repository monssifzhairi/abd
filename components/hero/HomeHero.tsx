"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowDown, ArrowRight } from "lucide-react";
import { homeContent, siteConfig } from "@/lib/config";

export function HomeHero() {
  const rootRef = useRef<HTMLDivElement>(null);
  const preloaderRef = useRef<HTMLDivElement>(null);
  // Default to showing preloader in SSR to avoid first-visit hero flash.
  const [showPreloader, setShowPreloader] = useState<boolean>(true);
  const [decided, setDecided] = useState<boolean>(false);

  // Determine preloader on mount (client only)
  useEffect(() => {
    const seen = sessionStorage.getItem("ag_preloader_seen");
    setShowPreloader(!seen);
    setDecided(true);
  }, []);

  // Orchestrate animations once we know whether to show preloader
  useEffect(() => {
    if (!decided) return;
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const lenis = (
      window as Window & {
        __lenis?: { stop: () => void; start: () => void };
      }
    ).__lenis;

    const ctx = gsap.context(() => {
      const heroImage = "[data-hero-image]";
      const heroOverlay = "[data-hero-overlay]";
      const heroEyebrow = "[data-hero-eyebrow]";
      const heroLine = "[data-hero-line]";
      const heroTitleLine = "[data-hero-title-line]";
      const heroStatement = "[data-hero-statement]";
      const heroCta = "[data-hero-cta]";
      const heroMeta = "[data-hero-meta]";
      const heroScroll = "[data-hero-scroll]";

      if (prefersReduced) {
        // Ensure everything is visible
        gsap.set(
          [
            heroImage,
            heroOverlay,
            heroEyebrow,
            heroLine,
            heroTitleLine,
            heroStatement,
            heroCta,
            heroMeta,
            heroScroll,
          ],
          { clearProps: "all", opacity: 1 }
        );
        if (preloaderRef.current) {
          gsap.set(preloaderRef.current, { display: "none" });
        }
        sessionStorage.setItem("ag_preloader_seen", "1");
        return;
      }

      // Initial states for hero
      gsap.set(heroImage, { scale: 1.08, opacity: 0.6 });
      gsap.set(heroOverlay, { opacity: 0.25 });
      gsap.set(heroEyebrow, { y: 24, opacity: 0 });
      gsap.set(heroLine, { scaleX: 0 });
      gsap.set(heroTitleLine, { yPercent: 110, opacity: 0 });
      gsap.set(heroStatement, { y: 30, opacity: 0 });
      gsap.set(heroCta, { y: 20, opacity: 0 });
      gsap.set(heroMeta, { opacity: 0 });
      gsap.set(heroScroll, { opacity: 0, y: -10 });

      const playHero = () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.to(heroImage, {
          scale: 1,
          opacity: 1,
          duration: 1.8,
          ease: "power2.out",
        })
          .to(
            heroOverlay,
            { opacity: 1, duration: 1.4, ease: "power2.out" },
            0
          )
          .to(heroEyebrow, { y: 0, opacity: 1, duration: 0.9 }, 0.35)
          .to(
            heroLine,
            { scaleX: 1, duration: 1.1, ease: "power3.inOut" },
            0.4
          )
          .to(
            heroTitleLine,
            {
              yPercent: 0,
              opacity: 1,
              duration: 1.2,
              stagger: 0.12,
              ease: "power4.out",
            },
            0.45
          )
          .to(heroStatement, { y: 0, opacity: 1, duration: 1.0 }, 0.9)
          .to(
            heroCta,
            { y: 0, opacity: 1, duration: 0.8, stagger: 0.1 },
            1.05
          )
          .to(heroMeta, { opacity: 1, duration: 1.0, stagger: 0.1 }, 1.1)
          .to(heroScroll, { opacity: 1, y: 0, duration: 0.8 }, 1.3);
        return tl;
      };

      if (!showPreloader || !preloaderRef.current) {
        // No preloader: play hero immediately
        playHero();
        return;
      }

      // Preloader sequence
      const preloader = preloaderRef.current;
      document.body.style.overflow = "hidden";
      lenis?.stop();

      const tl = gsap.timeline({
        onComplete: () => {
          sessionStorage.setItem("ag_preloader_seen", "1");
          document.body.style.overflow = "";
          lenis?.start();
          gsap.set(preloader, { display: "none" });
        },
      });

      tl.set("[data-pl-monogram]", { opacity: 0, y: 18 })
        .set("[data-pl-rule]", { scaleX: 0, opacity: 0 })
        .set("[data-pl-name]", { opacity: 0, y: 12 })
        .set("[data-pl-tag]", { opacity: 0 })
        .set("[data-pl-progress]", { scaleX: 0 })
        .set("[data-pl-corner]", { opacity: 0, scale: 0.85 })
        .set("[data-pl-sub]", { opacity: 0 });

      tl.to("[data-pl-monogram]", {
        opacity: 1,
        y: 0,
        duration: 1.0,
        ease: "power3.out",
      })
        .to(
          "[data-pl-rule]",
          { scaleX: 1, opacity: 1, duration: 0.9, ease: "power3.inOut" },
          0.25
        )
        .to(
          "[data-pl-name]",
          { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
          0.45
        )
        .to(
          "[data-pl-tag]",
          { opacity: 1, duration: 0.8, ease: "power2.out" },
          0.65
        )
        .to("[data-pl-sub]", { opacity: 1, duration: 0.8, ease: "power2.out" }, 0.75)
        .to(
          "[data-pl-corner]",
          {
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: "power2.out",
            stagger: 0.1,
          },
          0.2
        )
        .to(
          "[data-pl-progress]",
          { scaleX: 1, duration: 1.7, ease: "power1.inOut" },
          0.2
        )
        // hold
        .to({}, { duration: 0.3 })
        // exit preloader
        .to("[data-pl-content]", {
          opacity: 0,
          y: -30,
          duration: 0.65,
          ease: "power3.inOut",
        })
        .to(
          preloader,
          {
            yPercent: -100,
            duration: 0.95,
            ease: "power4.inOut",
          },
          "<0.15"
        );

      // Start hero reveal slightly before preloader fully exits
      tl.add(playHero(), "-=0.55");
    }, root);

    return () => {
      ctx.revert();
      document.body.style.overflow = "";
      lenis?.start();
    };
  }, [decided, showPreloader]);

  const { hero } = homeContent;

  return (
    <div ref={rootRef} className="relative bg-[#080808]">
      {/* PRELOADER */}
      {showPreloader && (
        <div
          ref={preloaderRef}
          data-preloader-overlay
          className="fixed inset-0 z-[500] flex items-center justify-center bg-[#080808]"
          aria-label="Loading"
          role="status"
        >
          <div
            data-pl-content
            className="relative flex flex-col items-center px-6 text-center"
          >
            {/* Corner accents */}
            <span
              data-pl-corner
              className="absolute -left-8 -top-10 hidden h-10 w-10 border-l border-t border-[#B58A55]/60 sm:block md:-left-16 md:-top-14 md:h-14 md:w-14"
            />
            <span
              data-pl-corner
              className="absolute -bottom-10 -right-8 hidden h-10 w-10 border-b border-r border-[#B58A55]/60 sm:block md:-bottom-14 md:-right-16 md:h-14 md:w-14"
            />

            <p
              data-pl-tag
              className="mb-8 font-body text-[0.625rem] font-semibold tracking-[0.35em] text-[#92918D]"
            >
              PERSONAL FITNESS COACH
            </p>

            <div className="overflow-hidden">
              <p
                data-pl-monogram
                className="font-serif text-[5.5rem] leading-none tracking-[0.08em] text-[#F2F0EB] sm:text-[7rem] md:text-[8.5rem]"
              >
                AG
              </p>
            </div>

            <div
              data-pl-rule
              className="my-7 h-px w-28 origin-center bg-[#B58A55] sm:w-40"
            />

            <p
              data-pl-name
              className="font-body text-[0.6875rem] font-semibold tracking-[0.32em] text-[#F2F0EB]"
            >
              ABD EL GHAFOUR
            </p>

            <p
              data-pl-sub
              className="mt-6 font-serif text-[1rem] italic tracking-[0.04em] text-[#92918D]"
            >
              The Art of Performance
            </p>
          </div>

          {/* Progress line */}
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#141414]">
            <div
              data-pl-progress
              className="h-full w-full origin-left bg-[#B58A55]"
            />
          </div>

          {/* Bottom meta */}
          <div className="absolute bottom-8 left-6 right-6 flex items-center justify-between sm:left-10 sm:right-10">
            <span className="font-body text-[0.5625rem] tracking-[0.25em] text-[#92918D]/70">
              KENITRA, MOROCCO
            </span>
            <span className="font-body text-[0.5625rem] tracking-[0.25em] text-[#92918D]/70">
              © {new Date().getFullYear()}
            </span>
          </div>
        </div>
      )}

      {/* HERO */}
      <section
        className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#080808]"
        aria-label="Introduction"
      >
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <div data-hero-image className="absolute inset-0 h-full w-full will-change-transform">
            <Image
              src={siteConfig.images.hero}
              alt="Abd El Ghafour — personal fitness coach, editorial portrait"
              fill
              priority
              sizes="100vw"
              className="object-cover object-[center_22%] grayscale brightness-[0.72] contrast-[1.08]"
            />
          </div>

          {/* Overlays */}
          <div data-hero-overlay className="absolute inset-0">
            {/* Bottom gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/45 to-[#080808]/10" />
            {/* Left gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/88 via-[#080808]/38 to-transparent" />
            {/* Top vignette */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/55 via-transparent to-transparent" />
            {/* Right edge fade for text readability balance */}
            <div className="absolute inset-y-0 right-0 w-[20%] bg-gradient-to-l from-[#080808]/30 to-transparent" />
            {/* Subtle accent glow */}
            <div className="absolute right-[10%] top-[20%] h-[40vh] w-[40vh] rounded-full bg-[#B58A55]/[0.06] blur-[120px]" />
          </div>
        </div>

        {/* Vertical side label (desktop) */}
        <div
          data-hero-meta
          className="absolute left-6 top-1/2 z-10 hidden -translate-y-1/2 xl:left-8 xl:flex"
        >
          <p className="origin-center -rotate-180 font-body text-[0.5625rem] font-semibold tracking-[0.35em] text-[#F2F0EB]/55 [writing-mode:vertical-rl]">
            PERSONAL FITNESS COACH
          </p>
        </div>

        {/* Right side index (desktop) */}
        <div
          data-hero-meta
          className="absolute right-6 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-end gap-6 xl:right-8 xl:flex"
        >
          <span className="font-body text-[0.5625rem] tracking-[0.28em] text-[#F2F0EB]/55 [writing-mode:vertical-rl] rotate-180">
            01 / 04
          </span>
          <span className="h-16 w-px bg-[#F2F0EB]/20" />
        </div>

        {/* Content */}
        <div className="container-shell relative z-10 pb-10 pt-[calc(var(--header-height)+2rem)] sm:pb-14 md:pb-16 lg:pb-20">
          <div className="max-w-[1280px]">
            {/* Eyebrow */}
            <div className="mb-6 flex items-center gap-4 sm:mb-8">
              <span
                data-hero-line
                className="inline-block h-px w-10 origin-left bg-[#B58A55] sm:w-14"
              />
              <p
                data-hero-eyebrow
                className="font-body text-[0.625rem] font-semibold tracking-[0.3em] text-[#F2F0EB]/80 uppercase sm:text-[0.6875rem]"
              >
                {hero.eyebrow}
              </p>
            </div>

            {/* Title */}
            <h1 className="type-display-hero text-[#F2F0EB]">
              <span className="block overflow-hidden pb-[0.04em]">
                <span data-hero-title-line className="block">
                  ABD EL
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.04em]">
                <span data-hero-title-line className="block text-[#F2F0EB]">
                  GHAFOUR
                </span>
              </span>
            </h1>

            {/* Statement + CTAs */}
            <div className="mt-8 flex flex-col gap-8 md:mt-10 md:flex-row md:items-end md:justify-between md:gap-10">
              <div data-hero-statement className="max-w-md">
                <p className="font-body text-[0.8125rem] font-medium leading-[1.9] tracking-[0.14em] text-[#F2F0EB]/78 uppercase sm:text-[0.875rem]">
                  <span className="block">Forged by discipline.</span>
                  <span className="block text-[#B58A55]">Defined by performance.</span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-5 sm:gap-7">
                <Link
                  href={hero.primaryCta.href}
                  data-hero-cta
                  className="btn-outline"
                >
                  <span>{hero.primaryCta.label}</span>
                  <ArrowRight className="btn-arrow h-4 w-4" />
                </Link>
                <Link
                  href={hero.secondaryCta.href}
                  data-hero-cta
                  className="btn-primary"
                >
                  <span>{hero.secondaryCta.label}</span>
                  <ArrowRight className="btn-arrow h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-10 flex items-end justify-between gap-6 border-t border-[#F2F0EB]/10 pt-5 md:mt-14">
            <div data-hero-meta className="flex items-center gap-6">
              <span className="font-body text-[0.5625rem] tracking-[0.22em] text-[#92918D] uppercase">
                Kenitra, Morocco
              </span>
              <span className="hidden h-px w-6 bg-[#92918D]/40 sm:inline-block" />
              <span className="hidden font-body text-[0.5625rem] tracking-[0.22em] text-[#92918D] uppercase sm:inline-block">
                Strength &bull; Discipline &bull; Performance
              </span>
            </div>

            <div data-hero-scroll className="flex items-center gap-3">
              <span className="font-body text-[0.5625rem] tracking-[0.24em] text-[#92918D] uppercase">
                {hero.scrollLabel}
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F2F0EB]/15">
                <ArrowDown
                  className="h-3.5 w-3.5 text-[#F2F0EB]/70 animate-bounce"
                  style={{ animationDuration: "2s" }}
                />
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
