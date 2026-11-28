"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Download, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks, site } from "@/data/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);

      if (!isHome) {
        setActive(pathname.startsWith("/work") ? "#work" : "");
        return;
      }

      const sections = navLinks.map((link) => link.href.slice(1));
      let current = "#home";

      for (const id of sections) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= 120) current = `#${id}`;
      }

      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome, pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open
          ? "border-b border-electric/15 bg-navy-deep/75 backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      <nav className="site-container grid h-16 grid-cols-[auto_1fr_auto] items-center gap-4 sm:h-[4.25rem]">
        <a
          href={isHome ? "#home" : "/"}
          className="relative z-10 inline-flex items-center gap-1.5 text-xl font-semibold tracking-tight text-foreground transition-colors hover:text-electric"
          onClick={() => setOpen(false)}
        >
          {site.monogram}
          <span
            aria-hidden
            className="size-1.5 rounded-full bg-violet shadow-[0_0_10px_rgb(168_85_247_/0.9)]"
          />
        </a>

        <ul className="hidden items-center justify-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive = active === link.href;
            const href = isHome ? link.href : `/${link.href}`;
            return (
              <li key={link.href}>
                <a
                  href={href}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "text-foreground"
                      : "text-text-secondary hover:text-foreground"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-full bg-electric/15 shadow-[0_0_20px_rgb(59_130_246_/0.25)]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="relative z-10 flex items-center justify-end gap-2">
          <a
            href={site.cvPath}
            download
            className="hidden items-center gap-2 rounded-full border border-electric/35 bg-navy-surface/50 px-4 py-2 text-sm font-medium text-foreground shadow-[inset_0_1px_0_rgb(255_255_255_/0.04)] transition-all hover:border-electric/60 hover:bg-electric/12 hover:shadow-[0_0_28px_rgb(59_130_246_/0.25)] sm:inline-flex"
          >
            <Download className="size-4" aria-hidden />
            Download CV
          </a>

          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full border border-electric/25 bg-navy-surface/50 text-foreground md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="border-t border-electric/10 bg-navy-deep/95 backdrop-blur-xl md:hidden"
          >
            <ul className="site-container flex flex-col gap-1 py-5">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <a
                    href={isHome ? link.href : `/${link.href}`}
                    className={cn(
                      "block rounded-xl px-4 py-3 text-base font-medium transition-colors",
                      active === link.href
                        ? "bg-electric/15 text-foreground"
                        : "text-text-secondary hover:bg-navy-surface hover:text-foreground"
                    )}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
              <li className="pt-2">
                <a
                  href={site.cvPath}
                  download
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-electric/30 bg-navy-surface/60 px-4 py-3 text-sm font-medium text-foreground"
                  onClick={() => setOpen(false)}
                >
                  <Download className="size-4" aria-hidden />
                  Download CV
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
