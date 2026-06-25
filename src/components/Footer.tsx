import Link from "next/link";
import { Linkedin, Mail, Camera, Code2, Play } from "lucide-react";
import { site } from "@/data/site";
import { Container } from "./Container";

export function Footer() {
  const socials = [
    { icon: Camera, href: site.socials.instagram, label: "Instagram" },
    { icon: Linkedin, href: site.socials.linkedin, label: "LinkedIn" },
    { icon: Code2, href: site.socials.github, label: "GitHub" },
    { icon: Play, href: site.socials.youtube, label: "YouTube" },
    { icon: Mail, href: `mailto:${site.email}`, label: "Email" },
  ];

  return (
    <footer className="relative mt-16 border-t border-black/5 dark:border-white/5">
      <div className="h-0.5 w-full bg-journey-gradient" />
      <Container className="py-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <Link
              href="/"
              className="font-display text-base font-medium tracking-tight text-ink-900 dark:text-paper-50"
            >
              Navindu<span className="text-amber-deep dark:text-amber-soft"> Stories</span>
            </Link>
            <p className="mt-0.5 font-mono text-[10px] uppercase tracking-journal text-ink-700/40 dark:text-paper-100/30">
              {site.journey.from.lat} {site.journey.from.place} → {site.journey.to.lat} {site.journey.to.place}
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-5 gap-y-1">
            {site.nav.slice(1).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-ink-700/60 transition-colors hover:text-amber-deep dark:text-paper-100/50 dark:hover:text-amber-soft"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex gap-2">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-8 w-8 place-items-center rounded-full border border-black/10 text-ink-700/60 transition hover:border-amber/50 hover:text-amber-deep dark:border-white/10 dark:text-paper-100/50 dark:hover:border-steel/50 dark:hover:text-steel-soft"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>

        </div>
      </Container>
    </footer>
  );
}
