import Image from "next/image";
import Button from "./Button";

const values = [
  "Sustainable sourcing",
  "Closed loop production",
  "Water stewardship",
  "Global collaboration",
];

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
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

export default function Sustainability() {
  return (
    <section className="bg-[#efe7d9] py-20 md:py-28 lg:py-32">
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
            Our sustainability
          </span>
        </div>
        <h2
          className="max-w-5xl text-[clamp(2.25rem,4.6vw,3.75rem)] font-semibold leading-[1.05] tracking-tight text-[#1a1a1a]"
          data-reveal
          data-reveal-delay="0.1"
        >
          We strive to shape{" "}
          <span className="font-display font-normal italic">
            sustainable future for fibers
          </span>{" "}
          lasting positive impact on earth
        </h2>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.2fr_1fr] lg:gap-12">
          <ul className="flex flex-col" data-reveal="stagger">
            {values.map((v) => (
              <li
                key={v}
                className="flex items-center gap-3 border-b border-[#1a1a1a]/15 py-4 text-base text-[#1a1a1a] first:pt-0 last:border-b-0"
              >
                <CheckIcon />
                <span>{v}</span>
              </li>
            ))}
          </ul>

          <div className="grid grid-cols-2 gap-3" data-reveal="stagger">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#d8ccb3]">
              <Image
                src="/images/sustain1.jpg"
                alt="Fabric sample selection"
                fill
                sizes="(max-width: 1024px) 50vw, 320px"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#d8ccb3]">
              <Image
                src="/images/sustain2.jpg"
                alt="Mill production floor"
                fill
                sizes="(max-width: 1024px) 50vw, 320px"
                className="object-cover"
              />
            </div>
          </div>

          <div
            className="flex flex-col items-start justify-between gap-6"
            data-reveal
            data-reveal-delay="0.15"
          >
            <p className="text-base leading-relaxed text-[#1a1a1a]/80 md:text-lg">
              Our purpose is to build a global fiber and materials production.
            </p>
            <Button href="/about-us" variant="dark">
              Discover textures
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
