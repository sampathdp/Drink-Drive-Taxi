"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Clock, Mail, MapPin, PhoneCall, X } from "lucide-react";
import { siteConfig, fullAddress } from "@/config/site";
import { telHref } from "@/lib/utils";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/AnimatedButton";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function useEscape(open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);
}

export function SideBox({ open, onClose }: { open: boolean; onClose: () => void }) {
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  useEscape(open, onClose);
  useEffect(() => {
    if (open) {
      const t = window.setTimeout(() => closeRef.current?.focus(), 60);
      return () => window.clearTimeout(t);
    }
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="sidebox__overlay"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.3 }}
            aria-hidden="true"
          />
          <motion.aside
            className="sidebox"
            role="dialog"
            aria-modal="true"
            aria-label="Company information"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: reduce ? 0 : 0.6, ease: [0.77, 0, 0.175, 1] }}
          >
            <button ref={closeRef} type="button" className="sidebox__close" onClick={onClose} aria-label="Close panel">
              <X size={22} />
            </button>
            <Logo variant="light" />
            <h2>{siteConfig.tagline}</h2>
            <p>{siteConfig.description}</p>
            <ul className="sidebox__list">
              <li>
                <PhoneCall aria-hidden="true" />
                <div>
                  <span>Call For Support:</span>
                  <a href={telHref(siteConfig.contact.phoneHref)}>{siteConfig.contact.phone}</a>
                </div>
              </li>
              <li>
                <MapPin aria-hidden="true" />
                <div>
                  <span>You Can Find Us At:</span>
                  <strong>{fullAddress}</strong>
                </div>
              </li>
              <li>
                <Mail aria-hidden="true" />
                <div>
                  <span>Email Now:</span>
                  <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>
                </div>
              </li>
              <li>
                <Clock aria-hidden="true" />
                <div>
                  <span>Opening Hours:</span>
                  <strong>{siteConfig.hours[0].value}</strong>
                </div>
              </li>
            </ul>
            <div style={{ marginTop: 40 }}>
              <ButtonLink href="/booking" onClick={onClose} arrow>
                Book a Driver
              </ButtonLink>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
