import Image from "next/image";
import Button from "./Button";

const stats = [
  { value: "25+", label: "Years of excellence", tone: "from-[#e85a3d] to-[#a3361f]" },
  { value: "50+", label: "Global reach countries", tone: "from-[#d4577a] to-[#7a2d4a]" },
  { value: "12M+", label: "Designed & Produced", tone: "from-[#1a1a1a] to-[#1a1a1a]" },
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
          className="relative isolate overflow-hidden rounded-[32px] bg-gradient-to-br from-[#7a2d1f] via-[#a3361f] to-[#3d1a0f] p-6 md:p-10 lg:p-12"
          data-reveal="scale"
        >
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_30%_70%,rgba(255,140,90,0.35),transparent_55%),radial-gradient(ellipse_at_75%_30%,rgba(40,20,15,0.6),transparent_60%)]" />

          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
            <div className="flex flex-col justify-end">
              <div className="grid gap-3 sm:grid-cols-3">
                {stats.map((s) => (
                  <div
                    key={s.label}
                    className={`flex flex-col gap-2 rounded-2xl bg-gradient-to-br ${s.tone} p-5 text-[#efe7d9]`}
                  >
                    <span className="text-3xl font-semibold leading-none md:text-4xl">
                      {s.value}
                    </span>
                    <span className="text-sm text-[#efe7d9]/85">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between gap-8 rounded-2xl bg-[#1a1a1a]/85 p-7 text-[#efe7d9] backdrop-blur md:p-8">
              <h2 className="text-[clamp(1.75rem,2.6vw,2.25rem)] font-semibold leading-[1.1]">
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
