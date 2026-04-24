import Image from "next/image";
import Button from "./Button";

const stats = [
  { value: "25+", label: "Years of craft" },
  { value: "500+", label: "Partners worldwide" },
  { value: "10K+", label: "Fabric varieties" },
  { value: "40+", label: "Industry awards" },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#efe7d9] py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1320px] px-6 md:px-10 lg:px-14">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="relative">
            <div
              className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl"
              data-reveal="clip"
            >
              <Image
                src="https://cdn.cosmos.so/2143984f-7a5d-4b6f-ba8a-311e717af4fe?format=jpeg"
                alt="Weaving looms at the Fabrico mill"
                fill
                sizes="(max-width: 1024px) 100vw, 640px"
                className="object-cover"
              />
            </div>
            <div
              className="absolute -bottom-10 -right-6 hidden aspect-[4/5] w-2/3 overflow-hidden rounded-3xl ring-8 ring-[#efe7d9] sm:block md:-right-10"
              data-parallax="0.25"
            >
              <Image
                src="/images/about-2.avif"
                alt="Textile designer inspecting fabric"
                fill
                sizes="(max-width: 1024px) 60vw, 420px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col gap-8 lg:pl-6">
            <div className="flex items-center gap-3" data-reveal>
              <Image
                src="/images/hero-icon.svg"
                alt=""
                width={24}
                height={24}
                className="h-6 w-6"
              />
              <span className="text-sm font-medium uppercase tracking-[0.18em] text-[#1a1a1a]/70">
                About Fabrico
              </span>
            </div>

            <h2
              className="text-[clamp(2.25rem,4.6vw,3.75rem)] font-semibold leading-[1.05] tracking-tight text-[#1a1a1a]"
              data-reveal
              data-reveal-delay="0.1"
            >
              Woven from{" "}
              <span className="font-display font-normal italic">tradition</span>
              , finished with precision
            </h2>

            <p
              className="max-w-xl text-base leading-relaxed text-[#1a1a1a]/75 md:text-lg"
              data-reveal
              data-reveal-delay="0.2"
            >
              Since 1998, Fabrico has partnered with ateliers, designers and
              heritage houses to bring textiles to life. Our family-run mill
              brings together master weavers, colourists and engineers under one
              roof — shaping fibres into fabrics that carry both craft and
              conscience.
            </p>

            <dl
              className="grid grid-cols-2 gap-x-8 gap-y-8 border-y border-[#1a1a1a]/15 py-10"
              data-reveal="stagger"
            >
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col gap-2">
                  <dt className="font-display text-[clamp(2rem,3.5vw,3rem)] font-normal leading-none text-[#1a1a1a]">
                    {s.value}
                  </dt>
                  <dd className="text-xs uppercase tracking-[0.16em] text-[#1a1a1a]/60">
                    {s.label}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="pt-2" data-reveal>
              <Button href="/about-us" variant="dark">
                Our story
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
