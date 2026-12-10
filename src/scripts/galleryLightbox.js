"use strict";

let controller;

document.addEventListener("astro:page-load", () => {
  controller?.abort();
  controller = null;

  const dialog = document.querySelector("[data-lightbox]");
  if (!dialog) return;

  controller = new AbortController();
  const { signal } = controller;
  const tiles = [...document.querySelectorAll("[data-lightbox-tile]")].sort(
    (a, b) => Number(a.dataset.index ?? 0) - Number(b.dataset.index ?? 0),
  );
  const image = dialog.querySelector("[data-lightbox-image]");
  const counter = dialog.querySelector(".lightbox__counter");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let currentIndex = 0;

  function show(index) {
    currentIndex = (index + tiles.length) % tiles.length;
    const tile = tiles[currentIndex];
    const naturalWidth = Number(tile.dataset.width);

    image.src = tile.href;
    image.width = naturalWidth;
    image.height = Number(tile.dataset.height);
    image.alt = tile.querySelector("img").alt;
    image.style.setProperty("--max-width", `${naturalWidth * 1.5}px`);
    counter.textContent = dialog.dataset.counter
      .replace("{current}", currentIndex + 1)
      .replace("{total}", tiles.length);
  }

  function liftFrom(tile) {
    if (reducedMotion.matches) return;

    const from = tile.querySelector("img").getBoundingClientRect();
    const to = image.getBoundingClientRect();
    if (!to.width || !to.height) return;

    const dx = from.left + from.width / 2 - (to.left + to.width / 2);
    const dy = from.top + from.height / 2 - (to.top + to.height / 2);
    const scale = Math.max(from.width / to.width, from.height / to.height);

    image.animate(
      [
        { transform: `translate(${dx}px, ${dy}px) scale(${scale})`, opacity: 0.6 },
        { transform: "none", opacity: 1 },
      ],
      { duration: 350, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)" },
    );
  }

  tiles.forEach((tile, index) => {
    tile.addEventListener(
      "click",
      (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
        event.preventDefault();
        show(index);
        dialog.showModal();

        if (image.complete) liftFrom(tile);
        else image.addEventListener("load", () => liftFrom(tile), { once: true, signal });
      },
      { signal },
    );
  });

  dialog.querySelector("[data-lightbox-close]").addEventListener("click", () => dialog.close(), { signal });
  dialog.querySelector("[data-lightbox-previous]").addEventListener("click", () => show(currentIndex - 1), { signal });
  dialog.querySelector("[data-lightbox-next]").addEventListener("click", () => show(currentIndex + 1), { signal });

  dialog.addEventListener(
    "keydown",
    (event) => {
      if (event.key === "ArrowLeft") show(currentIndex - 1);
      if (event.key === "ArrowRight") show(currentIndex + 1);
    },
    { signal },
  );

  dialog.addEventListener(
    "click",
    (event) => {
      if (event.target === dialog) dialog.close();
    },
    { signal },
  );

  dialog.addEventListener(
    "close",
    () => {
      const tile = tiles[currentIndex];
      tile.scrollIntoView({ block: "nearest", inline: "nearest" });
      tile.focus({ preventScroll: true });
    },
    { signal },
  );
});
