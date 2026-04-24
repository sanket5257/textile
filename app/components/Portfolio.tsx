"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const projects = [
  {
    title: "Sustainable line collection",
    tags: "Sustainable fabric, Fashion apparel",
    materials: "Organic linen",
    location: "San Francisco, USA",
    image:
      "https://images.unsplash.com/photo-1596433904500-97b901c5d274?auto=format&fit=crop&w=1400&q=80",
    alt: "Natural linen fashion piece in soft daylight",
  },
  {
    title: "Digital print sportswear",
    tags: "Sportswear, Polyester, Printing",
    materials: "Polyester-spandex",
    location: "Berlin, Germany",
    image:
      "https://images.unsplash.com/photo-1737748612418-e39bcd6503a2?auto=format&fit=crop&w=1400&q=80",
    alt: "Athletic sportswear fabric with vivid print detail",
  },
  {
    title: "Eco-friendly jute bags",
    tags: "Accessories, Natural fibres",
    materials: "Natural jute, cotton",
    location: "Istanbul, Turkey",
    image:
      "https://images.unsplash.com/photo-1572810677431-9a662da8d284?auto=format&fit=crop&w=1400&q=80",
    alt: "Natural jute bag with woven texture",
  },
  {
    title: "Recycled fabric initiative",
    tags: "Sustainability, Recycled",
    materials: "Cotton blend",
    location: "Los Angeles, USA",
    image:
      "https://images.unsplash.com/photo-1534639077088-d702bcf685e7?auto=format&fit=crop&w=1400&q=80",
    alt: "Recycled cotton textiles stacked on shelves",
  },
  {
    title: "Luxury silk drapes",
    tags: "Interiors, Premium",
    materials: "Cashmere, merino",
    location: "Sydney, Australia",
    image:
      "https://images.unsplash.com/photo-1617238749996-ab4c0f9fba57?auto=format&fit=crop&w=1400&q=80",
    alt: "Flowing silk drape fabric catching light",
  },
];

const LOOPS = 3;
const loopProjects = Array.from({ length: LOOPS }, () => projects).flat();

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
  const [index, setIndex] = useState(projects.length);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const measureCopyWidth = () => {
      const first = track.children[0] as HTMLElement | undefined;
      const secondCopy = track.children[projects.length] as
        | HTMLElement
        | undefined;
      if (!first || !secondCopy) return 0;
      return secondCopy.offsetLeft - first.offsetLeft;
    };

    const centerCard = (el: HTMLElement, behavior: ScrollBehavior = "auto") => {
      track.scrollTo({
        left: el.offsetLeft - (track.clientWidth - el.clientWidth) / 2,
        behavior,
      });
    };

    const middleFirst = track.children[projects.length] as
      | HTMLElement
      | undefined;
    if (middleFirst) centerCard(middleFirst);

    let raf = 0;
    let isWrapping = false;
    const update = () => {
      const copyWidth = measureCopyWidth();
      if (copyWidth <= 0) return;

      if (!isWrapping) {
        if (track.scrollLeft < copyWidth * 0.5) {
          isWrapping = true;
          track.scrollLeft = track.scrollLeft + copyWidth;
          isWrapping = false;
        } else if (track.scrollLeft > copyWidth * (LOOPS - 0.5)) {
          isWrapping = true;
          track.scrollLeft = track.scrollLeft - copyWidth;
          isWrapping = false;
        }
      }

      const center = track.scrollLeft + track.clientWidth / 2;
      let best = 0;
      let bestDist = Infinity;
      Array.from(track.children).forEach((child, i) => {
        const el = child as HTMLElement;
        const c = el.offsetLeft + el.offsetWidth / 2;
        const d = Math.abs(c - center);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      setIndex(best);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      track.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const step = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const next = index + direction;
    const card = track.children[next] as HTMLElement | undefined;
    if (!card) return;
    track.scrollTo({
      left: card.offsetLeft - (track.clientWidth - card.clientWidth) / 2,
      behavior: "smooth",
    });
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

      <div className="mt-12 md:mt-16" data-reveal>
        <div
          ref={trackRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto pb-8 px-[max(1.5rem,calc((100vw-640px)/2))] md:px-[max(2.5rem,calc((100vw-640px)/2))]"
        >
          {loopProjects.map((p, i) => {
            const isActive = i === index;
            return (
              <article
                key={`${p.title}-${i}`}
                className={`flex w-[min(640px,78vw)] shrink-0 snap-center flex-col gap-5 rounded-3xl bg-white/40 p-5 ring-1 ring-[#1a1a1a]/8 transition-all duration-500 ease-out md:p-7 ${
                  isActive
                    ? "scale-100 opacity-100"
                    : "scale-[0.82] opacity-55"
                }`}
              >
                <div className="flex flex-col items-center gap-1 pt-2 text-center">
                  <h3 className="text-2xl font-semibold text-[#1a1a1a] md:text-3xl">
                    {p.title}
                  </h3>
                  <p className="text-sm text-[#1a1a1a]/65">{p.tags}</p>
                </div>
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[#c9b89a]">
                  <Image
                    src={p.image}
                    alt={p.alt}
                    fill
                    sizes="(min-width: 768px) 640px, 78vw"
                    className="object-cover"
                  />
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
                      <span className="font-medium text-[#1a1a1a]">
                        Location:
                      </span>{" "}
                      {p.location}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => step(-1)}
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
            onClick={() => step(1)}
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
