"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { siteConfig, getWhatsAppUrl } from "@/lib/config";

const navLinks = siteConfig.nav;

export function Navigation() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuTl = useRef<gsap.core.Timeline | null>(null);
  const lastScroll = useRef(0);

  // Scroll behavior: background + hide/show
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);

      // Hide on scroll down, show on scroll up (after some distance)
      const delta = y - lastScroll.current;
      if (y > 120 && delta > 6 && !menuOpen) {
        setHidden(true);
      } else if (delta < -6) {
        setHidden(false);
      }
      lastScroll.current = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  // Lock scroll when menu open
  useEffect(() => {
    const lenis = (window as Window & { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    if (menuOpen) {
      document.body.style.overflow = "hidden";
      lenis?.stop();
    } else {
      document.body.style.overflow = "";
      lenis?.start();
    }
    return () => {
      document.body.style.overflow = "";
      lenis?.start();
    };
  }, [menuOpen]);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
    setHidden(false);
  }, [pathname]);

  // Escape closes menu
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Close menu when crossing to desktop breakpoint
  useEffect(() => {
    const mql = window.matchMedia("(min-width: 1024px)");
    const handler = (e: MediaQueryListEvent) => {
      if (e.matches) setMenuOpen(false);
    };
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  // Menu animation
  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (menuTl.current) {
      menuTl.current.kill();
      menuTl.current = null;
    }

    if (menuOpen) {
      gsap.set(menu, { display: "flex", pointerEvents: "auto" });
      if (prefersReduced) {
        gsap.set(menu, { opacity: 1 });
        gsap.set(menu.querySelectorAll("[data-menu-item]"), { opacity: 1, y: 0 });
        gsap.set(menu.querySelectorAll("[data-menu-meta]"), { opacity: 1, y: 0 });
        return;
      }

      const tl = gsap.timeline();
      tl.fromTo(
        menu,
        { opacity: 0 },
        { opacity: 1, duration: 0.5, ease: "power2.out" }
      );
      tl.fromTo(
        menu.querySelectorAll("[data-menu-line]"),
        { scaleX: 0 },
        { scaleX: 1, duration: 0.9, ease: "power3.out", stagger: 0.06 },
        0.05
      );
      tl.fromTo(
        menu.querySelectorAll("[data-menu-item]"),
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.07,
        },
        0.1
      );
      tl.fromTo(
        menu.querySelectorAll("[data-menu-meta]"),
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power2.out", stagger: 0.05 },
        0.35
      );
      menuTl.current = tl;
    } else {
      if (prefersReduced) {
        gsap.set(menu, { display: "none", pointerEvents: "none", opacity: 0 });
        return;
      }
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(menu, { display: "none", pointerEvents: "none" });
        },
      });
      tl.to(menu.querySelectorAll("[data-menu-item]"), {
        y: -30,
        opacity: 0,
        duration: 0.35,
        ease: "power2.in",
        stagger: 0.03,
      });
      tl.to(
        menu,
        { opacity: 0, duration: 0.4, ease: "power2.in" },
        0.1
      );
      menuTl.current = tl;
    }
  }, [menuOpen]);

  const toggleMenu = useCallback(() => setMenuOpen((v) => !v), []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed top-0 left-0 right-0 z-[200] transition-all duration-500 ${
          hidden ? "-translate-y-full" : "translate-y-0"
        }`}
        style={{
          backgroundColor:
            scrolled || menuOpen ? "rgba(8, 8, 8, 0.88)" : "transparent",
          backdropFilter: scrolled || menuOpen ? "blur(14px)" : "none",
          WebkitBackdropFilter: scrolled || menuOpen ? "blur(14px)" : "none",
          borderBottom:
            scrolled || menuOpen
              ? "1px solid rgba(41, 41, 41, 0.9)"
              : "1px solid transparent",
        }}
      >
        <div className="container-shell flex h-[var(--header-height)] items-center justify-between">
          {/* Brand */}
          <Link
            href="/"
            className="group relative z-[210] flex items-center gap-3"
            aria-label="ABD EL GHAFOUR — Home"
            onClick={() => setMenuOpen(false)}
          >
            <span className="font-serif text-[1.6rem] leading-none tracking-[0.08em] text-[#F2F0EB] transition-colors duration-300 group-hover:text-[#B58A55]">
              AG
            </span>
            <span className="hidden h-[1px] w-5 bg-[#B58A55]/70 sm:block" />
            <span className="hidden font-body text-[0.6rem] font-semibold tracking-[0.28em] text-[#92918D] sm:block">
              ABD EL GHAFOUR
            </span>
          </Link>

          {/* Desktop nav */}
          <nav
            className="hidden items-center gap-8 lg:flex"
            aria-label="Primary navigation"
          >
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`group relative py-2 font-body text-[0.625rem] font-semibold tracking-[0.24em] transition-colors duration-300 ${
                    active ? "text-[#F2F0EB]" : "text-[#92918D] hover:text-[#F2F0EB]"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-[1px] bg-[#B58A55] transition-all duration-500 ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Menu toggle (mobile/tablet) */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={toggleMenu}
            className="group relative z-[210] flex items-center gap-3 py-3 lg:hidden"
          >
            <span className="hidden font-body text-[0.625rem] font-semibold tracking-[0.24em] text-[#92918D] transition-colors duration-300 group-hover:text-[#F2F0EB] sm:block">
              {menuOpen ? "CLOSE" : "MENU"}
            </span>
            <span className="relative flex h-4 w-7 flex-col justify-between">
              <span
                className={`block h-px w-full bg-[#F2F0EB] transition-all duration-400 origin-center ${
                  menuOpen ? "translate-y-[7.5px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-px w-full bg-[#F2F0EB] transition-all duration-400 origin-right ${
                  menuOpen ? "scale-x-0 opacity-0" : "scale-x-100 opacity-100"
                }`}
              />
              <span
                className={`block h-px w-full bg-[#F2F0EB] transition-all duration-400 origin-center ${
                  menuOpen ? "-translate-y-[7.5px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      {/* Full-screen menu */}
      <div
        ref={menuRef}
        id="site-menu"
        aria-hidden={!menuOpen}
        className="fixed inset-0 z-[190] hidden flex-col bg-[#080808]"
        style={{ pointerEvents: "none" }}
      >
        <div className="container-shell flex h-full flex-col justify-between pb-10 pt-[calc(var(--header-height)+2rem)] md:pb-14 md:pt-[calc(var(--header-height)+3rem)]">
          <div className="grid flex-1 grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
            {/* Links */}
            <nav
              className="flex flex-col justify-center lg:col-span-8"
              aria-label="Mobile navigation"
            >
              <p
                data-menu-meta
                className="mb-8 font-body text-[0.625rem] font-semibold tracking-[0.3em] text-[#92918D]"
              >
                NAVIGATION
              </p>
              <ul className="space-y-1">
                {navLinks.map((link, i) => {
                  const active = isActive(link.href);
                  return (
                    <li key={link.href} className="overflow-hidden">
                      <div data-menu-item>
                        <Link
                          href={link.href}
                          onClick={() => setMenuOpen(false)}
                          className="group inline-flex items-baseline gap-4 py-2 md:gap-6"
                        >
                          <span className="font-body text-[0.625rem] font-semibold tracking-[0.2em] text-[#B58A55]">
                            0{i + 1}
                          </span>
                          <span
                            className={`font-display text-[clamp(2.8rem,10vw,7.5rem)] leading-[0.9] tracking-[-0.01em] transition-colors duration-400 ${
                              active
                                ? "text-[#F2F0EB]"
                                : "text-[#F2F0EB]/35 group-hover:text-[#F2F0EB]"
                            }`}
                          >
                            {link.label}
                          </span>
                        </Link>
                      </div>
                      <div
                        data-menu-line
                        className="mt-2 h-px w-full origin-left bg-[#292929]"
                      />
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Meta */}
            <div className="flex flex-col justify-end gap-8 lg:col-span-4 lg:items-end lg:pb-6 lg:text-right">
              <div data-menu-meta>
                <p className="mb-3 font-body text-[0.625rem] font-semibold tracking-[0.24em] text-[#92918D]">
                  INSTAGRAM
                </p>
                <a
                  href={siteConfig.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-sm tracking-[0.02em] text-[#F2F0EB] transition-colors duration-300 hover:text-[#B58A55]"
                >
                  {siteConfig.links.instagramHandle}
                </a>
              </div>
              <div data-menu-meta>
                <p className="mb-3 font-body text-[0.625rem] font-semibold tracking-[0.24em] text-[#92918D]">
                  WHATSAPP
                </p>
                {getWhatsAppUrl() ? (
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-sm tracking-[0.02em] text-[#F2F0EB] transition-colors duration-300 hover:text-[#B58A55]"
                  >
                    {siteConfig.links.whatsappDisplay}
                  </a>
                ) : (
                  <span className="font-body text-sm tracking-[0.02em] text-[#92918D]">
                    Available soon
                  </span>
                )}
              </div>
              <div data-menu-meta>
                <p className="mb-3 font-body text-[0.625rem] font-semibold tracking-[0.24em] text-[#92918D]">
                  LOCATION
                </p>
                <p className="font-body text-sm tracking-[0.02em] text-[#F2F0EB]">
                  {siteConfig.brand.location}
                </p>
              </div>
              <div data-menu-meta>
                <p className="font-serif text-[1.35rem] italic leading-snug text-[#92918D]">
                  Forged by discipline.
                  <br />
                  <span className="text-[#F2F0EB]">Defined by performance.</span>
                </p>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div
            data-menu-meta
            className="mt-10 flex flex-col gap-4 border-t border-[#292929] pt-6 sm:flex-row sm:items-center sm:justify-between"
          >
            <p className="font-body text-[0.625rem] tracking-[0.18em] text-[#92918D]">
              © {new Date().getFullYear()} {siteConfig.brand.name}
            </p>
            <p className="font-body text-[0.625rem] tracking-[0.18em] text-[#92918D]">
              PERSONAL FITNESS COACH
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
