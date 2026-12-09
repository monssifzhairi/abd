"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function MagneticButtons() {
  const pathname = usePathname();

  useEffect(() => {
    const isFine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFine || reduced) return;

    const selector = ".btn-primary, .btn-outline, .btn-solid, [data-magnetic]";
    let active: HTMLElement | null = null;

    const reset = (el: HTMLElement) => {
      el.style.translate = "0px 0px";
      el.style.transition =
        "translate 0.6s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.5s ease, color 0.5s ease, background-color 0.5s ease, opacity 0.5s ease";
    };

    const onMove = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest?.(
        selector
      ) as HTMLElement | null;
      if (target !== active) {
        if (active) reset(active);
        active = target;
      }
      if (!target) return;
      const r = target.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2);
      const y = e.clientY - (r.top + r.height / 2);
      const strength = target.classList.contains("btn-primary") ? 0.28 : 0.18;
      target.style.translate = `${x * strength}px ${y * strength}px`;
      target.style.transition =
        "translate 0.18s ease-out, border-color 0.5s ease, color 0.5s ease, background-color 0.5s ease, opacity 0.5s ease";
    };

    const onOut = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest?.(
        selector
      ) as HTMLElement | null;
      if (!target) return;
      const related = e.relatedTarget as HTMLElement | null;
      if (related && target.contains(related)) return;
      reset(target);
      if (active === target) active = null;
    };

    document.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseout", onOut, true);

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseout", onOut, true);
      if (active) reset(active);
    };
  }, [pathname]);

  return null;
}
