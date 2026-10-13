"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { AlignRight, Mail, MapPinned, PhoneCall, Search } from "lucide-react";
import { siteConfig } from "@/config/site";
import { telHref } from "@/lib/utils";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/AnimatedButton";
import { TopBar } from "./TopBar";
import { DesktopNavigation } from "./DesktopNavigation";
import { MobileNavigation } from "./MobileNavigation";
import { SearchPopup, SideBox } from "./Overlays";

function Burger({ open, onClick }: { open: boolean; onClick: () => void }) {
  return (
    <button type="button" className="burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={onClick}>
      <span className="burger__lines" aria-hidden="true">
        <span className="burger__line burger__line--half burger__line--first" />
        <span className="burger__line" />
        <span className="burger__line burger__line--half burger__line--last" />
      </span>
    </button>
  );
}

function HeaderActions({ onSearch, onSide }: { onSearch: () => void; onSide: () => void }) {
  return (
    <div className="header-actions">
      <button type="button" className="header-actions__icon" onClick={onSearch} aria-label="Search">
        <Search size={24} />
      </button>
      <button type="button" className="header-actions__icon" onClick={onSide} aria-label="Company information">
        <AlignRight size={26} />
      </button>
      <ButtonLink href="/booking" variant="dark" className="header-btn">
        Book a Driver
      </ButtonLink>
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [sideOpen, setSideOpen] = useState(false);
  const [sticky, setSticky] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);
  const closeSide = useCallback(() => setSideOpen(false), []);

  // Sticky bar appears once the full header has scrolled out of view.
  // IntersectionObserver instead of a scroll listener; the in-flow header never changes, so no layout jump.
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setSticky(!entry.isIntersecting), { rootMargin: "80px 0px 0px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Close overlays when the route changes (state adjusted during render, no effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
    setSearchOpen(false);
    setSideOpen(false);
  }

  const { contact } = siteConfig;

  return (
    <>
      <header className="site-header" ref={headerRef}>
        <TopBar />
        <div className="mid-header">
          <div className="container mid-header__wrap">
            <Logo />
            <div className="header-items">
              <div className="header-item">
                <PhoneCall className="header-item__icon" aria-hidden="true" />
                <div className="header-item__text">
                  <span className="header-item__label">Call Us Now</span>
                  <a href={telHref(contact.phoneHref)} className="header-item__value">
                    {contact.phone}
                  </a>
                </div>
              </div>
              <div className="header-item">
                <Mail className="header-item__icon" aria-hidden="true" />
                <div className="header-item__text">
                  <span className="header-item__label">Email Now</span>
                  <a href={`mailto:${contact.email}`} className="header-item__value">
                    {contact.email}
                  </a>
                </div>
              </div>
              <div className="header-item header-item--location">
                <MapPinned className="header-item__icon" aria-hidden="true" />
                <div className="header-item__text">
                  <span className="header-item__label">{contact.address.street}</span>
                  <span className="header-item__value">{contact.areaLabel}</span>
                </div>
              </div>
            </div>
            <Burger open={menuOpen} onClick={() => setMenuOpen((v) => !v)} />
          </div>
        </div>
        <div className="nav-bar">
          <div className="container">
            <div className="nav-bar__inner">
              <DesktopNavigation />
              <HeaderActions onSearch={() => setSearchOpen(true)} onSide={() => setSideOpen(true)} />
            </div>
          </div>
        </div>
      </header>

      <div className={`sticky-header${sticky ? " is-visible" : ""}`} aria-hidden={!sticky} inert={!sticky}>
        <div className="container sticky-header__inner">
          <Logo />
          <DesktopNavigation label="Sticky" />
          <div className="header-actions">
            <button type="button" className="header-actions__icon" onClick={() => setSearchOpen(true)} aria-label="Search">
              <Search size={22} />
            </button>
            <ButtonLink href="/booking" className="header-btn">
              Book a Driver
            </ButtonLink>
          </div>
          <Burger open={menuOpen} onClick={() => setMenuOpen((v) => !v)} />
        </div>
      </div>

      <MobileNavigation open={menuOpen} onClose={closeMenu} />
      <SearchPopup open={searchOpen} onClose={closeSearch} />
      <SideBox open={sideOpen} onClose={closeSide} />
    </>
  );
}
