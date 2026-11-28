"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/social";
import { site } from "@/data/site";
import { useGSAP } from "@/lib/gsap";
import { prefersReducedMotion, revealOnScroll } from "@/lib/scroll-reveal";
import { cn } from "@/lib/utils";

export function Contact() {
  const root = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      revealOnScroll(root.current, "[data-contact='item']", {
        y: 26,
        stagger: 0.1,
        refreshPriority: 50,
      });
    },
    { scope: root }
  );

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const input = document.createElement("input");
      input.value = site.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section
      id="contact"
      ref={root}
      className="section-pad relative scroll-mt-24 overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 -bottom-40 size-[34rem] translate-x-1/4 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgb(59_130_246_/0.45),rgb(168_85_247_/0.2)_45%,transparent_70%)] blur-2xl sm:size-[42rem] lg:size-[48rem]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 -bottom-28 size-[28rem] translate-x-[15%] rounded-full border border-electric/20 sm:size-[36rem] lg:size-[42rem]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-10 left-0 size-[22rem] rounded-full bg-violet/10 blur-[120px]"
      />

      <div className="site-container relative z-10 grid items-center gap-12 min-[900px]:grid-cols-[minmax(0,1.2fr)_minmax(0,0.9fr)] min-[900px]:gap-16 lg:gap-20 xl:min-h-[28rem]">
        <div>
          <p
            data-contact="item"
            className="mb-4 text-xs font-semibold tracking-[0.22em] text-electric uppercase sm:mb-5 sm:text-[0.8rem]"
          >
            Contact
          </p>
          <h2
            data-contact="item"
            className="max-w-2xl text-4xl font-semibold tracking-tight text-balance text-foreground sm:text-5xl lg:text-[3.75rem] lg:leading-[1.08] xl:text-[4.25rem]"
          >
            Have a project in mind?{" "}
            <span className="text-gradient-accent">Reach out.</span>
          </h2>
          <p
            data-contact="item"
            className="mt-6 max-w-lg text-base leading-relaxed text-text-secondary sm:mt-7 sm:text-lg lg:text-xl lg:leading-relaxed"
          >
            I&apos;m open to new roles, product work, and collaboration.
          </p>

          <div data-contact="item" className="mt-9 flex flex-wrap gap-3.5 sm:mt-10">
            <motion.a
              href={`mailto:${site.email}`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-accent px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_40px_rgb(59_130_246_/0.4)] sm:px-8 sm:py-4 sm:text-base"
            >
              Email me
              <ArrowUpRight className="size-4" aria-hidden />
            </motion.a>

            <motion.button
              type="button"
              onClick={copyEmail}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-7 py-3.5 text-sm font-semibold transition-colors sm:px-8 sm:py-4 sm:text-base",
                copied
                  ? "border-emerald-400/40 bg-emerald-400/10 text-emerald-300"
                  : "border-electric/30 bg-navy-surface/40 text-foreground hover:border-electric/55 hover:bg-electric/10"
              )}
            >
              {copied ? (
                <>
                  <Check className="size-4" aria-hidden />
                  Email copied
                </>
              ) : (
                <>
                  <Copy className="size-4" aria-hidden />
                  Copy email
                </>
              )}
            </motion.button>
          </div>
        </div>

        <div data-contact="item">
          <div className="relative overflow-hidden rounded-2xl border border-electric/20 bg-navy-surface/50 p-7 shadow-[0_0_60px_rgb(59_130_246_/0.14)] backdrop-blur-md sm:p-9 lg:rounded-3xl lg:p-10">
            <div
              aria-hidden
              className="pointer-events-none absolute -top-16 -right-10 size-44 rounded-full bg-violet/25 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-16 -left-10 size-44 rounded-full bg-electric/20 blur-3xl"
            />

            <p className="relative text-xs tracking-[0.18em] text-text-muted uppercase">
              Contact details
            </p>

            <ul className="relative mt-7 space-y-4 lg:mt-8 lg:space-y-5">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="group flex items-center gap-4 rounded-xl border border-electric/12 bg-navy-deep/40 px-4 py-4 transition-colors hover:border-electric/35 hover:bg-electric/10 sm:px-5"
                >
                  <span className="flex size-11 items-center justify-center rounded-xl border border-electric/20 bg-electric/10 text-electric">
                    <Mail className="size-4" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-xs text-text-muted">Email</span>
                    <span className="text-sm font-medium text-foreground break-all sm:text-base">
                      {site.email}
                    </span>
                  </span>
                </a>
              </li>

              <li>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-xl border border-electric/12 bg-navy-deep/40 px-4 py-4 transition-colors hover:border-electric/35 hover:bg-electric/10 sm:px-5"
                >
                  <span className="flex size-11 items-center justify-center rounded-xl border border-electric/20 bg-electric/10 text-electric">
                    <GitHubIcon className="size-4" />
                  </span>
                  <span>
                    <span className="block text-xs text-text-muted">GitHub</span>
                    <span className="text-sm font-medium text-foreground sm:text-base">
                      github.com/faraztayyab
                    </span>
                  </span>
                </a>
              </li>

              <li>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-xl border border-electric/12 bg-navy-deep/40 px-4 py-4 transition-colors hover:border-electric/35 hover:bg-electric/10 sm:px-5"
                >
                  <span className="flex size-11 items-center justify-center rounded-xl border border-electric/20 bg-electric/10 text-electric">
                    <LinkedInIcon className="size-4" />
                  </span>
                  <span>
                    <span className="block text-xs text-text-muted">LinkedIn</span>
                    <span className="text-sm font-medium text-foreground sm:text-base">
                      linkedin.com/in/shahbaz-tayyab
                    </span>
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
