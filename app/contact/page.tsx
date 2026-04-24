import type { Metadata } from "next";
import Image from "next/image";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ContactForm from "../components/ContactForm";

export const metadata: Metadata = {
  title: "Contact — Fabrico",
  description:
    "Start a conversation with the Fabrico team — partnerships, sourcing, and studio visits.",
};

const details = [
  {
    label: "Email",
    value: "info.business@gmail.com",
    href: "mailto:info.business@gmail.com",
    hint: "Project briefs, partnerships & press",
  },
  {
    label: "Phone",
    value: "+1 (0) 333 20 98 40",
    href: "tel:+10333209840",
    hint: "Mon – Fri, 9:00 – 18:00",
  },
  {
    label: "Studio",
    value: "422 Melrose, Los Angeles, CA 90036",
    href: "https://maps.google.com/?q=422+Melrose+Los+Angeles",
    hint: "Visits by appointment",
  },
];

const hours = [
  { day: "Mon – Thu", time: "09:00 – 18:00" },
  { day: "Friday", time: "09:00 – 15:00" },
  { day: "Weekend", time: "By request" },
];

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col bg-[#efe7d9]">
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
                  Contact
                </span>
              </div>
              <h1
                className="text-[clamp(2.25rem,5.6vw,4.75rem)] font-semibold leading-[1.05] tracking-tight"
                data-reveal
                data-reveal-delay="0.15"
              >
                Let&apos;s weave{" "}
                <span className="font-display font-normal italic">
                  something remarkable
                </span>{" "}
                together
              </h1>
              <p
                className="max-w-2xl text-base text-white/80 md:text-lg"
                data-reveal
                data-reveal-delay="0.25"
              >
                Whether it&apos;s a new collection, a sourcing enquiry or a
                studio visit — share a few details and our team will be in
                touch.
              </p>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28 lg:py-32">
          <div className="mx-auto max-w-[1320px] px-6 md:px-10 lg:px-14">
            <div className="mb-10 flex items-center gap-3 md:mb-14" data-reveal>
              <Image
                src="/images/hero-icon.svg"
                alt=""
                width={24}
                height={24}
                className="h-6 w-6"
              />
              <span className="text-sm font-medium uppercase tracking-[0.18em] text-[#1a1a1a]/70">
                Get in touch
              </span>
            </div>

            <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
              <div className="flex flex-col gap-10" data-reveal>
                <h2 className="text-[clamp(2rem,3.8vw,3.25rem)] font-semibold leading-[1.05] tracking-tight text-[#1a1a1a]">
                  Three ways to start a{" "}
                  <span className="font-display font-normal italic">
                    conversation
                  </span>
                </h2>

                <ul className="flex flex-col divide-y divide-[#1a1a1a]/15 border-y border-[#1a1a1a]/15">
                  {details.map((d) => (
                    <li key={d.label}>
                      <a
                        href={d.href}
                        target={
                          d.href.startsWith("http") ? "_blank" : undefined
                        }
                        rel={
                          d.href.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="group grid grid-cols-[90px_1fr_auto] items-center gap-4 py-6 transition md:grid-cols-[120px_1fr_auto] md:gap-6 md:py-7"
                      >
                        <span className="text-xs uppercase tracking-[0.16em] text-[#1a1a1a]/55 md:text-sm">
                          {d.label}
                        </span>
                        <span className="flex flex-col gap-1">
                          <span className="text-lg font-semibold text-[#1a1a1a] md:text-xl">
                            {d.value}
                          </span>
                          <span className="text-xs text-[#1a1a1a]/60 md:text-sm">
                            {d.hint}
                          </span>
                        </span>
                        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1a1a1a]/20 text-[#1a1a1a] transition group-hover:bg-[#1a1a1a] group-hover:text-[#efe7d9] md:h-11 md:w-11">
                          <svg width="14" height="11" viewBox="0 0 16 12" fill="none">
                            <path
                              d="M1 6H15M15 6L10 1M15 6L10 11"
                              stroke="currentColor"
                              strokeWidth="1.6"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="grid gap-3 rounded-2xl bg-[#1a1a1a]/[0.04] p-5 sm:grid-cols-3 md:p-6">
                  {hours.map((h) => (
                    <div key={h.day} className="flex flex-col gap-1">
                      <span className="text-xs uppercase tracking-[0.16em] text-[#1a1a1a]/55">
                        {h.day}
                      </span>
                      <span className="text-base font-semibold text-[#1a1a1a] md:text-lg">
                        {h.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="relative isolate overflow-hidden rounded-[28px] sm:rounded-[32px]"
                data-reveal="scale"
              >
                <Image
                  src="/images/cta.jpg"
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 100vw, 680px"
                  className="-z-20 object-cover"
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#1a1a1a]/85 via-[#1a1a1a]/70 to-[#1a1a1a]/90" />
                <div className="flex flex-col gap-6 p-5 sm:p-8 md:p-10">
                  <div className="flex items-center gap-3">
                    <span className="inline-block h-[2px] w-8 bg-[#efe7d9]" />
                    <span className="text-xs font-medium uppercase tracking-[0.18em] text-[#efe7d9]/85">
                      Send a message
                    </span>
                  </div>
                  <h3 className="text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-[1.1] text-[#efe7d9]">
                    Tell us about your{" "}
                    <span className="font-display font-normal italic">
                      project
                    </span>
                  </h3>
                  <ContactForm />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
