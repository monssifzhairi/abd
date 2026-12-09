"use client";

import { useEffect, useRef } from "react";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!isFinePointer || prefersReduced) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    document.documentElement.classList.add("has-custom-cursor");

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let raf = 0;
    let visible = false;

    const show = () => {
      if (visible) return;
      visible = true;
      dot.style.opacity = "1";
      ring.style.opacity = "1";
    };

    const hide = () => {
      visible = false;
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    };

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
      show();
    };

    const onLeave = () => hide();
    const onEnter = () => show();

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest(
        "a, button, [role='button'], input, textarea, select, [data-cursor='hover']"
      );
      if (interactive) {
        ring.classList.add("is-hover");
        dot.classList.add("is-hover");
      } else {
        ring.classList.remove("is-hover");
        dot.classList.remove("is-hover");
      }
    };

    const loop = () => {
      // Lerp ring toward mouse
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
      raf = window.requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    raf = window.requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      window.cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="cursor-dot pointer-events-none fixed left-0 top-0 z-[10050] hidden md:block"
        style={{ opacity: 0 }}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="cursor-ring pointer-events-none fixed left-0 top-0 z-[10050] hidden md:block"
        style={{ opacity: 0 }}
      />
      <style jsx global>{`
        @media (pointer: fine) {
          .has-custom-cursor,
          .has-custom-cursor body,
          .has-custom-cursor a,
          .has-custom-cursor button,
          .has-custom-cursor [role="button"] {
            cursor: none !important;
          }
        }
        .cursor-dot {
          width: 6px;
          height: 6px;
          border-radius: 999px;
          background: #b58a55;
          transition: opacity 0.25s ease, width 0.25s ease, height 0.25s ease,
            background-color 0.25s ease;
          will-change: transform;
          mix-blend-mode: normal;
        }
        .cursor-dot.is-hover {
          width: 4px;
          height: 4px;
          background: #f2f0eb;
        }
        .cursor-ring {
          width: 36px;
          height: 36px;
          border-radius: 999px;
          border: 1px solid rgba(242, 240, 235, 0.38);
          transition: opacity 0.25s ease, width 0.35s cubic-bezier(0.16, 1, 0.3, 1),
            height 0.35s cubic-bezier(0.16, 1, 0.3, 1),
            background-color 0.35s ease, border-color 0.35s ease;
          will-change: transform;
        }
        .cursor-ring.is-hover {
          width: 58px;
          height: 58px;
          background: rgba(181, 138, 85, 0.08);
          border-color: rgba(181, 138, 85, 0.6);
        }
        @media (pointer: coarse), (prefers-reduced-motion: reduce) {
          .cursor-dot,
          .cursor-ring {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
}
