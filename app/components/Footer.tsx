"use client";

import Image from "next/image";
import Link from "next/link";

const exploreLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Service", href: "/#services" },
  { label: "Infrastructure", href: "/infrastructure" },
  { label: "Portfolio", href: "/#portfolio" },
  { label: "Blog", href: "/#blog" },
  { label: "Contact", href: "/contact" },
];

const socials = [
  { label: "Facebook", href: "https://facebook.com" },
  { label: "Instagram", href: "https://instagram.com" },
  { label: "Twitter", href: "https://twitter.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
];

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/images/footer-bg.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/20" />
      </div>

      <div className="mx-auto max-w-[1320px] px-4 pt-20 md:px-6 md:pt-24 lg:pt-28">
        <div
          className="rounded-[40px] bg-[#efe7d9] px-8 py-12 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.45)] md:px-14 md:py-16 lg:px-20 lg:py-20"
          data-reveal
        >
          <div className="grid gap-12 lg:grid-cols-[1.1fr_1.4fr] lg:gap-16">
            <div className="flex flex-col gap-8">
              <Link href="/" className="relative block h-9 w-32">
                <Image
                  src="/images/logo.svg"
                  alt="Fabrico"
                  fill
                  sizes="160px"
                  className="object-contain object-left"
                />
              </Link>

              <h2 className="text-[clamp(1.75rem,3.2vw,2.75rem)] font-semibold leading-[1.15] tracking-tight text-[#1a1a1a]">
                We have built a{" "}
                <span className="font-display font-normal italic">
                  world wide
                </span>{" "}
                reputation industry leader in textiles
              </h2>

              <form
                onSubmit={(e) => e.preventDefault()}
                className="flex w-full max-w-md items-center gap-2 rounded-full bg-[#f5ecdc] p-1.5 pl-5"
              >
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  className="flex-1 bg-transparent py-2 text-sm text-[#1a1a1a] placeholder:text-[#1a1a1a]/50 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#d7562a] text-white transition hover:bg-[#b8431f]"
                >
                  <svg
                    width="16"
                    height="12"
                    viewBox="0 0 16 12"
                    fill="none"
                  >
                    <path
                      d="M1 6H15M15 6L10 1M15 6L10 11"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </form>

              <p className="text-sm text-[#1a1a1a]/70">
                Stay tuned and subscribe to our newsletter.
              </p>
            </div>

            <div className="flex flex-col gap-10">
              <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:gap-12">
                <div className="flex flex-col gap-5">
                  <h4 className="text-base font-semibold text-[#1a1a1a]">
                    Explore
                  </h4>
                  <ul className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
                    {exploreLinks.map((l) => (
                      <li key={l.href}>
                        <Link
                          href={l.href}
                          className="text-[#1a1a1a]/75 transition hover:text-[#1a1a1a]"
                        >
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>

                  <h4 className="mt-6 text-base font-semibold text-[#1a1a1a]">
                    Visit us
                  </h4>
                  <p className="text-sm leading-relaxed text-[#1a1a1a]/75">
                    422 Melrose, Los Angeles,
                    <br />
                    CA 90036, USA
                  </p>
                </div>

                <div className="flex flex-col gap-3">
                  <h4 className="mb-2 text-base font-semibold text-[#1a1a1a]">
                    Contact
                  </h4>
                  <a
                    href="mailto:info.business@gmail.com"
                    className="text-sm text-[#1a1a1a]/75 transition hover:text-[#1a1a1a]"
                  >
                    info.business@gmail.com
                  </a>
                  <a
                    href="tel:+10333209840"
                    className="text-sm text-[#1a1a1a]/75 transition hover:text-[#1a1a1a]"
                  >
                    +1 (0) 333 20 98 40
                  </a>
                </div>
              </div>

              <ul className="flex flex-wrap items-center gap-3 pt-4">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center rounded-full border border-[#1a1a1a]/80 px-5 py-2 text-sm text-[#1a1a1a] transition hover:bg-[#1a1a1a] hover:text-white"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <p className="py-10 text-center text-sm text-white/90">
          © Fabrico. All rights reserved. Crafted in India by{" "}
          <span className="underline underline-offset-4">Vastra Studio</span>,
          Mumbai.
        </p>
      </div>
    </footer>
  );
}
