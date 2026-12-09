"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export function RouteTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  useEffect(() => {
    // Scroll to top on route change (Lenis-aware)
    const lenis = (window as Window & { __lenis?: { scrollTo: (v: number, opts?: { immediate?: boolean }) => void } }).__lenis;
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    }

    const el = containerRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      el.style.opacity = "1";
      return;
    }

    // Skip heavy animation on very first mount (preloader handles intro on home)
    if (first.current) {
      first.current = false;
      gsap.set(el, { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    }, el);

    return () => ctx.revert();
  }, [pathname]);

  return (
    <div ref={containerRef} className="route-transition" style={{ opacity: 1 }}>
      {children}
    </div>
  );
}
