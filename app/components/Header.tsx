"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import Button from "./Button";

const fabricsDropdown = [
  { label: "Cotton", href: "/#fabrics" },
  { label: "Linen", href: "/#fabrics" },
  { label: "Silk", href: "/#fabrics" },
  { label: "Wool", href: "/#fabrics" },
  { label: "Denim", href: "/#fabrics" },
  { label: "Velvet", href: "/#fabrics" },
  { label: "Jacquard", href: "/#fabrics" },
  { label: "Organic", href: "/#fabrics" },
  { label: "Technical", href: "/#fabrics" },
  { label: "Blends", href: "/#fabrics" },
];

const mobileLinks = [
  { label: "Home", href: "/" },
  { label: "Fabrics", href: "/#fabrics" },
  { label: "About", href: "/#about" },
  { label: "Infrastructure", href: "/infrastructure" },
  { label: "Journal", href: "/#blog" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [fabricsOpen, setFabricsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 md:px-6 md:pt-6">
      <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-6 rounded-full bg-white px-6 py-3 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.25)] ring-1 ring-black/5 md:px-8 md:py-4">
        <Link href="/" className="relative block h-8 w-28 md:w-32">
          <Image
            src="/images/logo.svg"
            alt="Fabrico"
            fill
            priority
            sizes="160px"
            className="object-contain object-left"
          />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          <Link
            href="/"
            className="text-[13px] font-medium uppercase tracking-[0.12em] text-black transition hover:text-black/70"
          >
            Home
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setFabricsOpen(true)}
            onMouseLeave={() => setFabricsOpen(false)}
          >
            <button
              type="button"
              className="flex items-center gap-1.5 text-[13px] font-medium uppercase tracking-[0.12em] text-black transition hover:text-black/70"
            >
              Fabrics
              <svg
                width="10"
                height="6"
                viewBox="0 0 10 6"
                fill="none"
                className={`transition-transform ${
                  fabricsOpen ? "rotate-180" : ""
                }`}
              >
                <path
                  d="M1 1L5 5L9 1"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            {fabricsOpen && (
              <div className="absolute left-1/2 top-full -translate-x-1/2 pt-4">
                <div className="grid w-[420px] grid-cols-2 gap-x-8 gap-y-2 rounded-2xl bg-white p-6 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.25)] ring-1 ring-black/5">
                  {fabricsDropdown.map((l) => (
                    <Link
                      key={l.label}
                      href={l.href}
                      className="text-sm uppercase tracking-[0.08em] text-[#1a1a1a]/70 transition hover:text-[#1a1a1a]"
                    >
                      {l.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/#about"
            className="text-[13px] font-medium uppercase tracking-[0.12em] text-black transition hover:text-black/70"
          >
            About
          </Link>
          <Link
            href="/infrastructure"
            className="text-[13px] font-medium uppercase tracking-[0.12em] text-black transition hover:text-black/70"
          >
            Infrastructure
          </Link>
          <Link
            href="/#blog"
            className="text-[13px] font-medium uppercase tracking-[0.12em] text-black transition hover:text-black/70"
          >
            Journal
          </Link>
        </nav>

        <Button
          href="/contact"
          variant="dark"
          className="!hidden !px-6 !py-2.5 !text-[13px] !tracking-[0.12em] lg:!inline-flex"
        >
          Contact
        </Button>

        <button
          type="button"
          aria-label="Open menu"
          onClick={() => setMobileOpen(true)}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1a1a1a] text-white transition hover:bg-black lg:hidden"
        >
          <svg width="16" height="12" viewBox="0 0 18 12" fill="none">
            <path d="M0 1H18" stroke="currentColor" strokeWidth="1.5" />
            <path d="M0 6H18" stroke="currentColor" strokeWidth="1.5" />
            <path d="M0 11H18" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-white lg:hidden">
          <div className="flex items-center justify-between px-6 py-6">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="relative block h-9 w-32"
            >
              <Image
                src="/images/logo.svg"
                alt="Fabrico"
                fill
                sizes="160px"
                className="object-contain object-left"
              />
            </Link>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1a1a1a] text-white"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M1 1L13 13M13 1L1 13"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
          <nav className="flex flex-col gap-6 px-8 pt-10">
            {mobileLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                className="text-2xl font-medium uppercase tracking-[0.1em] text-[#1a1a1a]"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
