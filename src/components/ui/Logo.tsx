import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "dark" | "light";
  className?: string;
}

/**
 * Brand lock-up: the client's round badge (from config) + a crisp HTML wordmark
 * ("GO SAFE HOME / DRIVERS") matching the logo's black & gold styling.
 */
export function Logo({ variant = "dark", className }: LogoProps) {
  const { logo, name } = siteConfig;
  return (
    <Link href="/" className={cn("site-logo", "brand", variant === "light" && "brand--light", className)} aria-label={`${name} — home`}>
      {logo.src && <Image className="brand__badge" src={logo.src} alt="" width={56} height={56} sizes="56px" />}
      <span className="brand__text" aria-hidden="true">
        <span className="brand__main">
          Go <span className="brand__hl">Safe</span> Home
        </span>
        <span className="brand__sub">Drivers · Drink &amp; Drive</span>
      </span>
    </Link>
  );
}
