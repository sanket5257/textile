import Image from "next/image";

const categories = [
  {
    title: "Natural fabrics",
    items: ["Cotton", "Leather", "Bamboo", "Hemp", "Silk"],
    swatch: "from-[#f3d674] via-[#e88a5c] to-[#d4577a]",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path
          d="M16 4c-3 4-7 5-7 11a7 7 0 0014 0c0-6-4-7-7-11z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M16 12v10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Synthetic fabrics",
    items: ["Satin", "Nylon", "Acrylic", "Spandex", "Lycra"],
    swatch: "from-[#e85a3d] via-[#c94128] to-[#7a2d1f]",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="10" r="3" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="9" cy="20" r="3" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="23" cy="20" r="3" stroke="currentColor" strokeWidth="1.6" />
        <path d="M14 12l-3 6M18 12l3 6M12 20h8" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    ),
  },
  {
    title: "Blended fabrics",
    items: ["Wool", "Linen", "Tencel", "Lycra", "Polyester"],
    swatch: "from-[#f0a35c] via-[#d77a3a] to-[#7a3a1f]",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M6 6l20 20M26 6L6 26" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="16" cy="16" r="3" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    ),
  },
  {
    title: "Specialty fabrics",
    items: ["Velvet", "Velour", "Fleece", "Sherpa", "Crepe"],
    swatch: "from-[#d77a3a] via-[#a3552a] to-[#3d1a0f]",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path
          d="M8 8c4 0 4 16 8 16s4-16 8-16"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path d="M6 26h20" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function FabricTypes() {
  return (
    <section className="relative isolate overflow-hidden py-20 md:py-28 lg:py-32">
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/hero-bg.avif"
          alt=""
          fill
          priority={false}
          sizes="100vw"
          className="object-cover"
        />
      </div>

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
            className="h-6 w-6 brightness-0 invert"
          />
          <span className="text-sm font-medium uppercase tracking-[0.18em] text-[#efe7d9]/85">
            Fabric types
          </span>
        </div>
        <h2
          className="mx-auto max-w-4xl text-center text-[clamp(2.25rem,4.6vw,3.75rem)] font-semibold leading-[1.05] tracking-tight text-[#efe7d9]"
          data-reveal
          data-reveal-delay="0.1"
        >
          Cotton to technical{" "}
          <span className="font-display font-normal italic text-[#efe7d9]">
            textiles exploring fabrics
          </span>{" "}
          and their standards
        </h2>

        <div
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          data-reveal="stagger"
        >
          {categories.map((c) => (
            <article
              key={c.title}
              className="flex flex-col gap-6 rounded-3xl bg-[#efe7d9] p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="text-[#1a1a1a]">{c.icon}</div>
                <div
                  className={`relative h-20 w-28 overflow-hidden rounded-xl bg-gradient-to-br ${c.swatch}`}
                >
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.3),transparent_60%)]" />
                </div>
              </div>
              <h3 className="text-2xl font-semibold leading-tight text-[#1a1a1a]">
                {c.title}
              </h3>
              <ul className="flex flex-wrap gap-x-5 gap-y-2 border-t border-[#1a1a1a]/15 pt-5 text-sm text-[#1a1a1a]/85">
                {c.items.map((item) => (
                  <li key={item} className="flex items-center gap-1.5">
                    <span className="h-1 w-1 rounded-full bg-[#1a1a1a]/60" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
