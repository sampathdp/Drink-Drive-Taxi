"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, Pagination } from "swiper/modules";
import type { ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/** Reference: 3 / 2 / 1 per view, autoplay 5000ms, speed 1500ms, pause on hover, loop. */
export function ServicesCarousel({ slides, label }: { slides: ReactNode[]; label: string }) {
  const reduce = useReducedMotion();
  return (
    <Swiper
      className="services-swiper dots-swiper"
      modules={[Autoplay, Pagination, A11y]}
      spaceBetween={30}
      slidesPerView={1}
      speed={reduce ? 0 : 1500}
      loop
      autoplay={reduce ? false : { delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
      pagination={{ clickable: true, bulletElement: "button" }}
      breakpoints={{ 768: { slidesPerView: 2, slidesPerGroup: 1 }, 1024: { slidesPerView: 3, slidesPerGroup: 1 } }}
      a11y={{ enabled: true }}
      aria-label={label}
    >
      {slides.map((s, i) => (
        <SwiperSlide key={i}>{s}</SwiperSlide>
      ))}
    </Swiper>
  );
}
