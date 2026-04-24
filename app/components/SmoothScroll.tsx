"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    document.documentElement.classList.add("smooth-ready");

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let lenis: Lenis | null = null;
    const rafDriver = (time: number) => {
      lenis?.raf(time * 1000);
    };

    if (!reduceMotion) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(rafDriver);
      gsap.ticker.lagSmoothing(0);
    }

    const revealTargets: HTMLElement[] = [];

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        const kind = el.dataset.reveal || "fade-up";
        const delay = parseFloat(el.dataset.revealDelay || "0") || 0;
        const trigger = {
          trigger: el,
          start: "top 88%",
          once: true,
          invalidateOnRefresh: true,
        };

        if (kind === "stagger") {
          const kids = Array.from(el.children) as HTMLElement[];
          if (kids.length === 0) return;
          revealTargets.push(...kids);
          gsap.set(kids, { y: 36, opacity: 0 });
          gsap.to(kids, {
            y: 0,
            opacity: 1,
            duration: 0.9,
            delay,
            ease: "power3.out",
            stagger: 0.09,
            overwrite: "auto",
            scrollTrigger: trigger,
          });
          return;
        }

        revealTargets.push(el);

        if (kind === "scale") {
          gsap.set(el, {
            scale: 0.94,
            opacity: 0,
            transformOrigin: "50% 60%",
          });
          gsap.to(el, {
            scale: 1,
            opacity: 1,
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
            opacity: 0,
          });
          gsap.to(el, {
            clipPath: "inset(0 0 0% 0)",
            opacity: 1,
            duration: 1.2,
            delay,
            ease: "power3.out",
            overwrite: "auto",
            scrollTrigger: trigger,
          });
          return;
        }

        gsap.set(el, { y: 42, opacity: 0 });
        gsap.to(el, {
          y: 0,
          opacity: 1,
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
    refresh();

    const refreshTimeouts = [
      window.setTimeout(refresh, 300),
      window.setTimeout(refresh, 1200),
    ];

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

    const safetyTimeout = window.setTimeout(() => {
      revealTargets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const inView = rect.top < window.innerHeight && rect.bottom > 0;
        const hidden = parseFloat(getComputedStyle(el).opacity || "1") < 0.05;
        if (inView && hidden) {
          gsap.to(el, {
            y: 0,
            opacity: 1,
            scale: 1,
            clipPath: "inset(0 0 0% 0)",
            duration: 0.6,
            ease: "power2.out",
            overwrite: "auto",
          });
        }
      });
    }, 2200);

    return () => {
      refreshTimeouts.forEach(window.clearTimeout);
      window.clearTimeout(safetyTimeout);
      window.removeEventListener("load", refresh);
      imgs.forEach((img) => {
        img.removeEventListener("load", onImgLoad);
        img.removeEventListener("error", onImgLoad);
      });
      document.documentElement.classList.remove("smooth-ready");
      ctx.revert();
      if (lenis) {
        gsap.ticker.remove(rafDriver);
        lenis.destroy();
      }
    };
  }, []);

  return <>{children}</>;
}
