import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  sub: string;
  title: ReactNode;
  desc?: ReactNode;
  align?: "left" | "center";
  tone?: "default" | "light" | "on-primary";
  as?: "h1" | "h2";
  className?: string;
  /** scroll animation preset (see animations/scroll.ts) */
  anim?: string;
  id?: string;
}

export function SectionHeading({ sub, title, desc, align = "left", tone = "default", as: Tag = "h2", className, anim = "fade-up", id }: SectionHeadingProps) {
  return (
    <div
      className={cn("sh", align === "center" && "sh--center", tone === "light" && "sh--light", tone === "on-primary" && "sh--on-primary", className)}
      data-anim={anim || undefined}
    >
      <p className="sh__sub">
        <span className="sh__bars" aria-hidden="true" />
        <span>{sub}</span>
      </p>
      <Tag className="sh__title" id={id}>
        {title}
      </Tag>
      {desc && <p className="sh__desc">{desc}</p>}
    </div>
  );
}
