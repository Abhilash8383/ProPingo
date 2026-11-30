"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { appUrl } from "@/lib/config";
import { NotificationLink, useToast } from "@/components/notifications";

export function Header() {
  const [open, setOpen] = useState(false);
  const notify = useToast();
  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link href="/" className="brand" aria-label="Propingo home">
          <Image src="/brand/logo-black.png" alt="Propingo" width={220} height={70} priority />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          <Link href="/features">Features</Link>
          <Link href="/solutions">Solutions</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/faq">FAQ</Link>
        </nav>
        <div className="nav-actions">
          <NotificationLink className="login-link" href={appUrl} message="Opening your Propingo workspace..." delay>Login</NotificationLink>
          <NotificationLink className="button button-small" href={appUrl} message="Opening Propingo sign up..." delay>Get started</NotificationLink>
          <button className="menu-button" type="button" aria-expanded={open} aria-controls="mobile-nav" onClick={() => { setOpen(!open); notify(open ? "Navigation closed" : "Navigation opened"); }}>
            {open ? <X size={22} /> : <Menu size={22} />}
            <span className="sr-only">Toggle navigation</span>
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile navigation">
          <Link href="/features" onClick={() => setOpen(false)}>Features</Link>
          <Link href="/solutions" onClick={() => setOpen(false)}>Solutions</Link>
          <Link href="/pricing" onClick={() => setOpen(false)}>Pricing</Link>
          <Link href="/faq" onClick={() => setOpen(false)}>FAQ</Link>
          <NotificationLink href={appUrl} message="Opening your Propingo workspace..." delay>Login</NotificationLink>
        </nav>
      )}
    </header>
  );
}
