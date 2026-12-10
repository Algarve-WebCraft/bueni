"use strict";

let gsap;
let ScrollTrigger;
let westwardContext;

document.addEventListener("astro:page-load", async () => {
  westwardContext?.revert();
  westwardContext = null;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const strips = document.querySelectorAll("[data-westward-strip]");
  if (!strips.length) return;

  if (!gsap) {
    [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
    gsap.registerPlugin(ScrollTrigger);
  }

  westwardContext = gsap.context(() => {
    strips.forEach((strip) => {
      const map = strip.querySelector(".route-map");
      const leg = strip.querySelector("[data-route-leg]");
      if (!leg) return;

      gsap.fromTo(
        leg,
        { attr: { "stroke-dashoffset": 1 } },
        {
          attr: { "stroke-dashoffset": 0 },
          duration: map.classList.contains("route-map--wide") ? 2.2 : 1.6,
          ease: "power2.inOut",
          scrollTrigger: { trigger: map, start: "top 70%", once: true },
        },
      );
    });

    const clipping = document.querySelector("[data-westward-clipping]");

    if (clipping) {
      gsap.from(clipping, {
        y: 16,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: clipping, start: "top 85%", once: true },
      });
    }
  });

  ScrollTrigger.refresh();
});
