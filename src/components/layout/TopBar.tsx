import Link from "next/link";
import { siteConfig } from "@/config/site";
import { topbarLinks } from "@/data/navigation";
import { socialIcons } from "@/components/ui/Icons";

export function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar__inner">
        <p className="topbar__left">{siteConfig.announcement}</p>
        <div className="topbar__right">
          <ul className="topbar__links">
            {topbarLinks.map((l) => (
              <li key={l.label}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
          <ul className="topbar__social" aria-label="Social media">
            {siteConfig.social.map((s) => {
              const Icon = socialIcons[s.label];
              return (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                    {Icon ? <Icon size={14} /> : s.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
