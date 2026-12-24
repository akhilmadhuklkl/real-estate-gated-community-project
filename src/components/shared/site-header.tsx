"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import { BrandMark } from "./brand-mark";

export function SiteHeader() {
  const [isAtTop, setIsAtTop] = useState(true);
  const isHome = usePathname() === "/";

  useEffect(() => {
    const handleScroll = () => setIsAtTop(window.scrollY <= 8);
    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  if (!isHome) return null;

  return (
    <header
      className="site-header"
      data-home="true"
      data-at-top={isAtTop ? "true" : "false"}
      aria-hidden={!isAtTop}
      inert={!isAtTop}
    >
      <div className="site-header__inner shell">
        <BrandMark inverse={isHome && isAtTop} />
      </div>
    </header>
  );
}
