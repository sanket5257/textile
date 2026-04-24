"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const services = [
  {
    title: "Fabric manufacturing",
    tags: "Spinning, Weaving, Finishing",
    description:
      "Begins with selecting the base fibre — quality at this stage depends on fibre length, fineness, strength and cleanliness.",
    image:
      "https://images.unsplash.com/photo-1675176785803-bffbbb0cd2f4?auto=format&fit=crop&w=1800&q=80",
    alt: "Industrial textile manufacturing machinery with threads",
  },
  {
    title: "Textile design & development",
    tags: "Design, Sampling, Prototyping",
    description:
      "The creative and technical process of crafting fabrics with specific aesthetic appeal, functional performance and market relevance.",
    image:
      "https://images.unsplash.com/photo-1693163387820-787c3ad0ec0f?auto=format&fit=crop&w=1800&q=80",
    alt: "Close up of patterned textile design swatches",
  },
  {
    title: "Fabric dyeing & printing",
    tags: "Dyeing, Printing, Finishing",
    description:
      "Two essential processes that bring colour, pattern and life to textiles — from uniform tones to layered prints.",
    image:
      "https://images.unsplash.com/photo-1770572274716-1bae682c48f7?auto=format&fit=crop&w=1800&q=80",
    alt: "Colorful yarns drying on racks in a dye workshop",
  },
  {
    title: "Sewing & garment production",
    tags: "Cutting, Stitching, Assembly",
    description:
      "Turning fabric into finished clothing or textile products through cutting, stitching, assembling and finishing.",
    image:
      "https://images.unsplash.com/photo-1703705632001-5791cfd494ee?auto=format&fit=crop&w=1800&q=80",
    alt: "Close up of a sewing machine stitching fabric",
  },
];

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden>
      <circle cx="9" cy="9" r="9" fill="#efe7d9" />
      <path
        d="M5.5 9.2 7.8 11.5 12.5 6.8"
        stroke="#1a1a1a"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

export default function Services() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const wrap = wrapRef.current;
      if (!wrap) return;
      const rect = wrap.getBoundingClientRect();
      const span = wrap.offsetHeight - window.innerHeight;
      if (span <= 0) return;
      const raw = Math.min(Math.max(-rect.top / span, 0), 1);
      setProgress(raw * (services.length - 1));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const active = Math.round(progress);

  const goNext = () => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const span = wrap.offsetHeight - window.innerHeight;
    const next = (active + 1) % services.length;
    const target =
      wrap.offsetTop + (next / (services.length - 1)) * span;
    window.scrollTo({ top: target, behavior: "smooth" });
  };

  const total = services.length.toString().padStart(2, "0");
  const current = (active + 1).toString().padStart(2, "0");

  return (
    <section id="services" className="bg-[#efe7d9]">
      <div
        ref={wrapRef}
        className="relative"
        style={{ height: `${services.length * 95}vh` }}
      >
        <div className="sticky top-0 flex h-screen flex-col px-6 pb-4 pt-20 md:px-10 md:pb-6 md:pt-24 lg:px-14 lg:pt-28">
          <div
            className="mx-auto flex w-full max-w-[1320px] flex-col gap-6"
            data-reveal
          >
            <div className="flex items-center gap-3">
              <Image
                src="/images/hero-icon.svg"
                alt=""
                width={24}
                height={24}
                className="h-6 w-6"
              />
              <span className="text-sm font-medium uppercase tracking-[0.18em] text-[#1a1a1a]/70">
                Our services
              </span>
            </div>
            <div className="flex items-start justify-between gap-4 md:gap-8">
              <h2 className="max-w-5xl text-[clamp(2.25rem,4.6vw,3.75rem)] font-semibold leading-[1.05] tracking-tight text-[#1a1a1a]">
                Comprehensive{" "}
                <span className="font-display font-normal italic">
                  fabric solutions from design
                </span>{" "}
                and development{" "}
                <span className="font-display font-normal italic">
                  to global distribution
                </span>
              </h2>
              <span className="font-display text-sm tracking-[0.16em] text-[#1a1a1a]/70 md:text-base">
                [{current}/{total}]
              </span>
            </div>
          </div>

          <div className="mx-auto mt-5 flex w-full max-w-[1320px] flex-1 md:mt-6">
            <div className="relative h-full w-full overflow-hidden rounded-3xl bg-[#c9b89a] ring-1 ring-black/5">
              {services.map((s, i) => {
                const delta = i - progress;
                const tx = Math.max(0, Math.min(102, delta * 102));
                return (
                  <div
                    key={s.title}
                    aria-hidden={i !== active}
                    className="absolute inset-0 overflow-hidden rounded-3xl shadow-[0_30px_60px_-20px_rgba(0,0,0,0.35)] will-change-transform"
                    style={{
                      transform: `translate3d(${tx}%, 0, 0)`,
                      zIndex: i + 1,
                      pointerEvents: i === active ? "auto" : "none",
                    }}
                  >
                    <Image
                      src={s.image}
                      alt={s.alt}
                      fill
                      priority={i === 0}
                      sizes="(max-width: 1320px) 100vw, 1320px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />

                    <div className="absolute inset-x-4 bottom-4 md:inset-x-6 md:bottom-6 lg:bottom-8 lg:right-8 lg:left-auto lg:w-[min(560px,50%)]">
                      <div className="rounded-2xl border border-white/20 bg-white/10 p-5 text-[#efe7d9] backdrop-blur-md md:p-6 lg:p-7">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex flex-col gap-1">
                            <h3 className="text-2xl font-semibold leading-tight md:text-3xl">
                              {s.title}
                            </h3>
                            <p className="text-sm text-[#efe7d9]/80">
                              {s.tags}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={goNext}
                            aria-label="Next service"
                            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/40 text-[#efe7d9] transition hover:bg-white/15"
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
                                strokeWidth="1.6"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </button>
                        </div>
                        <p className="mt-4 text-sm leading-relaxed text-[#efe7d9]/85">
                          {s.description}
                        </p>
                        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/20 pt-4 text-sm text-[#efe7d9]/90">
                          <div className="flex items-center gap-2">
                            <CheckIcon />
                            <span>
                              <span className="font-medium text-[#efe7d9]">
                                Focus:
                              </span>{" "}
                              {s.tags}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>


        </div>
      </div>
    </section>
  );
}
