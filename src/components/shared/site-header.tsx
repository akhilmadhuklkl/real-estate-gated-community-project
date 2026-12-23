"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import { BrandMark } from "./brand-mark";

export function SiteHeader() {
  const [isHidden, setIsHidden] = useState(false);
  const [isAtTop, setIsAtTop] = useState(true);
  const isHome = usePathname() === "/";

  useEffect(() => {
    let previousScrollY = window.scrollY;
    const initialFrame = window.requestAnimationFrame(() => {
      setIsAtTop(window.scrollY <= 48);
    });

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const movement = currentScrollY - previousScrollY;
      setIsAtTop(currentScrollY <= 48);

      setIsHidden((hidden) => {
        if (currentScrollY <= 48) return false;
        if (movement > 5 && currentScrollY > 120) return true;
        if (movement < -5) return false;
        return hidden;
      });

      previousScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(initialFrame);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className="site-header"
      data-home={isHome ? "true" : "false"}
      data-at-top={isAtTop ? "true" : "false"}
      data-hidden={isHidden ? "true" : undefined}
      inert={isHidden}
    >
      <div className="site-header__inner shell">
        <BrandMark inverse={isHome && isAtTop} />
      </div>
    </header>
  );
}
