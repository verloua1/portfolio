"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { profile } from "@/lib/data";

const links = [
  { href: "/experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
  { href: "/#resume", label: "Resume" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-background">
      <nav
        aria-label="Main"
        className="mx-auto flex min-h-16 max-w-6xl items-center justify-between px-6 sm:px-10"
      >
        <Link href="/" className="py-2 text-lg font-bold">
          {profile.name}
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="py-2 hover:underline hover:underline-offset-4">
              {link.label}
            </Link>
          ))}
          <Link href="/#contact" className="button">
            Get in touch
          </Link>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((wasOpen) => !wasOpen)}
          className="-mr-2.5 flex h-11 w-11 items-center justify-center md:hidden"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-line px-6 py-3 md:hidden">
          {[...links, { href: "/#contact", label: "Get in touch" }].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-item font-semibold"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
