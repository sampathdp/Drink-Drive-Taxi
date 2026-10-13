"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Clock, Mail, MapPin, PhoneCall, Search, X } from "lucide-react";
import { searchIndex } from "@/data/search";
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

export function SearchPopup({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (!open) setQ("");
  }
  const inputRef = useRef<HTMLInputElement>(null);
  const reduce = useReducedMotion();
  useEscape(open, onClose);

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 60);
    return () => window.clearTimeout(t);
  }, [open]);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (term.length < 2) return [];
    return searchIndex.filter((e) => `${e.title} ${e.keywords}`.toLowerCase().includes(term)).slice(0, 8);
  }, [q]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="search-popup__overlay"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.3 }}
            aria-hidden="true"
          />
          <motion.div
            className="search-popup"
            role="dialog"
            aria-modal="true"
            aria-label="Search the site"
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: reduce ? 0 : 0.5, ease: [0.77, 0, 0.175, 1] }}
          >
            <button type="button" className="search-popup__close" onClick={onClose} aria-label="Close search">
              <X size={22} />
            </button>
            <div className="container">
              <form className="search-popup__form" role="search" onSubmit={(e) => e.preventDefault()}>
                <label htmlFor="site-search" className="sr-only">
                  Search
                </label>
                <input
                  ref={inputRef}
                  id="site-search"
                  className="search-popup__input"
                  type="search"
                  placeholder="Type keywords here..."
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  autoComplete="off"
                />
                <Search size={28} color="var(--dark)" aria-hidden="true" />
              </form>
              <div aria-live="polite">
                {q.trim().length >= 2 && (
                  <ul className="search-popup__results">
                    {results.length ? (
                      results.map((r) => (
                        <li key={r.href}>
                          <Link href={r.href} onClick={onClose}>
                            <span>{r.title}</span>
                            <small>{r.type}</small>
                          </Link>
                        </li>
                      ))
                    ) : (
                      <li style={{ padding: "12px 0" }}>No results for “{q}”. Try “airport”, “SUV” or “booking”.</li>
                    )}
                  </ul>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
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
