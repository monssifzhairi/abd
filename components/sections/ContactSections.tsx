"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Copy, Check } from "lucide-react";
import { contactContent, siteConfig, getWhatsAppUrl } from "@/lib/config";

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
            scrollTrigger: { trigger: node, start: "top 86%" },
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
            { scale: 1.1 },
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

export function ContactHero() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-[#080808] pt-[calc(var(--header-height)+2.5rem)] md:pt-[calc(var(--header-height)+4rem)]"
      aria-labelledby="contact-heading"
    >
      <div className="container-shell">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-8">
            <div data-reveal="fade" className="section-index">
              <span className="section-index-line" />
              <span className="section-index-text">{contactContent.eyebrow}</span>
            </div>
            <h1
              id="contact-heading"
              data-reveal="headline"
              className="type-display-page text-[#F2F0EB]"
            >
              <span className="block overflow-hidden pb-[0.04em]">
                <span className="hl-line block">LET&apos;S BUILD</span>
              </span>
              <span className="block overflow-hidden pb-[0.04em]">
                <span className="hl-line block">SOMETHING</span>
              </span>
              <span className="block overflow-hidden pb-[0.04em]">
                <span className="hl-line block text-[#B58A55]">STRONGER.</span>
              </span>
            </h1>
          </div>
          <div className="lg:col-span-4 lg:pb-4">
            <p data-reveal="fade" className="type-body-lg max-w-md">
              {contactContent.intro}
            </p>
          </div>
        </div>
        <div data-reveal="line" className="mt-12 h-px w-full origin-left bg-[#292929] md:mt-16" />
      </div>
    </section>
  );
}

export function ContactBody() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  const [copied, setCopied] = useState(false);
  const [message, setMessage] = useState("");

  const whatsappUrl = getWhatsAppUrl();
  const hasWhatsApp = Boolean(whatsappUrl);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.links.instagram);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // fallback: no-op
    }
  };

  const whatsappHref = hasWhatsApp
    ? (() => {
        const base = getWhatsAppUrl();
        if (!message.trim()) return base;
        const digits = siteConfig.links.whatsappNumber.replace(/[^\d]/g, "");
        return `https://wa.me/${digits}?text=${encodeURIComponent(message.trim())}`;
      })()
    : "";

  return (
    <section
      ref={ref}
      className="overflow-hidden bg-[#080808] section-pad"
      aria-labelledby="contact-details-heading"
    >
      <div className="container-shell">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: image + note */}
          <div className="lg:col-span-5">
            <div
              data-reveal="image"
              className="relative aspect-[4/5] overflow-hidden bg-[#141414]"
            >
              <Image
                src={siteConfig.images.lifestyle[1]}
                alt="Abd El Ghafour — coaching lifestyle"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover grayscale brightness-[0.78] contrast-[1.08]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/70 via-[#080808]/10 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="font-serif text-[1.5rem] leading-[1.3] text-[#F2F0EB] sm:text-[1.8rem]">
                  &ldquo;Every journey starts with{" "}
                  <span className="italic text-[#B58A55]">a decision.</span>&rdquo;
                </p>
              </div>
            </div>

            <div data-reveal="fade" className="mt-8 flex items-start gap-4">
              <span className="mt-2 inline-block h-px w-8 flex-shrink-0 bg-[#B58A55]" />
              <div>
                <p className="font-body text-sm leading-[1.9] text-[#92918D]">
                  {contactContent.note}
                </p>
                <p className="mt-4 font-body text-[0.625rem] tracking-[0.2em] text-[#92918D]/80 uppercase">
                  {contactContent.availability}
                </p>
              </div>
            </div>
          </div>

          {/* Right: channels */}
          <div className="lg:col-span-6 lg:col-start-7">
            <div data-reveal="fade" className="section-index">
              <span className="section-index-line" />
              <span className="section-index-text">Get in touch</span>
            </div>

            <h2
              id="contact-details-heading"
              className="sr-only"
            >
              Contact details
            </h2>

            {/* Instagram */}
            <div data-reveal="fade" className="border-t border-[#292929]">
              <a
                href={siteConfig.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start justify-between gap-6 py-8 transition-colors duration-300"
              >
                <div className="min-w-0">
                  <p className="font-body text-[0.625rem] font-semibold tracking-[0.24em] text-[#92918D] uppercase">
                    Instagram
                  </p>
                  <p className="mt-3 font-display text-[2rem] leading-[0.95] tracking-[0.01em] text-[#F2F0EB] transition-colors duration-300 group-hover:text-[#B58A55] sm:text-[2.6rem]">
                    {siteConfig.links.instagramHandle.toUpperCase()}
                  </p>
                  <p className="mt-4 font-body text-sm leading-[1.8] text-[#92918D]">
                    Send a direct message to start the conversation.
                  </p>
                </div>
                <span className="mt-2 flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border border-[#292929] transition-all duration-500 group-hover:border-[#B58A55] group-hover:bg-[#B58A55]/[0.06]">
                  <ArrowUpRight className="h-4 w-4 text-[#F2F0EB] transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#B58A55]" />
                </span>
              </a>
            </div>

            {/* WhatsApp */}
            <div data-reveal="fade" className="border-t border-[#292929]">
              {hasWhatsApp ? (
                <a
                  href={whatsappHref || whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-6 py-8 transition-colors duration-300"
                >
                  <div className="min-w-0">
                    <p className="font-body text-[0.625rem] font-semibold tracking-[0.24em] text-[#92918D] uppercase">
                      WhatsApp
                    </p>
                    <p className="mt-3 font-display text-[2rem] leading-[0.95] tracking-[0.01em] text-[#F2F0EB] transition-colors duration-300 group-hover:text-[#B58A55] sm:text-[2.6rem]">
                      START A CHAT
                    </p>
                    <p className="mt-4 font-body text-sm leading-[1.8] text-[#92918D]">
                      Quick, direct, and personal. Message on WhatsApp.
                    </p>
                  </div>
                  <span className="mt-2 flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border border-[#292929] transition-all duration-500 group-hover:border-[#B58A55] group-hover:bg-[#B58A55]/[0.06]">
                    <ArrowUpRight className="h-4 w-4 text-[#F2F0EB] transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#B58A55]" />
                  </span>
                </a>
              ) : (
                <div className="py-8">
                  <div className="flex items-start justify-between gap-6">
                    <div className="min-w-0">
                      <p className="font-body text-[0.625rem] font-semibold tracking-[0.24em] text-[#92918D] uppercase">
                        WhatsApp
                      </p>
                      <p className="mt-3 font-display text-[2rem] leading-[0.95] tracking-[0.01em] text-[#F2F0EB]/35 sm:text-[2.6rem]">
                        NUMBER COMING SOON
                      </p>
                      <p className="mt-4 font-body text-sm leading-[1.8] text-[#92918D]">
                        WhatsApp contact will be available here once the coach&apos;s
                        number is added to the site configuration.
                      </p>
                    </div>
                    <span className="mt-2 flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border border-[#292929]">
                      <ArrowUpRight className="h-4 w-4 text-[#92918D]/50" />
                    </span>
                  </div>
                  <p className="mt-5 inline-flex items-center gap-2 border border-[#292929] px-4 py-3 font-body text-[0.625rem] tracking-[0.14em] text-[#92918D]">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#B58A55]/70" />
                    Configure in <code className="font-mono text-[0.6rem] text-[#F2F0EB]/70">lib/config.ts</code>
                  </p>
                </div>
              )}
            </div>

            {/* Message composer */}
            <div data-reveal="fade" className="border-t border-[#292929] pt-8">
              <p className="font-body text-[0.625rem] font-semibold tracking-[0.24em] text-[#92918D] uppercase">
                Your message
              </p>
              <p className="mt-3 font-body text-sm leading-[1.8] text-[#92918D]">
                Write a short message. We&apos;ll open WhatsApp with it ready to send
                {hasWhatsApp ? "." : " once the number is configured."}
              </p>
              <div className="mt-5">
                <label htmlFor="contact-message" className="sr-only">
                  Your message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Hello Abd El Ghafour, I’d like to start coaching..."
                  className="w-full resize-none border border-[#292929] bg-[#101010] px-5 py-4 font-body text-sm leading-[1.8] text-[#F2F0EB] placeholder:text-[#92918D]/45 transition-colors duration-300 focus:border-[#B58A55] focus:outline-none"
                />
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-4">
                {hasWhatsApp ? (
                  <a
                    href={whatsappHref || whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-solid"
                  >
                    <span>Send on WhatsApp</span>
                    <ArrowUpRight className="btn-arrow h-4 w-4" />
                  </a>
                ) : (
                  <a
                    href={siteConfig.links.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-solid"
                  >
                    <span>Message on Instagram</span>
                    <ArrowUpRight className="btn-arrow h-4 w-4" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 border border-[#292929] px-5 py-[1.1rem] font-body text-[0.6875rem] font-semibold tracking-[0.2em] text-[#92918D] uppercase transition-all duration-300 hover:border-[#B58A55] hover:text-[#F2F0EB]"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-[#B58A55]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span>{copied ? "Instagram copied" : "Copy Instagram"}</span>
                </button>
              </div>
            </div>

            {/* Location / meta */}
            <div
              data-reveal="fade"
              className="mt-10 grid grid-cols-1 gap-6 border-t border-[#292929] pt-8 sm:grid-cols-2"
            >
              <div>
                <p className="font-body text-[0.625rem] font-semibold tracking-[0.22em] text-[#92918D] uppercase">
                  Location
                </p>
                <p className="mt-3 font-body text-sm text-[#F2F0EB]">
                  {siteConfig.brand.location}
                </p>
              </div>
              <div>
                <p className="font-body text-[0.625rem] font-semibold tracking-[0.22em] text-[#92918D] uppercase">
                  Focus
                </p>
                <p className="mt-3 font-body text-sm text-[#F2F0EB]">
                  Private coaching &amp; performance
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
