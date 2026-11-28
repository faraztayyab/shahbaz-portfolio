import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/social";
import { navLinks, site } from "@/data/site";

export function Footer() {
  return (
    <footer className="relative border-t border-electric/10 bg-navy-deep/80">
      <div className="site-container flex flex-col gap-8 py-10 sm:py-12 lg:py-14">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <a
              href="/#home"
              className="text-xl font-semibold tracking-tight text-foreground transition-colors hover:text-electric"
            >
              {site.monogram}
            </a>
            <p className="mt-3 text-sm font-medium text-foreground">{site.name}</p>
            <p className="mt-1 text-sm text-text-secondary">{site.title}</p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={`/${link.href}`}
                    className="text-sm text-text-secondary transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="flex items-center gap-3">
            <li>
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex size-10 items-center justify-center rounded-full border border-electric/20 bg-navy-surface/50 text-text-secondary transition-colors hover:border-electric/45 hover:text-foreground"
              >
                <GitHubIcon className="size-4" />
              </a>
            </li>
            <li>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex size-10 items-center justify-center rounded-full border border-electric/20 bg-navy-surface/50 text-text-secondary transition-colors hover:border-electric/45 hover:text-foreground"
              >
                <LinkedInIcon className="size-4" />
              </a>
            </li>
            <li>
              <a
                href={`mailto:${site.email}`}
                aria-label="Email"
                className="flex size-10 items-center justify-center rounded-full border border-electric/20 bg-navy-surface/50 text-text-secondary transition-colors hover:border-electric/45 hover:text-foreground"
              >
                <Mail className="size-4" />
              </a>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-2 border-t border-electric/10 pt-6 text-xs text-text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {site.name}. All rights reserved.
          </p>
          <p>Built with Next.js, GSAP, and Three.js</p>
        </div>
      </div>
    </footer>
  );
}
