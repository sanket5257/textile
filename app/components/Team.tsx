"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const IMG_A =
  "https://cdn.cosmos.so/65b4b29a-6cfe-42cb-9279-db55cfcda9cc?format=jpeg";
const IMG_B =
  "https://cdn.cosmos.so/98e6745b-0795-4637-b20b-5e70e93278b1?format=jpeg";

const team = [
  { name: "Eleanor Whitmor", role: "Creative director", tone: "from-[#c9b89a] to-[#7d6f5c]", image: IMG_A },
  { name: "Emma Boston", role: "Lead fabric designer", tone: "from-[#d7c4ad] to-[#a3856b]", image: IMG_B },
  { name: "James Fairchild", role: "Sourcing & procurement manager", tone: "from-[#a89580] to-[#5b4737]", image: IMG_A },
  { name: "Olivia Harrington", role: "Dyeing & finishing supervisor", tone: "from-[#d7562a] to-[#7a3a1f]", image: IMG_B },
  { name: "Harriet Kingsley", role: "Marketing & brand manager", tone: "from-[#3a3a36] to-[#1a1a1a]", image: IMG_A },
];

export default function Team() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const wrap = wrapRef.current;
      if (!wrap) return;
      const rect = wrap.getBoundingClientRect();
      const total = wrap.offsetHeight - window.innerHeight;
      if (total <= 0) return;
      const progress = Math.min(Math.max(-rect.top / total, 0), 0.999);
      const idx = Math.floor(progress * team.length);
      setActive(idx);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="bg-[#efe7d9]">
      <div
        ref={wrapRef}
        className="relative"
        style={{ height: `${team.length * 90}vh` }}
      >
        <div className="sticky top-0 flex h-screen items-start overflow-hidden pt-20 md:items-center md:pt-0">
          <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-8 px-6 md:grid-cols-2 md:gap-14 md:px-10 lg:gap-20 lg:px-14">
            <div className="relative mx-auto h-[42vh] w-full max-w-[460px] sm:h-[50vh] md:ml-0 md:h-[60vh]">
              {team.map((m, i) => {
                const offset = i - active;
                const isActive = i === active;
                const visible = Math.abs(offset) <= 3;
                return (
                  <div
                    key={m.name}
                    className={`absolute inset-0 origin-bottom overflow-hidden rounded-[28px] bg-gradient-to-br ${m.tone} shadow-[0_30px_60px_-20px_rgba(0,0,0,0.45)] transition-all duration-500 ease-out`}
                    style={{
                      transform: `translateY(${offset * -6}px) translateX(${offset * -8}px) rotate(${offset * -1.8}deg) scale(${isActive ? 1 : 1 - Math.abs(offset) * 0.04})`,
                      zIndex: team.length - Math.abs(offset),
                      opacity: visible ? (isActive ? 1 : 0.85) : 0,
                    }}
                  >
                    <Image
                      src={m.image}
                      alt={m.name}
                      fill
                      sizes="(max-width: 768px) 90vw, 460px"
                      className="object-cover"
                      priority={i === 0}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                    <div className="absolute bottom-6 left-6 text-[#efe7d9]/90">
                      <span className="font-display text-sm tracking-wider">
                        0{i + 1}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-col gap-5 md:gap-8 lg:gap-10">
              <div className="flex items-center gap-3" data-reveal>
                <Image
                  src="/images/hero-icon.svg"
                  alt=""
                  width={24}
                  height={24}
                  className="h-6 w-6"
                />
                <span className="text-sm font-medium uppercase tracking-[0.18em] text-[#1a1a1a]/70">
                  Our team
                </span>
              </div>
              <ul className="flex flex-col gap-4 md:gap-7 lg:gap-9">
              {team.map((m, i) => {
                const isActive = i === active;
                return (
                  <li
                    key={m.name}
                    className="grid grid-cols-[28px_1fr] items-center gap-4 transition-opacity duration-300 md:grid-cols-[40px_1fr] md:gap-5"
                    style={{ opacity: isActive ? 1 : 0.35 }}
                  >
                    <span
                      className={`block h-[2px] transition-all duration-300 ${
                        isActive ? "w-7 bg-[#1a1a1a] md:w-10" : "w-4 bg-[#1a1a1a]/40 md:w-6"
                      }`}
                    />
                    <div className="flex flex-col gap-1">
                      <span className="text-[11px] uppercase tracking-[0.16em] text-[#1a1a1a]/65 md:text-xs">
                        {m.role}
                      </span>
                      <span className="text-lg font-semibold text-[#1a1a1a] sm:text-xl md:text-2xl lg:text-3xl">
                        {m.name}
                      </span>
                    </div>
                  </li>
                );
              })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
