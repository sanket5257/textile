"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const posts = [
  {
    title: "One best solution for textiles fabrics available",
    category: "Fashion & retail",
    date: "Jun 22, 2024",
    image:
      "https://images.unsplash.com/photo-1615806528302-05c722d51e0d?auto=format&fit=crop&w=1200&q=80",
    alt: "Stacked folds of striped textile fabric in warm tones",
  },
  {
    title: "Evolution of textile and fabric manufacturing",
    category: "Circular fashion",
    date: "Mar 21, 2024",
    image:
      "https://images.unsplash.com/photo-1675176785803-bffbbb0cd2f4?auto=format&fit=crop&w=1200&q=80",
    alt: "Industrial textile manufacturing machinery with threads",
  },
  {
    title: "World of textile design and fashion innovation",
    category: "Textile industry",
    date: "May 14, 2025",
    image:
      "https://images.unsplash.com/photo-1693163387820-787c3ad0ec0f?auto=format&fit=crop&w=1200&q=80",
    alt: "Close up of patterned textile design swatches",
  },
];

const LOOPS = 3;
const loopPosts = Array.from({ length: LOOPS }, () => posts).flat();

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 18 18" fill="none" aria-hidden>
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

export default function Blog() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(posts.length);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const measureCopyWidth = () => {
      const first = track.children[0] as HTMLElement | undefined;
      const secondCopy = track.children[posts.length] as
        | HTMLElement
        | undefined;
      if (!first || !secondCopy) return 0;
      return secondCopy.offsetLeft - first.offsetLeft;
    };

    const middleFirst = track.children[posts.length] as
      | HTMLElement
      | undefined;
    if (middleFirst) {
      track.scrollLeft = middleFirst.offsetLeft - 24;
    }

    let raf = 0;
    const update = () => {
      const copyWidth = measureCopyWidth();
      if (copyWidth <= 0) return;

      if (track.scrollLeft < copyWidth * 0.5) {
        track.scrollLeft = track.scrollLeft + copyWidth;
      } else if (track.scrollLeft > copyWidth * (LOOPS - 0.5)) {
        track.scrollLeft = track.scrollLeft - copyWidth;
      }

      const target = track.scrollLeft + 24;
      let best = 0;
      let bestDist = Infinity;
      Array.from(track.children).forEach((child, i) => {
        const el = child as HTMLElement;
        const d = Math.abs(el.offsetLeft - target);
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
      left: card.offsetLeft - 24,
      behavior: "smooth",
    });
  };

  return (
    <section id="blog" className="bg-[#efe7d9] py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-[1320px] px-6 md:px-10 lg:px-14">
        <div className="mb-8 flex items-center gap-3" data-reveal>
          <Image
            src="/images/hero-icon.svg"
            alt=""
            width={24}
            height={24}
            className="h-6 w-6"
          />
          <span className="text-sm font-medium uppercase tracking-[0.18em] text-[#1a1a1a]/70">
            Our journal
          </span>
        </div>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <h2
            className="max-w-3xl text-[clamp(2.25rem,4.6vw,3.75rem)] font-semibold leading-[1.05] tracking-tight text-[#1a1a1a]"
            data-reveal
            data-reveal-delay="0.1"
          >
            From fibers to{" "}
            <span className="font-display font-normal italic">
              fashion stories, guides
            </span>{" "}
            and innovations in textiles
          </h2>

          <div className="flex items-center gap-3 self-start lg:self-end">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous post"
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
              aria-label="Next post"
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
      </div>

      <div className="mt-12 md:mt-14" data-reveal>
        <div
          ref={trackRef}
          className="no-scrollbar mx-auto flex max-w-[1320px] snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-2 md:px-10 lg:px-14"
        >
          {loopPosts.map((p, i) => (
            <article
              key={`${p.title}-${i}`}
              className="flex w-[min(420px,85vw)] shrink-0 snap-start flex-col gap-5 rounded-3xl bg-white/40 p-5 ring-1 ring-[#1a1a1a]/8"
            >
              <div className="flex flex-wrap items-center gap-5 text-sm text-[#1a1a1a]/75">
                <span className="inline-flex items-center gap-2">
                  <CheckIcon />
                  {p.category}
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckIcon />
                  {p.date}
                </span>
              </div>
              <h3 className="text-xl font-semibold leading-snug text-[#1a1a1a] md:text-2xl">
                <Link href="/#blog">{p.title}</Link>
              </h3>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#c9b89a]">
                <Image
                  src={p.image}
                  alt={p.alt}
                  fill
                  sizes="(min-width: 1024px) 420px, 85vw"
                  className="object-cover"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
