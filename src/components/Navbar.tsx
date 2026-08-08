"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Compass } from "lucide-react";

const navLinks = [
  { href: "#tours", label: "Tours" },
  { href: "#about", label: "About" },
  { href: "#testimonials", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/90 backdrop-blur-sm">
            <Compass className="h-5 w-5 text-accent" />
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-xl font-semibold tracking-wide text-white">
              Okoro
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/70">
              Tours
            </span>
          </div>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/80 transition-colors hover:text-accent"
            >
              {link.label}
            </a>
          ))}
          <Link
            href="/book"
            className="rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-primary transition-all hover:bg-accent-light hover:shadow-lg hover:shadow-accent/25"
          >
            Book Now
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 text-white md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-primary/95 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-1 px-4 py-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-4 py-3 text-sm font-medium text-white/90 transition-colors hover:bg-white/10"
              >
                {link.label}
              </a>
            ))}
            <Link
              href="/book"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-accent px-6 py-3 text-center text-sm font-semibold text-primary"
            >
              Book Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
