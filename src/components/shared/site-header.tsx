"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { primaryNavigation } from "@/config/navigation";
import { homeContent } from "@/lib/home-content";
import { BrandMark } from "./brand-mark";

export function SiteHeader() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let previousScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const movement = currentScrollY - previousScrollY;

      setIsHidden((hidden) => {
        if (isOpen || currentScrollY <= 48) return false;
        if (movement > 5 && currentScrollY > 120) return true;
        if (movement < -5) return false;
        return hidden;
      });

      previousScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isOpen]);

  useEffect(() => {
    document.body.dataset.menuOpen = isOpen ? "true" : "false";
    return () => {
      delete document.body.dataset.menuOpen;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      window.requestAnimationFrame(() => menuButtonRef.current?.focus());
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  return (
    <header
      className="site-header"
      data-hidden={isHidden && !isOpen ? "true" : undefined}
      inert={isHidden && !isOpen}
    >
      <div className="site-header__inner shell">
        <BrandMark inverse />
        <div
          className="site-header__actions"
          role="group"
          aria-label="Villa visit details"
        >
          <Link className="site-header__action" href="/villas">
            Explore the villas
          </Link>
          <span className="site-header__separator" aria-hidden="true">
            |
          </span>
          <Link className="site-header__action" href="/contact#schedule-visit">
            Schedule a visit
          </Link>
          <span className="site-header__separator" aria-hidden="true">
            |
          </span>
          <span
            className="site-header__stat"
            aria-label={`${homeContent.villaArea.toLocaleString("en-IN")} square feet`}
          >
            <strong>{homeContent.villaArea.toLocaleString("en-IN")}</strong>
            <span>sq ft</span>
          </span>
        </div>
        <button
          ref={menuButtonRef}
          className="menu-button"
          type="button"
          aria-controls="mobile-navigation"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((open) => !open)}
        >
          <span className="sr-only">
            {isOpen ? "Close navigation" : "Open navigation"}
          </span>
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
      </div>
      <div
        className="mobile-navigation"
        id="mobile-navigation"
        hidden={!isOpen}
      >
        <nav aria-label="Mobile navigation">
          {primaryNavigation.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              onClick={() => setIsOpen(false)}
            >
              <small>{String(index + 1).padStart(2, "0")}</small>
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
