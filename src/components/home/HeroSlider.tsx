"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, A11y, Keyboard } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { MoveLeft, MoveRight } from "lucide-react";
import type { gsap } from "gsap";
import { siteConfig } from "@/config/site";
import type { VehicleLivery, VehicleShape } from "@/types";
import { ButtonLink } from "@/components/ui/AnimatedButton";
import { VehicleIllustration } from "@/components/vehicles/VehicleIllustration";
import { buildHeroTimeline, resetHeroSlide, showHeroSlide } from "@/animations/hero";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const slides = siteConfig.hero.slides;

function Caption({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <div className={`hero-cap ${className}`}>
      <span className="hero-cap__mask">
        <span className="hero-cap__inner">{children}</span>
      </span>
    </div>
  );
}

export function HeroSlider() {
  const swiperRef = useRef<SwiperType | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const firstRef = useRef(true);
  const [current, setCurrent] = useState(0);
  const reduce = useReducedMotion();

  /** Kill any running timeline, then play the active slide's sequence. */
  const play = useCallback(
    (sw: SwiperType) => {
      const slide = sw.slides[sw.activeIndex] as HTMLElement | undefined;
      if (!slide) return;
      tlRef.current?.kill();
      if (reduce) {
        sw.slides.forEach((s) => showHeroSlide(s as HTMLElement));
        return;
      }
      // Hide layers on the slides that are not active, so they re-enter next time.
      sw.slides.forEach((s, i) => i !== sw.activeIndex && resetHeroSlide(s as HTMLElement));
      tlRef.current = buildHeroTimeline(slide, { first: firstRef.current });
      firstRef.current = false;
    },
    [reduce],
  );

  useEffect(() => {
    const sw = swiperRef.current;
    if (!sw) return;
    // Wait for the preloader to clear before the very first sequence.
    const pre = document.querySelector("[data-preloader]");
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      play(sw);
    };
    if (!pre || pre.classList.contains("is-done")) start();
    else {
      const mo = new MutationObserver(() => pre.classList.contains("is-done") && start());
      mo.observe(pre, { attributes: true, attributeFilter: ["class"] });
      const t = window.setTimeout(start, 1500);
      return () => {
        mo.disconnect();
        window.clearTimeout(t);
        tlRef.current?.kill();
      };
    }
    return () => {
      tlRef.current?.kill();
    };
  }, [play]);

  useEffect(() => {
    const sw = swiperRef.current;
    if (!sw?.autoplay) return;
    if (reduce) sw.autoplay.stop();
  }, [reduce]);

  return (
    <section className="hero" aria-roledescription="carousel" aria-label="Highlights">
      <Swiper
        className="hero__swiper"
        modules={[Autoplay, EffectFade, A11y, Keyboard]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={reduce ? 0 : 1500}
        loop
        autoplay={{ delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
        keyboard={{ enabled: true, onlyInViewport: true }}
        a11y={{ enabled: true, prevSlideMessage: "Previous slide", nextSlideMessage: "Next slide" }}
        onSwiper={(sw) => (swiperRef.current = sw)}
        onSlideChangeTransitionStart={(sw) => {
          setCurrent(sw.realIndex);
          play(sw);
        }}
      >
        {slides.map((s, i) => (
          <SwiperSlide key={i}>
            <div className="hero-slide" aria-label={`${i + 1} of ${slides.length}`}>
              <div className="hero-slide__bg">
                <Image src={s.image} alt="" fill priority={i === 0} sizes="100vw" quality={70} />
              </div>
              <div className="hero-slide__overlay" />

              <div className="hero-car" aria-hidden="true">
                <div className="hero-car__shape">
                  <span className="hero-car__bar hero-car__bar--1" />
                  <span className="hero-car__bar hero-car__bar--2" />
                  <span className="hero-car__bar hero-car__bar--3" />
                </div>
                <div className="hero-car__vehicle">
                  {siteConfig.hero.carImage ? (
                    <Image src={siteConfig.hero.carImage} alt="" width={820} height={420} priority={i === 0} />
                  ) : (
                    <VehicleIllustration shape={s.vehicle as VehicleShape} livery={s.livery as VehicleLivery} />
                  )}
                </div>
              </div>

              <div className="container hero-slide__content-wrap">
                <div className="hero-slide__content">
                  <Caption className="hero-cap--sub">{s.eyebrow}</Caption>
                  {i === 0 ? (
                    <h1 className="hero-cap hero-cap--title">
                      {s.title.map((line) => (
                        <span className="hero-cap__mask" key={line}>
                          <span className="hero-cap__inner">{line}</span>
                        </span>
                      ))}
                    </h1>
                  ) : (
                    <h2 className="hero-cap hero-cap--title">
                      {s.title.map((line) => (
                        <span className="hero-cap__mask" key={line}>
                          <span className="hero-cap__inner">{line}</span>
                        </span>
                      ))}
                    </h2>
                  )}
                  <div className="hero-cap hero-cap--desc">
                    <span className="hero-cap__mask">
                      <span className="hero-cap__inner">
                        {s.text[0]}
                        <br />
                        {s.text[1]}
                      </span>
                    </span>
                  </div>
                  <div className="hero-cap hero-cap--btn">
                    <span className="hero-cap__mask">
                      <span className="hero-cap__inner">
                        <ButtonLink href={s.cta.href} className="hero-btn">
                          {s.cta.label}
                        </ButtonLink>
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="hero-nav">
        <button type="button" className="hero-nav__arrow hero-nav__arrow--prev" onClick={() => swiperRef.current?.slidePrev()} aria-label="Previous slide">
          <MoveLeft size={18} aria-hidden="true" /> Prev
        </button>
        <div className="hero-nav__count" aria-live="polite">
          <span className="hero-nav__current">{current + 1}</span>
          <span>/ {slides.length}</span>
        </div>
        <button type="button" className="hero-nav__arrow hero-nav__arrow--next" onClick={() => swiperRef.current?.slideNext()} aria-label="Next slide">
          Next <MoveRight size={18} aria-hidden="true" />
        </button>
      </div>

      <div className="hero-dots">
        {slides.map((_, i) => (
          <button key={i} type="button" aria-label={`Go to slide ${i + 1}`} aria-current={current === i} onClick={() => swiperRef.current?.slideToLoop(i)} />
        ))}
      </div>
    </section>
  );
}
