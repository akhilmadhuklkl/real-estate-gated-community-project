"use client";

import { useEffect, useState } from "react";

import { BrandMark } from "./brand-mark";

export function SiteHeader() {
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    let previousScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const movement = currentScrollY - previousScrollY;

      setIsHidden((hidden) => {
        if (currentScrollY <= 48) return false;
        if (movement > 5 && currentScrollY > 120) return true;
        if (movement < -5) return false;
        return hidden;
      });

      previousScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className="site-header"
      data-hidden={isHidden ? "true" : undefined}
      inert={isHidden}
    >
      <div className="site-header__inner shell">
        <BrandMark inverse />
      </div>
    </header>
  );
}
