import Image from "next/image";
import Button from "./Button";

const services = [
  {
    title: "Fabric manufacturing",
    description:
      "Begins with selecting the base fibre — quality at this stage depends on fibre length, fineness, strength and cleanliness.",
    image: "/images/about-2.avif",
    tone: "from-[#c9b89a] to-[#7d6f5c]",
  },
  {
    title: "Textile design & development",
    description:
      "The creative and technical process of crafting fabrics with specific aesthetic appeal, functional performance and market relevance.",
    image: "/images/about-1.avif",
    tone: "from-[#d7c4ad] to-[#a3856b]",
  },
  {
    title: "Fabric dyeing & printing",
    description:
      "Two essential processes that bring colour, pattern and life to textiles — from uniform tones to layered prints.",
    image: "",
    tone: "from-[#e85a3d] to-[#7a2d1f]",
  },
  {
    title: "Sewing & garment production",
    description:
      "Turning fabric into finished clothing or textile products through cutting, stitching, assembling and finishing.",
    image: "",
    tone: "from-[#3a3a36] to-[#1a1a1a]",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="bg-[#efe7d9] py-20 md:py-28 lg:py-32"
    >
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
            Our services
          </span>
        </div>
        <h2
          className="max-w-5xl text-[clamp(2.25rem,4.6vw,3.75rem)] font-semibold leading-[1.05] tracking-tight text-[#1a1a1a]"
          data-reveal
          data-reveal-delay="0.1"
        >
          Comprehensive{" "}
          <span className="font-display font-normal italic">
            fabric solutions from design
          </span>{" "}
          and development{" "}
          <span className="font-display font-normal italic">
            to global distribution
          </span>
        </h2>

        <div className="mt-14 flex flex-col gap-5">
          {services.map((s) => (
            <article
              key={s.title}
              className="grid gap-6 rounded-3xl border border-[#1a1a1a]/12 bg-white/30 p-5 md:grid-cols-[1.15fr_1fr] md:gap-8 md:p-6"
              data-reveal
            >
              <div className="flex flex-col justify-between gap-8 p-3 md:p-6">
                <div className="flex flex-col gap-4">
                  <h3 className="text-2xl font-semibold leading-tight text-[#1a1a1a] md:text-3xl">
                    {s.title}
                  </h3>
                  <p className="max-w-md text-base leading-relaxed text-[#1a1a1a]/75">
                    {s.description}
                  </p>
                </div>
                <Button href="/services" variant="dark">
                  Explore services
                </Button>
              </div>
              <div
                className={`relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-gradient-to-br ${s.tone}`}
              >
                {s.image ? (
                  <Image
                    src={s.image}
                    alt={s.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 600px"
                    className="object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.25),transparent_60%)]" />
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
