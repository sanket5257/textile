import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Button from "../components/Button";

export const metadata: Metadata = {
  title: "Infrastructure — Fabrico",
  description:
    "Inside the Fabrico mill — vertically integrated spinning, weaving, dyeing and finishing across two campuses.",
};

const stats = [
  { value: "210K", label: "Sqm built area" },
  { value: "12 MW", label: "Solar capacity" },
  { value: "78%", label: "Water reclaimed" },
  { value: "1,400", label: "On-site team" },
];

const capabilities = [
  {
    title: "Spinning hall",
    spec: "Spinning · Yarn",
    description:
      "32,000 spindles on Rieter and Saurer frames, with autoleveling for consistent count across long-staple cotton and blends.",
    image: "https://cdn.cosmos.so/b702af41-57ad-4dbd-a029-c5dfd11b0b89?format=jpeg",
    alt: "Spools of yarn in a spinning hall",
  },
  {
    title: "Weaving floor",
    spec: "Weaving · Construction",
    description:
      "180 air-jet and rapier looms running 24/6 — poplins, twills, satins and jacquard up to 220 cm width.",
    image: "https://cdn.cosmos.so/a1d7505e-47e3-4bd4-bba1-9a823fa64df6?format=jpeg",
    alt: "Industrial loom weaving fabric",
  },
  {
    title: "Dye house",
    spec: "Dyeing · Colour",
    description:
      "Soft-flow and jet machines paired with a closed-loop water plant — recovering 78% of process water at full draw.",
    image: "https://cdn.cosmos.so/56bf70d3-60ff-4d72-a1ca-4bc96dc511d0?format=jpeg",
    alt: "Dyed fabric drying on racks",
  },
  {
    title: "Finishing & coating",
    spec: "Finishing · Hand-feel",
    description:
      "Sanforising, mercerising and PU coating lines deliver dimensional accuracy and performance treatments on demand.",
    image: "/images/fabric4.jpg",
    alt: "Finished fabric being inspected",
  },
  {
    title: "Quality lab",
    spec: "QA · ISO 17025",
    description:
      "Pilling, colour-fastness, tensile and shrinkage tests on every lot — digital records held against the buyer's spec sheet.",
    image: "https://cdn.cosmos.so/21a554f3-3372-4bc7-9867-6d07a0346f30?format=jpeg",
    alt: "Lab technician inspecting fabric",
  },
  {
    title: "Distribution",
    spec: "Logistics · Bonded",
    description:
      "8,400 sqm climate-controlled warehouse with RFID-tracked rolls and a direct rail siding for container freight.",
    image: "https://cdn.cosmos.so/20b3b677-b0e7-4ef4-9d58-7792588a0121?format=jpeg",
    alt: "Warehouse stacked with fabric rolls",
  },
];

const facilities = [
  {
    name: "North campus",
    city: "Coimbatore, IN",
    role: "Spinning, weaving and technical fabrics",
    detail: "126,000 sqm · 720 staff",
    image:
      "https://images.unsplash.com/photo-1675176785803-bffbbb0cd2f4?auto=format&fit=crop&w=1600&q=80",
    alt: "Spinning frames in operation at the North campus",
  },
  {
    name: "South campus",
    city: "Tirupur, IN",
    role: "Dyeing, finishing and garment assembly",
    detail: "84,000 sqm · 680 staff",
    image:
      "https://images.unsplash.com/photo-1770572274716-1bae682c48f7?auto=format&fit=crop&w=1600&q=80",
    alt: "Dyed yarn drying at the South campus",
  },
];

const kpis = [
  { label: "Garment volume", value: "10 mn+", unit: "pcs.", delta: "+11% YoY" },
  { label: "Profit after tax", value: "₹125", unit: "cr.", delta: "+17% YoY" },
  { label: "EBITDA", value: "₹286", unit: "cr.", delta: "12% margin" },
  { label: "Capex spend", value: "₹350", unit: "cr.", delta: "FY 26 to date" },
  { label: "AAML revenue", value: "₹496", unit: "cr.", delta: "+32% YoY" },
  { label: "Consolidated revenue", value: "₹2,371", unit: "cr.", delta: "+14% YoY" },
];

const certifications = [
  "GOTS 6.0",
  "OEKO-TEX 100",
  "BSCI · SA8000",
  "ISO 14001",
  "ISO 9001",
  "ZDHC L3",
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

export default function InfrastructurePage() {
  return (
    <>

      <main className="flex flex-1 flex-col bg-[#efe7d9]">
        {/* HERO */}
        <section className="relative isolate min-h-[62svh] w-full overflow-hidden text-white md:min-h-[72svh]">
          <div className="absolute inset-0 -z-10">
            <video
              autoPlay
              loop
              muted
              playsInline
              poster="/images/hero-bg.avif"
              className="absolute inset-0 h-full w-full object-cover"
            >
              <source src="/images/hero-bg.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/70" />
          </div>

          <div className="mx-auto flex min-h-[62svh] max-w-[1320px] flex-col justify-end px-6 pb-14 pt-28 md:min-h-[72svh] md:px-10 md:pb-20 md:pt-40 lg:px-14 lg:pb-24 lg:pt-48">
            <div className="flex max-w-4xl flex-col gap-6">
              <div
                className="flex items-center gap-3"
                data-reveal
                data-reveal-delay="0.05"
              >
                <Image
                  src="/images/hero-icon.svg"
                  alt=""
                  width={24}
                  height={24}
                  className="h-6 w-6 brightness-0 invert"
                />
                <span className="text-sm font-medium uppercase tracking-[0.18em] text-white/85">
                  Infrastructure
                </span>
              </div>
              <h1
                className="text-[clamp(2.25rem,5.6vw,4.75rem)] font-semibold leading-[1.05] tracking-tight"
                data-reveal
                data-reveal-delay="0.15"
              >
                A vertically integrated{" "}
                <span className="font-display font-normal italic">
                  mill, end to end
                </span>{" "}
                under one roof
              </h1>
              <p
                className="max-w-2xl text-base text-white/80 md:text-lg"
                data-reveal
                data-reveal-delay="0.25"
              >
                From fibre selection through dye, finish and dispatch — every
                stage of the textile lifecycle happens on a Fabrico-owned
                campus, audited against the world&apos;s strictest standards.
              </p>
            </div>
          </div>
        </section>

        {/* INTRO + STATS — cinematic panorama with overlay panel */}
        <section className="relative overflow-hidden py-16 md:py-32 lg:py-40">
          <div className="mx-auto max-w-[1320px] px-6 md:px-10 lg:px-14">
            <div
              className="grid gap-5 sm:gap-8 lg:grid-cols-12 lg:items-end lg:gap-12"
              data-reveal
            >
              <div className="flex items-center gap-3 lg:col-span-12">
                <Image
                  src="/images/hero-icon.svg"
                  alt=""
                  width={24}
                  height={24}
                  className="h-6 w-6"
                />
                <span className="text-[13px] font-medium uppercase tracking-[0.16em] text-[#1a1a1a]/70 sm:text-sm sm:tracking-[0.18em]">
                  The campus
                </span>
              </div>

              <h2
                className="text-[clamp(2rem,8vw,2.75rem)] font-semibold leading-[1.05] tracking-tight text-[#1a1a1a] sm:text-[clamp(2.25rem,4.6vw,3.75rem)] sm:leading-[1.02] lg:col-span-7"
                data-reveal
                data-reveal-delay="0.1"
              >
                Two campuses,{" "}
                <span className="font-display font-normal italic">
                  one continuous thread
                </span>{" "}
                of accountability
              </h2>

              <div
                className="flex flex-col items-start gap-4 sm:gap-5 lg:col-span-5 lg:pb-2"
                data-reveal
                data-reveal-delay="0.2"
              >
                <p className="text-sm leading-relaxed text-[#1a1a1a]/75 sm:text-base md:text-lg">
                  Vertical integration lets us trace every metre back to the
                  bale. It also tightens lead times — most programmes ship
                  within 42 days of confirmation, including lab-dip approval
                  and pilot runs.
                </p>
                <Button href="/contact" variant="dark">
                  Book a tour
                </Button>
              </div>
            </div>

            <div
              className="relative mt-12 sm:mt-14 md:mt-20"
              data-reveal="scale"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[24px] sm:aspect-[16/9] sm:rounded-[28px] md:aspect-[16/8] md:rounded-[32px] lg:aspect-[16/7]">
                <Image
                  src="/images/campus.jpg"
                  alt="Aerial view across the Fabrico mill campus"
                  fill
                  priority
                  sizes="(max-width: 1320px) 100vw, 1320px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
              </div>

              <div className="relative mt-4 sm:absolute sm:inset-x-6 sm:bottom-6 sm:mt-0 md:inset-x-8 md:bottom-8 lg:inset-x-10 lg:bottom-10">
                <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border-transparent bg-[#1a1a1a] text-[#efe7d9] shadow-[0_8px_32px_rgba(0,0,0,0.18)] sm:border sm:border-white/15 sm:bg-white/5 sm:shadow-[0_8px_32px_rgba(0,0,0,0.35)] sm:backdrop-blur-xl sm:grid-cols-4">
                  {stats.map((s, i) => (
                    <div
                      key={s.label}
                      className="flex flex-col gap-1.5 bg-white/0 px-4 py-4 sm:gap-2 sm:px-7 sm:py-6 md:px-8 md:py-7"
                      style={{
                        boxShadow:
                          i < stats.length - 1
                            ? "1px 0 0 rgba(255,255,255,0.12), 0 1px 0 rgba(255,255,255,0.12)"
                            : "0 1px 0 rgba(255,255,255,0.12)",
                      }}
                    >
                      <dt className="font-display text-2xl font-normal leading-none sm:text-[clamp(1.75rem,2.8vw,2.5rem)]">
                        {s.value}
                      </dt>
                      <dd className="text-[10px] uppercase tracking-[0.14em] text-[#efe7d9]/75 sm:text-xs sm:tracking-[0.16em]">
                        {s.label}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* CAPABILITIES — image cards */}
        <section className="bg-[#efe7d9] pb-16 md:pb-32 lg:pb-40">
          <div className="mx-auto max-w-[1320px] px-6 md:px-10 lg:px-14">
            <div
              className="mb-10 grid gap-5 sm:gap-6 md:mb-16 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12"
              data-reveal
            >
              <div className="flex flex-col gap-4 sm:gap-6">
                <div className="flex items-center gap-3">
                  <Image
                    src="/images/hero-icon.svg"
                    alt=""
                    width={24}
                    height={24}
                    className="h-6 w-6"
                  />
                  <span className="text-[13px] font-medium uppercase tracking-[0.16em] text-[#1a1a1a]/70 sm:text-sm sm:tracking-[0.18em]">
                    Capabilities
                  </span>
                </div>
                <h2 className="max-w-3xl text-3xl font-semibold leading-[1.05] tracking-tight text-[#1a1a1a] sm:text-[clamp(2rem,4vw,3.25rem)]">
                  Six halls,{" "}
                  <span className="font-display font-normal italic">
                    one fabric story
                  </span>
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-[#1a1a1a]/70 sm:text-base">
                Every stage of production owned, audited and walked daily by
                our quality team.
              </p>
            </div>

            <div
              className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
              data-reveal="stagger"
            >
              {capabilities.map((c, i) => (
                <article
                  key={c.title}
                  className="group flex flex-col overflow-hidden rounded-3xl bg-white/40 ring-1 ring-[#1a1a1a]/8"
                >
                  <div className="relative aspect-[5/4] w-full overflow-hidden">
                    <Image
                      src={c.image}
                      alt={c.alt}
                      fill
                      sizes="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition duration-700 group-hover:scale-[1.04]"
                    />
                    <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#efe7d9]/95 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[#1a1a1a] sm:left-5 sm:top-5 sm:gap-2 sm:px-3 sm:py-1.5 sm:text-[11px] sm:tracking-[0.16em]">
                      <span className="font-display text-[11px] italic sm:text-xs">
                        0{i + 1}
                      </span>
                      <span className="h-3 w-px bg-[#1a1a1a]/30" />
                      {c.spec}
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col gap-2.5 p-5 sm:gap-3 sm:p-6 md:p-7">
                    <h3 className="text-lg font-semibold leading-tight text-[#1a1a1a] sm:text-xl md:text-2xl">
                      {c.title}
                    </h3>
                    <p className="text-[13px] leading-relaxed text-[#1a1a1a]/70 sm:text-sm">
                      {c.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CAMPUSES — fixed image cards using local photos */}
        <section className="pb-16 md:pb-32 lg:pb-40">
          <div className="mx-auto max-w-[1320px] px-6 md:px-10 lg:px-14">
            <div className="mb-8 flex items-center gap-3 md:mb-16" data-reveal>
              <Image
                src="/images/hero-icon.svg"
                alt=""
                width={24}
                height={24}
                className="h-6 w-6"
              />
              <span className="text-[13px] font-medium uppercase tracking-[0.16em] text-[#1a1a1a]/70 sm:text-sm sm:tracking-[0.18em]">
                Where we work
              </span>
            </div>

            <div className="grid gap-6 md:gap-8 lg:grid-cols-2">
              {facilities.map((f, i) => (
                <article
                  key={f.name}
                  className="group relative isolate overflow-hidden rounded-[28px] sm:rounded-[32px]"
                  data-reveal="scale"
                  data-reveal-delay={i * 0.08}
                >
                  <div className="relative aspect-[5/4] w-full">
                    <Image
                      src={f.image}
                      alt={f.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 640px"
                      className="object-cover transition duration-700 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/30" />
                  </div>

                  <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-3 p-5 text-[#efe7d9] sm:p-6 md:p-8">
                    <span className="font-display text-xs italic tracking-wide sm:text-sm">
                      0{i + 1} / 0{facilities.length}
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.16em] text-[#efe7d9]/90 sm:text-xs sm:tracking-[0.18em]">
                      {f.city}
                    </span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-5 text-[#efe7d9] sm:gap-3 sm:p-6 md:p-8">
                    <span className="text-[11px] uppercase tracking-[0.16em] text-[#efe7d9]/85 sm:text-xs sm:tracking-[0.18em]">
                      {f.role}
                    </span>
                    <h3 className="text-xl font-semibold leading-tight sm:text-2xl md:text-3xl lg:text-4xl">
                      {f.name}
                    </h3>
                    <span className="text-xs text-[#efe7d9]/75 sm:text-sm">
                      {f.detail}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* INVESTORS CORNER — glass stats over photo bg, like Cta */}
        <section className="pb-16 md:pb-32 lg:pb-40">
          <div className="mx-auto max-w-[1320px] px-6 md:px-10 lg:px-14">
            <div className="mb-8 flex items-center gap-3 md:mb-14" data-reveal>
              <Image
                src="/images/hero-icon.svg"
                alt=""
                width={24}
                height={24}
                className="h-6 w-6"
              />
              <span className="text-[13px] font-medium uppercase tracking-[0.16em] text-[#1a1a1a]/70 sm:text-sm sm:tracking-[0.18em]">
                Financials
              </span>
            </div>

            <div
              className="relative isolate overflow-hidden rounded-[24px] p-4 sm:rounded-[28px] sm:p-7 md:rounded-[32px] md:p-10 lg:p-12"
              data-reveal="scale"
            >
              <Image
                src="/images/cta.jpg"
                alt=""
                fill
                sizes="(max-width: 1320px) 100vw, 1320px"
                className="-z-20 object-cover"
              />
              <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#1a1a1a]/85 via-[#1a1a1a]/65 to-[#1a1a1a]/85" />

              <div className="grid gap-4 sm:gap-6 lg:grid-cols-[1.1fr_1fr] lg:gap-10">
                <div className="flex flex-col justify-between gap-5 rounded-2xl border border-white/15 bg-white/5 p-5 text-[#efe7d9] shadow-[0_8px_32px_rgba(0,0,0,0.25)] backdrop-blur-xl sm:gap-8 sm:p-8 md:p-10">
                  <div className="flex flex-col gap-4 sm:gap-5">
                    <div className="flex items-center gap-3">
                      <span className="inline-block h-[2px] w-6 bg-[#efe7d9] sm:w-8" />
                      <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#efe7d9]/85 sm:text-xs sm:tracking-[0.18em]">
                        Investors corner · FY 25-26 Q3
                      </span>
                    </div>
                    <h2 className="text-2xl font-semibold leading-[1.1] sm:text-[clamp(1.75rem,3.2vw,2.75rem)]">
                      Numbers that{" "}
                      <span className="font-display font-normal italic">
                        compound quietly
                      </span>{" "}
                      every quarter
                    </h2>
                    <p className="max-w-md text-sm leading-relaxed text-[#efe7d9]/80 md:text-base">
                      Disciplined growth across volume, margin and capital
                      deployment — published in the quarterly investor deck.
                    </p>
                  </div>
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-2.5 self-start rounded-full border border-[#efe7d9]/40 px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#efe7d9] transition hover:bg-[#efe7d9] hover:text-[#1a1a1a] sm:gap-3 sm:px-5 sm:py-3 sm:text-sm sm:tracking-[0.16em]"
                  >
                    Read quarterly report
                    <svg width="14" height="11" viewBox="0 0 16 12" fill="none">
                      <path
                        d="M1 6H15M15 6L10 1M15 6L10 11"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                </div>

                <dl className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-2">
                  {kpis.map((k) => (
                    <div
                      key={k.label}
                      className="flex flex-col gap-1.5 rounded-xl border border-white/15 bg-white/5 p-3.5 text-[#efe7d9] shadow-[0_8px_32px_rgba(0,0,0,0.25)] backdrop-blur-xl sm:gap-2 sm:rounded-2xl sm:p-5"
                    >
                      <dt className="text-[9px] uppercase tracking-[0.14em] text-[#efe7d9]/70 sm:text-[11px] sm:tracking-[0.16em]">
                        {k.label}
                      </dt>
                      <dd className="flex flex-wrap items-baseline gap-x-1 gap-y-0">
                        <span className="font-display text-xl font-normal leading-none sm:text-[clamp(1.5rem,2.4vw,2rem)]">
                          {k.value}
                        </span>
                        <span className="text-[11px] text-[#efe7d9]/75 sm:text-sm">
                          {k.unit}
                        </span>
                      </dd>
                      <span className="text-[10px] leading-tight text-[#efe7d9]/70 sm:text-xs">
                        {k.delta}
                      </span>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* ANNUAL REPORT — leadership paragraph */}
        <section className="pb-16 md:pb-32 lg:pb-40">
          <div className="mx-auto max-w-[1320px] px-6 md:px-10 lg:px-14">
            <div className="grid gap-8 sm:gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
              <div className="flex flex-col gap-5 sm:gap-6" data-reveal>
                <div className="flex items-center gap-3">
                  <Image
                    src="/images/hero-icon.svg"
                    alt=""
                    width={24}
                    height={24}
                    className="h-6 w-6"
                  />
                  <span className="text-[13px] font-medium uppercase tracking-[0.16em] text-[#1a1a1a]/70 sm:text-sm sm:tracking-[0.18em]">
                    Annual report
                  </span>
                </div>
                <h3 className="text-3xl font-semibold leading-[1.05] tracking-tight text-[#1a1a1a] sm:text-[clamp(2rem,3.6vw,3rem)]">
                  Integrated Annual Report{" "}
                  <span className="font-display font-normal italic">
                    2024-25
                  </span>
                </h3>
                <div className="flex flex-wrap items-center gap-3 pt-1 sm:flex-col sm:items-start sm:gap-3 sm:pt-2">
                  <Button href="/contact" variant="dark">
                    Read report
                  </Button>
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#1a1a1a]/55 sm:text-xs sm:tracking-[0.16em]">
                    PDF · 12 mb
                  </span>
                </div>
              </div>

              <div
                className="flex flex-col gap-6 sm:gap-8 lg:pt-4"
                data-reveal
                data-reveal-delay="0.1"
              >
                <p className="text-sm leading-relaxed text-[#1a1a1a]/80 sm:text-base md:text-lg">
                  True leadership turns foresight into action — seeing
                  what&apos;s ahead, setting direction, anticipating challenges
                  and empowering teams to shape the future now. At Fabrico we
                  don&apos;t wait for what&apos;s next; we create it. Through
                  innovation, responsibility and better ways of working and
                  making, we reimagine manufacturing, materials and
                  sustainability beyond incremental change.
                </p>

                <ul className="grid grid-cols-2 gap-x-5 gap-y-3 border-t border-[#1a1a1a]/15 pt-6 sm:gap-x-6 sm:pt-8 sm:grid-cols-3">
                  {certifications.map((c) => (
                    <li
                      key={c}
                      className="flex items-center gap-2 text-[11px] uppercase tracking-[0.12em] text-[#1a1a1a]/75 sm:text-xs sm:tracking-[0.14em] md:text-sm"
                    >
                      <CheckIcon />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

    </>
  );
}
