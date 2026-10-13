import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "dark" | "white" | "whatsapp";

interface BaseProps {
  variant?: Variant;
  size?: "md" | "sm";
  block?: boolean;
  arrow?: boolean;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}

const classes = ({ variant = "primary", size = "md", block, className }: BaseProps) =>
  cn(
    "dl-btn",
    variant === "dark" && "dl-btn--dark",
    variant === "white" && "dl-btn--white",
    variant === "whatsapp" && "btn-wa",
    size === "sm" && "dl-btn--sm",
    block && "dl-btn--block",
    className,
  );

/** Link styled with the theme's dual-sweep hover. External hrefs render a plain anchor. */
export function ButtonLink({ href, external, ...props }: BaseProps & { href: string; external?: boolean } & Omit<ComponentProps<"a">, "href" | "children">) {
  const { variant, size, block, arrow, icon, children, className, ...rest } = props;
  const content = (
    <>
      {icon}
      <span>{children}</span>
      {arrow && <ArrowRight size={18} className="btn-arrow" aria-hidden="true" />}
    </>
  );
  const cls = classes({ variant, size, block, className, children });
  const isExternal = external || /^(https?:|tel:|mailto:)/.test(href);
  if (isExternal) {
    return (
      <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {content}
    </Link>
  );
}

export function AnimatedButton(props: BaseProps & Omit<ComponentProps<"button">, "children">) {
  const { variant, size, block, arrow, icon, children, className, ...rest } = props;
  return (
    <button className={classes({ variant, size, block, className, children })} {...rest}>
      {icon}
      <span>{children}</span>
      {arrow && <ArrowRight size={18} className="btn-arrow" aria-hidden="true" />}
    </button>
  );
}
