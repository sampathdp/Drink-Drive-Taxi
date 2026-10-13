"use client";

import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { motionDefaults, presets, presetTo } from "./scroll";

gsap.registerPlugin(ScrollTrigger);

/**
 * Single controller for all scroll-triggered reveals inside <main>.
 * Re-scans on every route change; `gsap.context().revert()` removes every
 * tween + ScrollTrigger it created (no duplicates, Strict-Mode safe).
 * With prefers-reduced-motion, nothing is hidden or animated.
 */
export function ScrollAnimations() {
  const pathname = usePathname();

  useIsomorphicLayoutEffect(() => {
    const root = document.getElementById("main");
    if (!root) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        root.querySelectorAll<HTMLElement>("[data-anim]").forEach((el) => {
          const type = el.dataset.anim!;
          const delay = Number(el.dataset.animDelay ?? 0) / 1000;
          const duration = Number(el.dataset.animDuration ?? motionDefaults.duration);

          if (type === "banner-zoom") {
            gsap.fromTo(el, { scale: 1.15 }, { scale: 1, duration: 2.2, ease: "power2.out" });
            return;
          }

          if (type === "stagger") {
            const kids = el.querySelectorAll<HTMLElement>("[data-anim-child]");
            if (!kids.length) return;
            gsap.from(kids, {
              ...presets[el.dataset.animChild || "fade-up"],
              duration,
              delay,
              ease: motionDefaults.ease,
              stagger: Number(el.dataset.animStagger ?? motionDefaults.stagger),
              scrollTrigger: { trigger: el, start: motionDefaults.start, once: true },
            });
            return;
          }

          if (type === "parallax") {
            const amount = Number(el.dataset.parallax ?? 60);
            gsap.fromTo(
              el,
              { y: -amount },
              { y: amount, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
            );
            return;
          }

          const from = presets[type];
          if (!from) return;
          gsap.fromTo(el, from, {
            ...Object.fromEntries(Object.keys(from).map((k) => [k, k === "autoAlpha" ? 1 : k === "scale" ? 1 : 0])),
            ...presetTo[type],
            duration,
            delay,
            ease: type.startsWith("clip") ? "power3.inOut" : motionDefaults.ease,
            clearProps: type.startsWith("clip") || type === "blur-in" ? "clipPath,filter" : "transform",
            scrollTrigger: { trigger: el, start: motionDefaults.start, once: true },
          });
        });
      }, root);

      // Layout can shift as images decode — keep trigger positions accurate.
      const refresh = () => ScrollTrigger.refresh();
      const t = window.setTimeout(refresh, 600);
      window.addEventListener("load", refresh);
      return () => {
        window.clearTimeout(t);
        window.removeEventListener("load", refresh);
        ctx.revert();
      };
    });

    return () => mm.revert();
  }, [pathname]);

  return null;
}
