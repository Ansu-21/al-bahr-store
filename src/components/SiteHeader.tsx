"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { href: "/#collection", label: "Collection" },
  { href: "/#serving", label: "Serving ideas" },
  { href: "/#story", label: "Our story" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-700 ease-luxe ${
        scrolled ? "border-b border-gold/15 bg-ink/80 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-18 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12"
      >
        <Link href="/" className="group flex items-center gap-3" aria-label="Al-Bahr home">
          <Image
            src="/images/brand/emblem-gold.webp"
            alt=""
            width={36}
            height={40}
            className="h-10 w-auto transition-transform duration-700 ease-luxe group-hover:rotate-[8deg]"
          />
          <span className="whitespace-nowrap font-display text-xl tracking-wide text-champagne">Al-Bahr</span>
        </Link>

        <ul className="hidden items-center gap-10 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="relative text-[0.8125rem] tracking-[0.08em] text-ivory/75 transition-colors hover:text-champagne after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-gold after:transition-transform after:duration-500 hover:after:origin-left hover:after:scale-x-100"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 sm:gap-5">
          <Link href="/account" className="hidden text-[0.8125rem] tracking-[0.08em] text-ivory/75 hover:text-champagne sm:block">
            Account
          </Link>
          <Link
            href="/cart"
            className="flex items-center gap-2 border border-gold/40 px-3.5 py-2 text-[0.8125rem] tracking-[0.08em] text-champagne transition-colors hover:border-gold hover:bg-gold hover:text-ink"
          >
            <svg aria-hidden width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M5 8h14l-1.2 12.1a1 1 0 0 1-1 .9H7.2a1 1 0 0 1-1-.9L5 8Z" />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" />
            </svg>
            <span>Bag</span>
            <span className="tabular-nums text-gold" aria-label="0 items">0</span>
          </Link>
          <button
            type="button"
            className="ml-1 p-2 text-champagne lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="sr-only">Menu</span>
            <svg aria-hidden width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.3">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M3 8h18M3 16h18" />}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-gold/15 bg-ink/95 px-6 pb-8 pt-4 backdrop-blur-md lg:hidden">
          <ul className="space-y-4">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setOpen(false)} className="font-display text-2xl text-champagne">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
