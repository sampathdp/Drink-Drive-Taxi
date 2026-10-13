"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Counts up once when scrolled into view. Only use with verified figures (siteConfig.stats). */
export function AnimatedCounter({ value, suffix = "", label }: { value: number; suffix?: string; label: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const obj = { n: 0 };
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        n: value,
        duration: 2,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
        onStart: () => (el.textContent = "0"),
        onUpdate: () => (el.textContent = Math.round(obj.n).toLocaleString("en-US")),
      });
    });
    return () => ctx.revert();
  }, [value]);

  return (
    <div className="stat">
      <div className="stat__value">
        <span ref={ref}>{value.toLocaleString("en-US")}</span>
        {suffix}
      </div>
      <div className="stat__label">{label}</div>
    </div>
  );
}
