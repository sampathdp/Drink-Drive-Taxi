"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import { siteConfig } from "@/config/site";
import { whatsappHref } from "@/lib/utils";
import { WhatsAppIcon } from "./Icons";
import { VehicleIllustration } from "@/components/vehicles/VehicleIllustration";

/** Short car preloader (reference has one). Removed right after hydration + window load. */
export function Preloader() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const finish = () => window.setTimeout(() => setDone(true), 250);
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    const fallback = window.setTimeout(() => setDone(true), 1200);
    return () => {
      window.removeEventListener("load", finish);
      window.clearTimeout(fallback);
    };
  }, []);
  return (
    <div className={`preloader${done ? " is-done" : ""}`} aria-hidden="true" data-preloader>
      <div className="preloader__car">
        <span className="preloader__strike" />
        <span className="preloader__strike" />
        <span className="preloader__strike" />
        <VehicleIllustration shape="sedan" livery="white" />
      </div>
    </div>
  );
}

/** Desktop cursor follower (theme's dl-cursor). Hidden for touch & reduced motion via CSS. */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(pointer: fine) and (min-width: 993px) and (prefers-reduced-motion: no-preference)").matches) return;
    let x = 0,
      y = 0,
      cx = 0,
      cy = 0,
      raf = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      el.classList.add("is-visible");
      const t = e.target as HTMLElement;
      el.classList.toggle("is-hover", !!t.closest("a, button, [role=button], input, select, textarea"));
    };
    const leave = () => el.classList.remove("is-visible");
    const loop = () => {
      cx += (x - cx) * 0.18;
      cy += (y - cy) * 0.18;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, []);
  return <div ref={ref} className="dl-cursor" aria-hidden="true" />;
}

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setVisible(window.scrollY > 600);
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      type="button"
      className="scroll-top"
      data-visible={visible}
      aria-label="Scroll to top"
      tabIndex={visible ? 0 : -1}
      onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
    >
      <ArrowUp size={20} />
    </button>
  );
}

export function WhatsAppButton() {
  if (!siteConfig.booking.enableWhatsApp) return null;
  return (
    <a
      className="wa-float"
      href={whatsappHref(siteConfig.contact.whatsapp, `Hello ${siteConfig.name}, I would like to book a driver.`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
    >
      <WhatsAppIcon />
    </a>
  );
}
