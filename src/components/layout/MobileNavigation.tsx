"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Mail, MapPin, Phone, X } from "lucide-react";
import { mainNav } from "@/data/navigation";
import { siteConfig } from "@/config/site";
import { telHref } from "@/lib/utils";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/AnimatedButton";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface Props {
  open: boolean;
  onClose: () => void;
}

export function MobileNavigation({ open, onClose }: Props) {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState<string | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  // Lock scroll, focus the close button, close on Escape, and trap Tab inside the drawer.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => closeRef.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panelRef.current) {
        const f = panelRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.clearTimeout(t);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const duration = reduce ? 0 : 0.35;

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="overlay"
            className="mobile-nav-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            key="panel"
            ref={panelRef}
            id="mobile-navigation"
            className="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration, ease: [0.77, 0, 0.175, 1] }}
          >
            <div className="mobile-nav__head">
              <Logo />
              <button ref={closeRef} type="button" className="mobile-nav__close" onClick={onClose} aria-label="Close menu">
                <X size={22} />
              </button>
            </div>
            <ul className="mobile-nav__list">
              {mainNav.map((item, i) => {
                const isOpen = expanded === item.label;
                return (
                  <motion.li
                    key={item.label}
                    className="mobile-nav__item"
                    initial={reduce ? false : { opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: reduce ? 0 : 0.15 + i * 0.05, duration: 0.3 }}
                  >
                    <div className="mobile-nav__row">
                      <Link href={item.href} className="mobile-nav__link" aria-current={pathname === item.href ? "page" : undefined} onClick={onClose}>
                        {item.label}
                      </Link>
                      {item.children && (
                        <button
                          type="button"
                          className="mobile-nav__toggle"
                          aria-expanded={isOpen}
                          aria-controls={`m-sub-${i}`}
                          aria-label={`${isOpen ? "Collapse" : "Expand"} ${item.label} submenu`}
                          onClick={() => setExpanded(isOpen ? null : item.label)}
                        />
                      )}
                    </div>
                    {item.children && (
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.ul
                            id={`m-sub-${i}`}
                            className="mobile-nav__sub"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: reduce ? 0 : 0.3 }}
                          >
                            {item.children.map((c) => (
                              <li key={c.href + c.label}>
                                <Link href={c.href} aria-current={pathname === c.href ? "page" : undefined} onClick={onClose}>
                                  {c.label}
                                </Link>
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    )}
                  </motion.li>
                );
              })}
            </ul>
            <div className="mobile-nav__footer">
              <a href={telHref(siteConfig.contact.phoneHref)}>
                <Phone size={18} /> {siteConfig.contact.phone}
              </a>
              <a href={`mailto:${siteConfig.contact.email}`}>
                <Mail size={18} /> {siteConfig.contact.email}
              </a>
              <span style={{ display: "inline-flex", gap: 10, alignItems: "center", color: "var(--grey)" }}>
                <MapPin size={18} color="var(--primary)" /> {siteConfig.contact.areaLabel}
              </span>
              <ButtonLink href="/booking" onClick={onClose} arrow>
                Book a Driver
              </ButtonLink>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
