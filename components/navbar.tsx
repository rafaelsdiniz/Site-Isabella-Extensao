"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const sections = [
  { id: "sobre", label: "Sobre" },
  { id: "dados", label: "Dados" },
  { id: "ciclo", label: "Ciclo" },
  { id: "ajuda", label: "Ajuda" },
  { id: "regional", label: "Palmas/TO" },
];

function ChairLogo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <line x1="7" y1="3" x2="7" y2="14" />
      <line x1="7" y1="11" x2="15" y2="11" />
      <line x1="15" y1="11" x2="15" y2="21" />
      <line x1="7" y1="14" x2="7" y2="21" />
    </svg>
  );
}

export function Navbar() {
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    );

    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(y / max, 1) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled || open
          ? "border-b border-border/60 bg-background/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      {/* scroll progress bar */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px origin-left bg-accent/80 transition-transform duration-150"
        style={{ transform: `scaleX(${progress})` }}
      />

      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-3.5">
        {/* logo */}
        <Link
          href="/"
          className="group flex items-center gap-3"
          onClick={() => setOpen(false)}
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-md border border-accent/40 bg-accent/10 transition group-hover:border-accent/70 group-hover:bg-accent/20">
            <ChairLogo className="h-4 w-4 text-accent-strong" />
            <span
              aria-hidden="true"
              className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-accent animate-[pulse-soft_2.4s_ease-in-out_infinite]"
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-sm font-semibold tracking-[0.2em] uppercase">
              Vagas Vazias
            </span>
            <span className="mt-1.5 text-[10px] tracking-[0.25em] uppercase text-muted/70">
              Psicologia · Extensão
            </span>
          </span>
        </Link>

        {/* desktop nav */}
        <nav className="hidden items-center gap-0.5 md:flex">
          {sections.map((s) => {
            const isActive = active === s.id;
            return (
              <a
                key={s.id}
                href={`#${s.id}`}
                className={`relative rounded-full px-4 py-2 text-sm transition ${
                  isActive
                    ? "text-foreground"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {s.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-1/2 -bottom-0.5 h-px -translate-x-1/2 bg-accent-strong transition-all duration-300 ${
                    isActive ? "w-6 opacity-100" : "w-0 opacity-0"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* CTA + mobile toggle */}
        <div className="flex items-center gap-2">
          <a
            href="tel:180"
            className="group inline-flex items-center gap-2 rounded-full border border-accent/50 bg-accent/10 px-3.5 py-1.5 text-xs font-semibold tracking-[0.18em] uppercase text-accent-strong transition hover:bg-accent hover:text-white md:px-4 md:py-2"
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-accent animate-[pulse-soft_2s_ease-in-out_infinite] group-hover:bg-white"
            />
            <span className="hidden sm:inline">Ligue</span> 180
          </a>
          <button
            type="button"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface/60 transition hover:border-accent/60 md:hidden"
          >
            <span className="relative block h-3 w-4">
              <span
                className={`absolute left-0 top-0 h-px w-full bg-foreground transition duration-300 ${
                  open ? "translate-y-1.5 rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 h-px w-full bg-foreground transition ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 top-3 h-px w-full bg-foreground transition duration-300 ${
                  open ? "-translate-y-1.5 -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* mobile menu */}
      <div
        className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 md:hidden ${
          open
            ? "grid-rows-[1fr] opacity-100"
            : "pointer-events-none grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0">
          <nav className="border-t border-border/60 bg-background/95 px-6 py-2 backdrop-blur-xl">
            {sections.map((s, i) => {
              const isActive = active === s.id;
              return (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between border-b border-border/40 py-4 text-base tracking-wide transition last:border-b-0 ${
                    isActive ? "text-accent-strong" : "text-foreground"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-xs text-muted/60">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {s.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`transition ${
                      isActive
                        ? "translate-x-0 text-accent-strong"
                        : "-translate-x-1 text-muted"
                    }`}
                  >
                    →
                  </span>
                </a>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
