"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { mainNav } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

export function DesktopNavigation({ label = "Main" }: { label?: string }) {
  const pathname = usePathname();

  return (
    <nav aria-label={label}>
      <ul className="main-menu">
        {mainNav.map((item) => {
          const active = isActivePath(pathname, item.href) || item.children?.some((c) => isActivePath(pathname, c.href));
          return (
            <li key={item.label}>
              <Link
                href={item.href}
                className={cn("main-menu__link", active && "is-active")}
                aria-current={pathname === item.href ? "page" : undefined}
                aria-haspopup={item.children ? "true" : undefined}
              >
                {item.label}
                {item.children && <ChevronDown className="main-menu__chev" aria-hidden="true" />}
              </Link>
              {item.children && (
                <ul className="sub-menu">
                  {item.children.map((c) => (
                    <li key={c.href + c.label}>
                      <Link href={c.href} aria-current={pathname === c.href ? "page" : undefined}>
                        {c.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
