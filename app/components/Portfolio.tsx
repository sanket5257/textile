"use client";

import Image from "next/image";
import { useRef, useState } from "react";

const projects = [
  {
    title: "Sustainable line collection",
    tags: "Sustainable fabric, Fashion apparel",
    materials: "Organic linen",
    location: "San Francisco, USA",
    tone: "from-[#c9b89a] via-[#a89580] to-[#7d6f5c]",
  },
  {
    title: "Digital print sportswear",
    tags: "Sportswear, Polyester, Printing",
    materials: "Polyester-spandex",
    location: "Berlin, Germany",
    tone: "from-[#d7562a] via-[#b8431f] to-[#7a3a1f]",
  },
  {
    title: "Eco-friendly jute bags",
    tags: "Accessories, Natural fibres",
    materials: "Natural jute, cotton",
    location: "Istanbul, Turkey",
    tone: "from-[#a3856b] via-[#7d6f5c] to-[#5b4737]",
  },
  {
    title: "Recycled fabric initiative",
    tags: "Sustainability, Recycled",
    materials: "Cotton blend",
    location: "Los Angeles, USA",
    tone: "from-[#3a3a36] via-[#2a2a26] to-[#1a1a1a]",
  },
  {
    title: "Luxury silk drapes",
    tags: "Interiors, Premium",
    materials: "Cashmere, merino",
    location: "Sydney, Australia",
    tone: "from-[#d7c4ad] via-[#c9b89a] to-[#a3856b]",
  },
];

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden>
      <circle cx="9" cy="9" r="9" fill="#1a1a1a" />
      <path
        d="M5.5 9.2 7.8 11.5 12.5 6.8"
        stroke="#efe7d9"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

export default function Portfolio() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const scrollTo = (next: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(projects.length - 1, next));
    const card = track.children[clamped] as HTMLElement | undefined;
    if (!card) return;
    track.scrollTo({
      left: card.offsetLeft - (track.clientWidth - card.clientWidth) / 2,
      behavior: "smooth",
    });
    setIndex(clamped);
  };

  return (
    <section id="portfolio" className="bg-[#efe7d9] py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-[1320px] px-6 md:px-10 lg:px-14">
        <div
          className="mb-8 flex items-center justify-center gap-3"
          data-reveal
        >
          <Image
            src="/images/hero-icon.svg"
            alt=""
            width={24}
            height={24}
            className="h-6 w-6"
          />
          <span className="text-sm font-medium uppercase tracking-[0.18em] text-[#1a1a1a]/70">
            Our portfolio
          </span>
        </div>
        <h2
          className="mx-auto max-w-4xl text-center text-[clamp(2.25rem,4.6vw,3.75rem)] font-semibold leading-[1.05] tracking-tight text-[#1a1a1a]"
          data-reveal
          data-reveal-delay="0.1"
        >
          Where creativity meets fabric{" "}
          <span className="font-display font-normal italic">
            discover our work
          </span>{" "}
          in production
        </h2>
      </div>

      <div className="mt-12 md:mt-16">
        <div
          ref={trackRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto px-[max(1.5rem,calc((100vw-720px)/2))] pb-2 md:px-[max(2.5rem,calc((100vw-720px)/2))]"
          data-reveal="stagger"
        >
          {projects.map((p) => (
            <article
              key={p.title}
              className="flex w-[min(720px,90vw)] shrink-0 snap-center flex-col gap-5 rounded-3xl bg-white/40 p-5 ring-1 ring-[#1a1a1a]/8 md:p-7"
            >
              <div className="flex flex-col items-center gap-1 pt-2 text-center">
                <h3 className="text-2xl font-semibold text-[#1a1a1a] md:text-3xl">
                  {p.title}
                </h3>
                <p className="text-sm text-[#1a1a1a]/65">{p.tags}</p>
              </div>
              <div
                className={`relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-gradient-to-br ${p.tone}`}
              >
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.2),transparent_60%)]" />
              </div>
              <div className="grid grid-cols-1 gap-3 px-1 pt-2 text-sm text-[#1a1a1a]/85 sm:grid-cols-2">
                <div className="flex items-center gap-2">
                  <CheckIcon />
                  <span>
                    <span className="font-medium text-[#1a1a1a]">
                      Materials used:
                    </span>{" "}
                    {p.materials}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckIcon />
                  <span>
                    <span className="font-medium text-[#1a1a1a]">Location:</span>{" "}
                    {p.location}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => scrollTo(index - 1)}
            aria-label="Previous project"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#1a1a1a]/40 text-[#1a1a1a] transition hover:bg-[#1a1a1a] hover:text-[#efe7d9]"
          >
            <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
              <path
                d="M15 6H1M1 6L6 1M1 6L6 11"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => scrollTo(index + 1)}
            aria-label="Next project"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#1a1a1a]/40 text-[#1a1a1a] transition hover:bg-[#1a1a1a] hover:text-[#efe7d9]"
          >
            <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
              <path
                d="M1 6H15M15 6L10 1M15 6L10 11"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
