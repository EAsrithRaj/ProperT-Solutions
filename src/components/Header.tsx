"use client";

import { SiteLink } from "@/components/SiteLink";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Brand } from "./Brand";
import { Arrow } from "./Icons";
import { mainLinks } from "@/content/site";

export function Header() {
  const pathname = usePathname();
  const button = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const wide = matchMedia("(min-width: 1080px)");
    const close = () => setOpen(false);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        button.current?.focus();
      }
    };
    wide.addEventListener("change", close);
    window.addEventListener("keydown", onKey);
    return () => {
      wide.removeEventListener("change", close);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className="site-header"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className="wrap header-inner">
        <SiteLink
          className="brand-link"
          href="/"
          aria-label="ProperTsolutions home"
          onClick={() => setOpen(false)}
        >
          <Brand />
        </SiteLink>
        <button
          aria-expanded={open}
          aria-controls="main-nav"
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          type="button"
          ref={button}
        >
          {open ? "Close" : "Menu"} <span aria-hidden="true" />
        </button>
        <nav className="main-nav" aria-label="Main" id="main-nav" data-open={open}>
          {mainLinks.map(({ title, href }) => {
            const current = pathname === href || (href !== "/" && pathname.startsWith(href));
            return (
              <SiteLink
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                aria-current={current ? "page" : undefined}
              >
                {title}
              </SiteLink>
            );
          })}
          <SiteLink
            className="header-contact"
            href="/contact/"
            onClick={() => setOpen(false)}
            aria-current={pathname === "/contact/" ? "page" : undefined}
          >
            Contact Us <Arrow direction="out" />
          </SiteLink>
        </nav>
        {open && <div aria-hidden="true" className="menu-backdrop" onClick={() => setOpen(false)} />}
      </div>
    </header>
  );
}
