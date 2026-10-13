import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { absoluteUrl } from "@/lib/utils";

interface Crumb {
  label: string;
  href?: string;
}

interface BreadcrumbBannerProps {
  title: ReactNode;
  text?: string;
  crumbs: Crumb[];
  image?: string;
  /** small orange label above the title (reference style); defaults to the last crumb */
  tag?: string;
}

/** Inner-page title banner with slanted stripe shape and overlapping breadcrumb (reference page-banner). */
export function BreadcrumbBanner({ title, text, crumbs, image = "/images/backgrounds/page-banner.jpg", tag }: BreadcrumbBannerProps) {
  const all: Crumb[] = [{ label: "Home", href: "/" }, ...crumbs];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      ...(c.href ? { item: absoluteUrl(c.href) } : {}),
    })),
  };

  return (
    <section className="page-banner" aria-labelledby="page-title">
      <div className="page-banner__bg" data-anim="banner-zoom">
        <Image src={image} alt="" fill priority sizes="100vw" />
      </div>
      <div className="page-banner__overlay" />
      <div className="page-banner__shape" aria-hidden="true" data-anim="slide-left" />
      <div className="container">
        <div className="page-banner__info" data-anim="fade-up">
          <span className="page-banner__tag">{tag ?? crumbs[crumbs.length - 1]?.label}</span>
          <h1 className="page-banner__title" id="page-title">
            {title}
          </h1>
          {text && <p className="page-banner__text">{text}</p>}
        </div>
        <nav aria-label="Breadcrumb">
          <ol className="breadcrumb">
            {all.map((c, i) => {
              const last = i === all.length - 1;
              return (
                <li key={c.label + i} aria-current={last ? "page" : undefined}>
                  {c.href && !last ? <Link href={c.href}>{c.label}</Link> : <span>{c.label}</span>}
                  {!last && (
                    <span className="breadcrumb__sep" aria-hidden="true">
                      /
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </section>
  );
}
