"use strict";

let gsap;
let ScrollTrigger;
let fireContext;

document.addEventListener("astro:page-load", async () => {
  fireContext?.revert();
  fireContext = null;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const hearth = document.querySelector("[data-fire-hearth]");
  if (!hearth) return;

  if (!gsap) {
    [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
    gsap.registerPlugin(ScrollTrigger);
  }

  fireContext = gsap.context(() => {
    gsap.from(hearth.querySelectorAll("[data-fire-print]"), {
      y: 16,
      opacity: 0,
      duration: 1.1,
      stagger: 0.12,
      ease: "power2.out",
      clearProps: "transform,opacity",
      scrollTrigger: { trigger: hearth, start: "top 75%", once: true },
    });
  });
});
