"use strict";

import { gsap } from "gsap";

export function gsapOpeningHomeAnimations() {
  const body = document.body;
  const html = document.documentElement;

  if (!body.classList.contains("home")) return;

  if (!html.classList.contains("home-intro-pending")) {
    gsap.set(body, { opacity: 1 });
    return;
  }

  const heroLogo = document.querySelector("[data-hero-logo]");
  const heroOverlay = document.querySelector(".hero--home .hero__overlay");

  gsap.fromTo(
    body,
    { opacity: 0 },
    {
      opacity: 1,
      duration: 2.25,
      delay: 0.35,
      ease: "power4.out",
      onComplete: () => {
        html.classList.remove("home-intro-pending");
        body.classList.add("home-intro-complete");
        sessionStorage.setItem("home-intro-complete", "true");
      },
    },
  );

  gsap.fromTo(
    heroOverlay,
    { "--hero-overlay-start": "rgba(0, 0, 0, 0.98)", "--hero-overlay-end": "rgba(0, 0, 0, 0.98)" },
    {
      "--hero-overlay-start": "rgba(0, 0, 0, 0.92)",
      "--hero-overlay-end": "rgba(0, 0, 0, 0.42)",
      duration: 2.8,
      delay: 0.5,
      ease: "power2.out",
      clearProps: "--hero-overlay-start,--hero-overlay-end",
    },
  );

  gsap.fromTo(
    heroLogo,
    { y: 12, opacity: 0 },
    { y: 0, opacity: 1, duration: 1.8, delay: 0.9, ease: "power3.out", clearProps: "transform,opacity" },
  );
}
