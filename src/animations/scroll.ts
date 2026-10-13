type TweenVars = gsap.TweenVars;

/**
 * Scroll-reveal presets, mirroring the reference's Elementor / WOW entrance
 * animations (fadeInUp, fadeInLeft, fadeInRight, dlFadeInBottom, …: 50px travel + opacity).
 * Server components opt in with `data-anim="<preset>"`; optional
 * `data-anim-delay` (ms) and `data-anim-duration` (s).
 */
export type AnimPreset =
  | "fade-up"
  | "fade-down"
  | "fade-left"
  | "fade-right"
  | "fade-in"
  | "scale-in"
  | "blur-in"
  | "clip-up"
  | "clip-left"
  | "clip-right"
  | "slide-left"
  | "stagger"
  | "banner-zoom";

export const presets: Record<string, TweenVars> = {
  "fade-up": { y: 50, autoAlpha: 0 },
  "fade-down": { y: -50, autoAlpha: 0 },
  "fade-left": { x: -50, autoAlpha: 0 },
  "fade-right": { x: 50, autoAlpha: 0 },
  "fade-in": { autoAlpha: 0 },
  "scale-in": { scale: 0.85, autoAlpha: 0 },
  "blur-in": { y: 30, filter: "blur(20px)", autoAlpha: 0 },
  "clip-up": { clipPath: "inset(100% 0% 0% 0%)" },
  "clip-left": { clipPath: "inset(0% 100% 0% 0%)" },
  "clip-right": { clipPath: "inset(0% 0% 0% 100%)" },
  "slide-left": { xPercent: 40, autoAlpha: 0 },
};

/** End-state overrides for presets whose "to" is not simply the element's natural state. */
export const presetTo: Record<string, TweenVars> = {
  "clip-up": { clipPath: "inset(0% 0% 0% 0%)" },
  "clip-left": { clipPath: "inset(0% 0% 0% 0%)" },
  "clip-right": { clipPath: "inset(0% 0% 0% 0%)" },
  "blur-in": { filter: "blur(0px)" },
};

export const motionDefaults = {
  duration: 1,
  ease: "power2.out",
  /** WOW offset 200px ≈ trigger when the element's top passes 85% of the viewport */
  start: "top 85%",
  stagger: 0.12,
};
