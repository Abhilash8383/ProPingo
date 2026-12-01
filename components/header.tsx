"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { appUrl } from "@/lib/config";

const links = [
  { href: "/features", label: "Features" },
  { href: "/solutions", label: "Solutions" },
  { href: "/pricing", label: "Pricing" },
  { href: "/faq", label: "FAQ" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <>
      <a className="skip-link" href="#main-content" onClick={(event) => {
        const main = document.getElementById("main-content");
        if (main) {
          event.preventDefault();
          main.focus({ preventScroll: true });
          main.scrollIntoView({ behavior: "instant" });
        }
      }}>Skip to content</a>
      <Navigation key={pathname} pathname={pathname} />
    </>
  );
}

function Navigation({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        event.currentTarget.querySelector<HTMLButtonElement>(".menu-button")?.focus();
        setOpen(false);
      }
    }}>
      <div className="container nav-wrap">
        <Link href="/" className="brand" aria-label="Propingo home" onClick={() => setOpen(false)}>
          <Image src="/brand/logo-black.png" alt="" width={2608} height={768} sizes="(max-width: 900px) 140px, 160px" preload />
        </Link>
        <button className="menu-button" type="button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          <span className="sr-only">{open ? "Close navigation" : "Open navigation"}</span>
        </button>
        <nav id="site-nav" className={open ? "site-nav open" : "site-nav"} aria-label="Main navigation">
          <div className="nav-links">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                aria-current={pathname === href ? "page" : undefined}
                className={pathname.startsWith(`${href}/`) ? "section-active" : undefined}
                onClick={() => setOpen(false)}
              >
                {label}
              </Link>
            ))}
          </div>
          <div className="nav-actions">
            <a className="login-link" href={appUrl}>Login</a>
            <a className="button button-small" href={appUrl}>Get started</a>
          </div>
        </nav>
      </div>
    </header>
  );
}
