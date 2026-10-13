import { gsap } from "gsap";

/**
 * Per-slide hero timeline — timings sampled from the reference slider markup:
 *   car          car-animation-right  translateX(60%)→0   1.5s  cubic-bezier(.215,.61,.355,1)
 *   shape bar 2  fade in                                1.5s  delay 0.2s
 *   shape bar 1  slide in from bottom                   1.5s  delay 0.3s
 *   shape bar 3  slide in from top                      1.5s  delay 0.5s
 *   sub heading  dlFadeInBottom (y 50→0) in a mask       1.0s  delay 1.0s
 *   heading      "                                      1.0s  delay 1.3s
 *   description  "                                      1.0s  delay 1.6s
 *   button       "                                      1.0s  delay 1.9s
 * After the first slide (`first: false`) captions start at 0.6s instead of
 * 1.0s, because the 1.5s cross-fade already provides lead time.
 */
export function buildHeroTimeline(slide: HTMLElement, opts: { first: boolean }) {
  const q = gsap.utils.selector(slide);
  const car = q(".hero-car__vehicle");
  const [bar1, bar2, bar3] = q(".hero-car__bar");
  const caps = q(".hero-cap__inner");
  const capStart = opts.first ? 1.0 : 0.6;

  const tl = gsap.timeline({ defaults: { overwrite: "auto" } });

  if (car.length) {
    tl.fromTo(car, { xPercent: 60, autoAlpha: 0 }, { xPercent: 0, autoAlpha: 1, duration: 1.5, ease: "power3.out" }, 0);
  }
  if (bar2) tl.fromTo(bar2, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.5, ease: "power1.out" }, 0.2);
  if (bar1) tl.fromTo(bar1, { yPercent: 100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 1.5, ease: "power3.out" }, 0.3);
  if (bar3) tl.fromTo(bar3, { yPercent: -100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 1.5, ease: "power3.out" }, 0.5);

  tl.fromTo(
    caps,
    { y: 50, autoAlpha: 0 },
    { y: 0, autoAlpha: 1, duration: 1, ease: "power2.out", stagger: 0.3 },
    capStart,
  );

  return tl;
}

/** Instantly reset a slide's layers to their hidden "from" state (used before it re-enters). */
export function resetHeroSlide(slide: HTMLElement) {
  const q = gsap.utils.selector(slide);
  gsap.set(q(".hero-car__vehicle"), { xPercent: 60, autoAlpha: 0 });
  gsap.set(q(".hero-car__bar"), { autoAlpha: 0 });
  gsap.set(q(".hero-cap__inner"), { y: 50, autoAlpha: 0 });
}

/** Reduced motion: show everything with no movement. */
export function showHeroSlide(slide: HTMLElement) {
  const q = gsap.utils.selector(slide);
  gsap.set([...q(".hero-car__vehicle"), ...q(".hero-car__bar"), ...q(".hero-cap__inner")], {
    clearProps: "transform",
    autoAlpha: 1,
  });
}
