import Image from "next/image";
import Button from "./Button";

export default function Hero() {
  return (
    <section className="relative isolate min-h-[100svh] w-full overflow-hidden text-white">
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
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/25 to-black/55" />
      </div>

      <div className="mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-end px-6 pb-14 pt-28 md:px-10 md:pb-20 md:pt-40 lg:px-14 lg:pb-24 lg:pt-48">
        <div className="flex max-w-5xl flex-col gap-8">
          <div className="flex items-center gap-3" data-reveal data-reveal-delay="0.05">
            <Image
              src="/images/hero-icon.svg"
              alt=""
              width={28}
              height={28}
              className="h-7 w-7 brightness-0 invert"
            />
            <span className="text-sm font-medium uppercase tracking-[0.18em] text-white/85">
              Innovating textiles, Inspiring fashion
            </span>
          </div>

          <h1
            className="text-[clamp(2.5rem,6vw,5.5rem)] font-semibold leading-[1.05] tracking-tight text-white"
            data-reveal
            data-reveal-delay="0.15"
          >
            Weaving{" "}
            <span className="font-display font-normal italic">
              dreams into reality
            </span>{" "}
            with every thread
          </h1>

          <div className="pt-2" data-reveal data-reveal-delay="0.3">
            <Button href="/#fabrics" variant="light">
              Explore our fabrics
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
