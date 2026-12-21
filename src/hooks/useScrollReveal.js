import { useEffect } from "react";

// What fades in as you scroll. Each group's children arrive one after
// another; containers like .pins, .log, .timeline, .board and .stats are
// skipped because their own children are revealed individually instead.
const CONTAINERS = [".pins", ".log", ".timeline", ".board", ".stats", ".board-filters", ".project-grid", ".toolbox", ".soft-skills", ".interest-tags", ".scrapbook"];

const TARGETS = [
  ".cover-grid > *",
  ".page-header .wrap > *",
  ".entry-grid > *",
  `.section .wrap > ${CONTAINERS.map((c) => `:not(${c})`).join("")}`,
  ".section-title > *",
  ".pins > *",
  ".log tbody tr",
  ".project-grid > li",
  ".toolbox > li",
  ".soft-skills > h3",
  ".soft-skills li",
  ".interest-tags > li",
  ".scrapbook > li",
  ".stats > div",
  ".timeline > li",
  ".board-filters",
  ".board > li",
].join(", ");

// Timeline items are spread down the page, so they shouldn't wait on each other.
const NO_STAGGER = [".timeline"];

const STAGGER_MS = 90;
const MAX_DELAY_MS = 450;

// Re-run on every route change so each page's content is picked up.
export function useScrollReveal(routeKey) {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) return;

    const elements = Array.from(document.querySelectorAll(`main :is(${TARGETS})`));

    elements.forEach((el) => {
      const parent = el.parentElement;
      const stagger = !NO_STAGGER.some((selector) => parent.matches(selector));
      const siblings = Array.from(parent.children).filter((child) => elements.includes(child));
      const delay = stagger ? Math.min(siblings.indexOf(el) * STAGGER_MS, MAX_DELAY_MS) : 0;
      el.style.setProperty("--reveal-delay", `${delay}ms`);
      el.classList.add("reveal");
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      elements.forEach((el) => el.classList.remove("reveal", "in-view"));
    };
  }, [routeKey]);
}
