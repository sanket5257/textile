"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";

type Variant = "light" | "dark";

interface ButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
}

const palettes: Record<
  Variant,
  { bg: string; text: string; fill: string; hoverText: string }
> = {
  light: {
    bg: "#e8dfcf",
    text: "#1a1a1a",
    fill: "#1a1a1a",
    hoverText: "#ffffff",
  },
  dark: {
    bg: "#1a1a1a",
    text: "#ffffff",
    fill: "#e8dfcf",
    hoverText: "#1a1a1a",
  },
};

export default function Button({
  href,
  children,
  variant = "light",
  className = "",
}: ButtonProps) {
  const rootRef = useRef<HTMLAnchorElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const waveRef = useRef<SVGPathElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  const p = palettes[variant];

  useEffect(() => {
    const el = rootRef.current;
    const fill = fillRef.current;
    const text = textRef.current;
    const wave = waveRef.current;
    if (!el || !fill || !text || !wave) return;

    gsap.set(fill, { yPercent: 110 });

    const waveStart =
      "M0,20 C 25,20 25,20 50,20 C 75,20 75,20 100,20 L100,100 L0,100 Z";
    const waveCrest =
      "M0,20 C 25,0 75,40 100,20 C 100,20 100,20 100,20 L100,100 L0,100 Z";

    const enter = gsap.timeline({ paused: true });
    enter.to(
      fill,
      { yPercent: 0, duration: 0.7, ease: "power3.out" },
      0,
    );
    enter.to(
      wave,
      {
        attr: { d: waveCrest },
        duration: 0.35,
        ease: "sine.out",
      },
      0,
    );
    enter.to(
      wave,
      {
        attr: { d: waveStart },
        duration: 0.35,
        ease: "sine.inOut",
      },
      0.35,
    );
    enter.to(
      text,
      { color: p.hoverText, duration: 0.35, ease: "power1.out" },
      0.25,
    );

    const onEnter = () => {
      enter.timeScale(1).play();
    };
    const onLeave = () => {
      enter.timeScale(1.4).reverse();
    };

    el.addEventListener("mouseenter", onEnter);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mouseenter", onEnter);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [p.hoverText]);

  return (
    <Link
      ref={rootRef}
      href={href}
      className={`group relative inline-flex items-center justify-center overflow-hidden rounded-full px-8 py-4 text-sm font-medium uppercase tracking-[0.14em] ${className}`}
      style={{ backgroundColor: p.bg, color: p.text }}
    >
      <span
        ref={fillRef}
        aria-hidden
        className="pointer-events-none absolute inset-0"
      >
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
        >
          <path
            ref={waveRef}
            d="M0,20 C 25,20 25,20 50,20 C 75,20 75,20 100,20 L100,100 L0,100 Z"
            fill={p.fill}
          />
        </svg>
      </span>
      <span
        ref={textRef}
        className="relative z-10 whitespace-nowrap"
        style={{ color: p.text }}
      >
        {children}
      </span>
    </Link>
  );
}
