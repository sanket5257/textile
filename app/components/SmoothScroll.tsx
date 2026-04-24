"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const rafDriverRef = useRef<((time: number) => void) | null>(null);

  // Persistent setup: Lenis + ScrollTrigger plugin. Lives for the whole app session.
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!reduceMotion) {
      const lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenis.on("scroll", ScrollTrigger.update);
      const rafDriver = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(rafDriver);
      gsap.ticker.lagSmoothing(0);
      lenisRef.current = lenis;
      rafDriverRef.current = rafDriver;
    }

    return () => {
      if (lenisRef.current && rafDriverRef.current) {
        gsap.ticker.remove(rafDriverRef.current);
        lenisRef.current.destroy();
        lenisRef.current = null;
        rafDriverRef.current = null;
      }
    };
  }, []);

  // Per-route setup: reveal animations + parallax. Re-runs on every navigation
  // so new pages register their own [data-reveal] elements.
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // On client-side navigation, start the new page at the top so
    // above-the-fold reveal triggers fire as expected.
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }

    const revealEntries: { targets: HTMLElement[] }[] = [];

    const ctx = gsap.context(() => {
      if (reduceMotion) return;

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        const kind = el.dataset.reveal || "fade-up";
        const delay = parseFloat(el.dataset.revealDelay || "0") || 0;
        const trigger = {
          trigger: el,
          start: "top 92%",
          once: true,
          invalidateOnRefresh: true,
        };

        if (kind === "stagger") {
          const kids = Array.from(el.children) as HTMLElement[];
          if (kids.length === 0) return;
          revealEntries.push({ targets: kids });
          gsap.set(kids, { y: 36, autoAlpha: 0 });
          gsap.to(kids, {
            y: 0,
            autoAlpha: 1,
            duration: 0.9,
            delay,
            ease: "power3.out",
            stagger: 0.09,
            overwrite: "auto",
            scrollTrigger: trigger,
          });
          return;
        }

        revealEntries.push({ targets: [el] });

        if (kind === "scale") {
          gsap.set(el, {
            scale: 0.94,
            autoAlpha: 0,
            transformOrigin: "50% 60%",
          });
          gsap.to(el, {
            scale: 1,
            autoAlpha: 1,
            duration: 1,
            delay,
            ease: "power3.out",
            overwrite: "auto",
            scrollTrigger: trigger,
          });
          return;
        }

        if (kind === "clip") {
          gsap.set(el, {
            clipPath: "inset(0 0 100% 0)",
            autoAlpha: 0,
          });
          gsap.to(el, {
            clipPath: "inset(0 0 0% 0)",
            autoAlpha: 1,
            duration: 1.2,
            delay,
            ease: "power3.out",
            overwrite: "auto",
            scrollTrigger: trigger,
          });
          return;
        }

        gsap.set(el, { y: 42, autoAlpha: 0 });
        gsap.to(el, {
          y: 0,
          autoAlpha: 1,
          duration: 1,
          delay,
          ease: "power3.out",
          overwrite: "auto",
          scrollTrigger: trigger,
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const speed = parseFloat(el.dataset.parallax || "0.15") || 0.15;
        gsap.fromTo(
          el,
          { yPercent: speed * 10 },
          {
            yPercent: -speed * 10,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );
      });
    });

    const refresh = () => ScrollTrigger.refresh();

    requestAnimationFrame(() => requestAnimationFrame(refresh));

    const fontsReady =
      typeof document !== "undefined" && "fonts" in document
        ? document.fonts.ready
        : null;
    fontsReady?.then(refresh).catch(() => {});

    if (document.readyState !== "complete") {
      window.addEventListener("load", refresh, { once: true });
    }

    const imgs = Array.from(document.images);
    const onImgLoad = () => refresh();
    imgs.forEach((img) => {
      if (!img.complete) {
        img.addEventListener("load", onImgLoad, { once: true });
        img.addEventListener("error", onImgLoad, { once: true });
      }
    });

    const refreshTimeouts = [200, 600, 1400].map((ms) =>
      window.setTimeout(refresh, ms),
    );

    const safetyTimeout = window.setTimeout(() => {
      revealEntries.forEach(({ targets }) => {
        targets.forEach((el) => {
          const op = parseFloat(getComputedStyle(el).opacity || "1");
          if (op < 0.1) {
            gsap.set(el, {
              y: 0,
              scale: 1,
              clearProps: "clipPath,willChange",
              autoAlpha: 1,
              overwrite: "auto",
            });
          }
        });
      });
    }, 2400);

    (window as unknown as { __revealAll?: () => void }).__revealAll = () => {
      revealEntries.forEach(({ targets }) =>
        targets.forEach((el) =>
          gsap.set(el, {
            y: 0,
            scale: 1,
            clearProps: "clipPath,willChange",
            autoAlpha: 1,
            overwrite: "auto",
          }),
        ),
      );
    };

    return () => {
      refreshTimeouts.forEach(window.clearTimeout);
      window.clearTimeout(safetyTimeout);
      window.removeEventListener("load", refresh);
      imgs.forEach((img) => {
        img.removeEventListener("load", onImgLoad);
        img.removeEventListener("error", onImgLoad);
      });
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, [pathname]);

  return <>{children}</>;
}
