"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { galleryCategories, type GalleryCategory, type GalleryImage } from "@/data/gallery";
import { cn } from "@/lib/utils";

interface GalleryGridProps {
  images: GalleryImage[];
}

/** Filterable masonry grid with a keyboard-accessible lightbox. */
export function GalleryGrid({ images }: GalleryGridProps) {
  const [filter, setFilter] = useState<GalleryCategory | "all">("all");
  const [active, setActive] = useState<number | null>(null);

  const visible = filter === "all" ? images : images.filter((img) => img.category === filter);
  const current = active === null ? null : visible[active];

  const close = useCallback(() => setActive(null), []);
  const step = useCallback((dir: 1 | -1) => setActive((i) => (i === null ? i : (i + dir + visible.length) % visible.length)), [visible.length]);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [active, close, step]);

  return (
    <>
      <div className="gallery-filter" role="group" aria-label="Filter photos">
        {galleryCategories.map((c) => (
          <button
            key={c.value}
            type="button"
            className={cn("gallery-filter__btn", filter === c.value && "is-active")}
            aria-pressed={filter === c.value}
            onClick={() => setFilter(c.value)}
          >
            {c.label}
          </button>
        ))}
      </div>

      <ul className="gallery-grid">
        {visible.map((img, i) => (
          <li key={img.src} className="gallery-item">
            <button type="button" className="gallery-item__btn" onClick={() => setActive(i)} aria-label={`View larger: ${img.caption}`}>
              <Image src={img.src} alt={img.alt} width={img.width} height={img.height} sizes="(max-width: 576px) 100vw, (max-width: 992px) 50vw, 400px" />
              <span className="gallery-item__overlay" aria-hidden="true">
                <Expand size={28} />
                <span className="gallery-item__caption">{img.caption}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {current && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={current.caption} onClick={close}>
          <button type="button" className="lightbox__close" onClick={close} aria-label="Close" autoFocus>
            <X size={28} />
          </button>
          {visible.length > 1 && (
            <>
              <button
                type="button"
                className="lightbox__nav lightbox__nav--prev"
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1);
                }}
                aria-label="Previous photo"
              >
                <ChevronLeft size={32} />
              </button>
              <button
                type="button"
                className="lightbox__nav lightbox__nav--next"
                onClick={(e) => {
                  e.stopPropagation();
                  step(1);
                }}
                aria-label="Next photo"
              >
                <ChevronRight size={32} />
              </button>
            </>
          )}
          <figure className="lightbox__figure" onClick={(e) => e.stopPropagation()}>
            <Image src={current.src} alt={current.alt} width={current.width} height={current.height} sizes="90vw" quality={75} />
            <figcaption>
              {current.caption}
              <span>
                {active! + 1} / {visible.length}
              </span>
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
