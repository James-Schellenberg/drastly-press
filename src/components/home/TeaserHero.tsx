"use client";

import { useLayoutEffect, useRef } from "react";

const MAX_PX = 3.2175 * 16;
const MIN_PX = 16;
const LINES = ["searching for the", "perfect word…"] as const;

function lineWidth(el: HTMLElement, size: number) {
  const probe = document.createElement("span");
  const cs = getComputedStyle(el);
  probe.style.cssText = [
    "position:absolute",
    "visibility:hidden",
    "white-space:nowrap",
    `font-family:${cs.fontFamily}`,
    `font-weight:${cs.fontWeight}`,
    `font-style:${cs.fontStyle}`,
    `letter-spacing:${cs.letterSpacing}`,
    `font-size:${size}px`,
  ].join(";");
  document.body.appendChild(probe);
  let width = 0;
  for (const line of LINES) {
    probe.textContent = line;
    width = Math.max(width, probe.getBoundingClientRect().width);
  }
  probe.remove();
  return width;
}

function sizeForWidth(el: HTMLElement, target: number) {
  let low = MIN_PX;
  let high = MAX_PX;
  for (let i = 0; i < 14; i += 1) {
    const mid = (low + high) / 2;
    if (lineWidth(el, mid) > target) high = mid;
    else low = mid;
  }
  return Math.min(MAX_PX, low);
}

export function TeaserHero() {
  const ref = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const hero = ref.current;
    if (!hero) return;

    const fit = () => {
      const parent = hero.parentElement;
      const input = document.querySelector<HTMLInputElement>("#email");
      const parentStyles = parent ? getComputedStyle(parent) : null;
      const available = parent
        ? parent.clientWidth -
          parseFloat(parentStyles?.paddingLeft ?? "0") -
          parseFloat(parentStyles?.paddingRight ?? "0")
        : window.innerWidth;
      const emailWidth = input?.getBoundingClientRect().width ?? available;
      const maxText = lineWidth(hero, MAX_PX);
      const target = Math.min(
        available,
        Math.max(emailWidth, Math.min(available, maxText)),
      );
      const next = Math.min(MAX_PX, sizeForWidth(hero, Math.max(target, 1)));
      hero.style.fontSize = `${next}px`;
      hero.style.width = `${Math.min(
        available,
        Math.max(emailWidth, lineWidth(hero, next)),
      )}px`;
    };

    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(document.documentElement);
    if (hero.parentElement) observer.observe(hero.parentElement);
    const input = document.querySelector("#email");
    if (input) observer.observe(input);
    window.addEventListener("resize", fit);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, []);

  return (
    <h1
      ref={ref}
      className="ds-hero ds-hero-teaser"
      style={{ color: "var(--color-cream)" }}
    >
      searching for the
      <br />
      perfect word…
    </h1>
  );
}
