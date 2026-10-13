"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, Pagination } from "swiper/modules";
import { Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { siteConfig } from "@/config/site";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const initials = (name: string) =>
  name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

export function TestimonialCard({ t }: { t: (typeof testimonials)[number] }) {
  return (
    <figure className="testi-card" style={{ margin: 0 }}>
      <div className="testi-card__quote-icon" aria-hidden="true">
        <Quote size={26} fill="currentColor" strokeWidth={0} />
      </div>
      <blockquote className="testi-card__text" style={{ margin: 0 }}>
        {t.quote}
      </blockquote>
      <figcaption className="testi-card__info">
        <div className="testi-card__avatar" aria-hidden="true">
          {initials(t.name)}
        </div>
        <div>
          <div className="testi-card__name">{t.name}</div>
          <div className="testi-card__role">{t.role}</div>
          {siteConfig.testimonialsAreSamples && <span className="sample-badge">Sample review — not a real customer</span>}
        </div>
      </figcaption>
    </figure>
  );
}

/** Reference: 1 per view, dots, autoplay 5000ms, speed 1500ms, loop. */
export function TestimonialsSlider({ perView = 1 }: { perView?: 1 | 2 }) {
  const reduce = useReducedMotion();
  return (
    <Swiper
      className="testi-swiper dots-swiper"
      modules={[Autoplay, Pagination, A11y]}
      slidesPerView={1}
      spaceBetween={30}
      speed={reduce ? 0 : 1500}
      loop
      autoplay={reduce ? false : { delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
      pagination={{ clickable: true, bulletElement: "button" }}
      breakpoints={perView === 2 ? { 900: { slidesPerView: 2 } } : undefined}
      aria-label="Passenger reviews"
    >
      {testimonials.map((t) => (
        <SwiperSlide key={t.name}>
          <TestimonialCard t={t} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
