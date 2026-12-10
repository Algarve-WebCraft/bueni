"use strict";

let gsap;
let ScrollTrigger;
let masonryContext;
let controller;

const wideQuery = window.matchMedia("(width >= 80rem)");
const tabletQuery = window.matchMedia("(width > 47.5rem)");

document.addEventListener("astro:page-load", async () => {
  controller?.abort();
  controller = null;
  masonryContext?.revert();
  masonryContext = null;

  const masonry = document.querySelector("[data-masonry]");
  if (!masonry) return;

  controller = new AbortController();
  const items = [...masonry.querySelectorAll("[data-masonry-item]")].sort(
    (a, b) => Number(a.dataset.index) - Number(b.dataset.index),
  );

  arrange(masonry, items);

  const isReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!isReducedMotion && !gsap) {
    [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
    gsap.registerPlugin(ScrollTrigger);
  }

  [wideQuery, tabletQuery].forEach((query) =>
    query.addEventListener(
      "change",
      () => {
        arrange(masonry, items);
        ScrollTrigger?.refresh();
      },
      { signal: controller.signal },
    ),
  );

  if (isReducedMotion) return;

  masonryContext = gsap.context(() => {
    gsap.set(items, { y: 24, opacity: 0 });

    ScrollTrigger.batch(items, {
      start: "top 88%",
      once: true,
      onEnter: (batch) => {
        gsap.to(batch, {
          y: 0,
          opacity: 1,
          duration: 1.1,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });
        gsap.fromTo(
          batch.map((item) => item.querySelector("img")),
          { scale: 1.06 },
          { scale: 1, duration: 1.4, stagger: 0.08, ease: "power2.out", clearProps: "transform" },
        );
      },
    });
  });
});

function arrange(masonry, items) {
  const count = wideQuery.matches ? 4 : tabletQuery.matches ? 3 : 2;
  const heights = Array.from({ length: count }, (_, index) => (index % 2 ? 0.2 : 0));
  const columns = Array.from({ length: count }, () => {
    const column = document.createElement("div");
    column.className = "captured__column-block";
    return column;
  });

  items.forEach((item) => {
    const shortest = heights.indexOf(Math.min(...heights));
    columns[shortest].append(item);
    heights[shortest] += Number(item.dataset.ratio);
  });

  masonry.replaceChildren(...columns);
  masonry.classList.add("is-arranged");
}
