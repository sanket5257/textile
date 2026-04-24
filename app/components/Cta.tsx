import Image from "next/image";
import Button from "./Button";

const stats = [
  { value: "25+", label: "Years of excellence" },
  { value: "50+", label: "Global reach countries" },
  { value: "12M+", label: "Designed & Produced" },
];

const offerings = [
  "B2B membership",
  "Global sourcing & distribution",
  "Emerge fashion accelerator",
];

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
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

export default function Cta() {
  return (
    <section className="bg-[#efe7d9] py-16 md:py-24">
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
            Partner with us
          </span>
        </div>
        <div
          className="relative isolate overflow-hidden rounded-[28px] p-4 sm:rounded-[32px] sm:p-6 md:p-10 lg:p-12"
          data-reveal="scale"
        >
          <Image
            src="/images/cta.jpg"
            alt=""
            fill
            sizes="(max-width: 1320px) 100vw, 1320px"
            className="-z-10 object-cover"
          />

          <div className="grid gap-4 sm:gap-6 lg:grid-cols-[1.2fr_1fr] lg:gap-10">
            <div className="flex flex-col lg:justify-end">
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {stats.map((s) => (
                  <div
                    key={s.label}
                    className="flex flex-col gap-1 rounded-xl border border-white/20 bg-white/10 p-3 text-[#efe7d9] shadow-[0_8px_32px_rgba(0,0,0,0.25)] backdrop-blur-xl sm:gap-2 sm:rounded-2xl sm:p-5"
                  >
                    <span className="text-xl font-semibold leading-none sm:text-3xl md:text-4xl">
                      {s.value}
                    </span>
                    <span className="text-[11px] leading-tight text-[#efe7d9]/85 sm:text-sm">
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6 rounded-2xl border border-white/20 bg-white/10 p-5 text-[#efe7d9] shadow-[0_8px_32px_rgba(0,0,0,0.25)] backdrop-blur-xl sm:gap-8 sm:p-7 md:p-8">
              <h2 className="text-[clamp(1.5rem,2.6vw,2.25rem)] font-semibold leading-[1.15]">
                Partner with{" "}
                <span className="font-display font-normal italic">us</span> to
                bring your textile vision to life
              </h2>

              <ul className="flex flex-col gap-3 text-sm">
                {offerings.map((o) => (
                  <li key={o} className="flex items-center gap-3">
                    <CheckIcon />
                    <span>{o}</span>
                  </li>
                ))}
              </ul>

              <Button href="/contact" variant="light">
                Let&apos;s create together
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
