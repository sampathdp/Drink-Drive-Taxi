"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, Pagination } from "swiper/modules";
import { Quote, Star } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { siteConfig } from "@/config/site";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { Testimonial } from "@/types";

const initials = (name: string) =>
  name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

function Stars({ rating }: { rating: number }) {
  return (
    <div className="testi-card__stars" role="img" aria-label={`Rated ${rating} out of 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} size={16} strokeWidth={0} fill={i < Math.round(rating) ? "currentColor" : "#d9d9d9"} aria-hidden="true" />
      ))}
    </div>
  );
}

export function TestimonialCard({ t }: { t: Testimonial }) {
  const isSample = t.source !== "google" && siteConfig.testimonialsAreSamples;
  return (
    <figure className="testi-card" style={{ margin: 0 }}>
      <div className="testi-card__quote-icon" aria-hidden="true">
        <Quote size={26} fill="currentColor" strokeWidth={0} />
      </div>
      {t.rating ? <Stars rating={t.rating} /> : null}
      <blockquote className="testi-card__text" style={{ margin: 0 }}>
        {t.quote}
      </blockquote>
      <figcaption className="testi-card__info">
        <div className="testi-card__avatar" aria-hidden="true">
          {t.avatar ? <Image src={t.avatar} alt="" width={80} height={80} className="testi-card__photo" /> : initials(t.name)}
        </div>
        <div>
          <div className="testi-card__name">
            {t.authorUrl ? (
              <a href={t.authorUrl} target="_blank" rel="noopener noreferrer">
                {t.name}
              </a>
            ) : (
              t.name
            )}
          </div>
          <div className="testi-card__role">
            {t.role}
            {t.source === "google" && " · Posted on Google"}
          </div>
          {isSample && <span className="sample-badge">Sample review — not a real customer</span>}
        </div>
      </figcaption>
    </figure>
  );
}

/** Reference: 1 per view, dots, autoplay 5000ms, speed 1500ms, loop. */
export function TestimonialsSlider({ items = testimonials, perView = 1 }: { items?: Testimonial[]; perView?: 1 | 2 }) {
  const reduce = useReducedMotion();
  return (
    <Swiper
      className="testi-swiper dots-swiper"
      modules={[Autoplay, Pagination, A11y]}
      slidesPerView={1}
      spaceBetween={30}
      speed={reduce ? 0 : 1500}
      loop={items.length > 1}
      autoplay={reduce ? false : { delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
      pagination={{ clickable: true, bulletElement: "button" }}
      breakpoints={perView === 2 ? { 900: { slidesPerView: 2 } } : undefined}
      aria-label="Passenger reviews"
    >
      {items.map((t, i) => (
        <SwiperSlide key={`${t.name}-${i}`}>
          <TestimonialCard t={t} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
