"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ctaExplore, legal, nav, site } from "@/content/site";
import { ArrowUpRight, Wordmark, vars } from "./primitives";

type Theme = "dark" | "light";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<Theme>("dark");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  /* Scrolled state + theme of the section under the bar + active link */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const themed = document.querySelectorAll<HTMLElement>("[data-nav-theme]");
    const tio = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setTheme((e.target as HTMLElement).dataset.navTheme as Theme);
        }
      },
      { rootMargin: "0px 0px -96% 0px" },
    );
    themed.forEach((s) => tio.observe(s));

    const ids = nav.map((n) => n.href.slice(1));
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const aio = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(`#${e.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => aio.observe(s));
    const hero = document.getElementById("top");
    const hio = new IntersectionObserver(([e]) => e.isIntersecting && setActive(""), {
      rootMargin: "-45% 0px -50% 0px",
    });
    if (hero) hio.observe(hero);

    return () => {
      window.removeEventListener("scroll", onScroll);
      tio.disconnect();
      aio.disconnect();
      hio.disconnect();
    };
  }, []);

  /* Menu: scroll lock, Esc to close, focus management, simple focus trap */
  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) buttonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    const first = panelRef.current?.querySelector<HTMLElement>("a,button");
    first?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab" && panelRef.current) {
        const f = [
          buttonRef.current!,
          ...panelRef.current.querySelectorAll<HTMLElement>("a,button"),
        ];
        const i = f.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && i <= 0) {
          e.preventDefault();
          f[f.length - 1].focus();
        } else if (!e.shiftKey && i === f.length - 1) {
          e.preventDefault();
          f[0].focus();
        }
      }
    };
    const onResize = () => window.innerWidth >= 1024 && close(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      root.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open, close]);

  const dark = open || theme === "dark";
  const bar = !scrolled || open
    ? "bg-transparent"
    : dark
      ? "bg-navy-900/70 shadow-[0_1px_0_rgb(255_255_255/0.08)] backdrop-blur-xl"
      : "bg-off/75 shadow-[0_1px_0_rgb(11_19_43/0.08)] backdrop-blur-xl";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-500 ${bar} ${dark ? "text-white" : "on-light text-navy"}`}
    >
      <div className="shell flex h-[var(--nav-h)] items-center justify-between gap-6">
        <a href="#top" className="relative z-10 -my-1 flex items-center py-1" aria-label={`${legal.name.value} — back to top`}>
          <Wordmark tone={dark ? "dark" : "light"} className="h-8 sm:h-9" />
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-9 text-[0.94rem]">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={active === item.href ? "true" : undefined}
                  className={`u-link transition-opacity ${active === item.href ? "u-link-static opacity-100" : "opacity-80 hover:opacity-100"}`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="relative z-10 flex items-center gap-3">
          <a
            href={site.terasnowUrl}
            rel="noopener"
            className={`btn hidden !min-h-[2.75rem] !px-5 text-[0.9rem] md:inline-flex ${dark ? "btn-primary" : "btn-dark"}`}
          >
            <span>{ctaExplore}</span>
            <span className="sr-only"> (opens terasnow.com)</span>
            <span className="btn-arrow">
              <ArrowUpRight />
              <ArrowUpRight />
            </span>
          </a>
          <button
            ref={buttonRef}
            type="button"
            className="group relative grid size-11 place-items-center rounded-full lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => (open ? close() : setOpen(true))}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span aria-hidden="true" className="relative block h-3 w-6">
              <span
                className={`absolute left-0 h-px w-6 bg-current transition-transform duration-500 ease-[var(--ease-out-expo)] ${open ? "top-1.5 rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 h-px bg-current transition-all duration-500 ease-[var(--ease-out-expo)] ${open ? "top-1.5 w-6 -rotate-45" : "top-3 w-4 group-hover:w-6"}`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile / tablet menu */}
      <div
        id="mobile-menu"
        ref={panelRef}
        data-open={open}
        className="menu-panel fixed inset-0 -z-0 flex flex-col overflow-y-auto bg-navy-900 pt-[var(--nav-h)] text-white lg:hidden"
        aria-hidden={!open}
        {...(!open ? { inert: true } : {})}
      >
        <div className="pointer-events-none absolute inset-0 text-white/[0.05] hairline-grid" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -right-1/3 top-1/4 size-[80vw] rounded-full bg-cyan/10 blur-[120px]"
          aria-hidden="true"
        />
        <nav aria-label="Mobile" className="shell relative flex flex-1 flex-col justify-center py-10">
          <ul className="space-y-1">
            {nav.map((item, i) => (
              <li key={item.href} className="menu-item" style={vars({ i })}>
                <a
                  href={item.href}
                  onClick={() => close(false)}
                  className="group flex items-baseline gap-4 border-b border-white/10 py-4 text-[clamp(2.1rem,9vw,3.5rem)] leading-none font-medium tracking-[-0.04em]"
                >
                  <span className="text-label w-7 text-grey">0{i + 1}</span>
                  <span className="transition-colors group-hover:text-cyan">{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="menu-item mt-10" style={vars({ i: nav.length })}>
            <a href={site.terasnowUrl} rel="noopener" className="btn btn-primary" onClick={() => close(false)}>
              <span>{ctaExplore}</span>
              <span className="sr-only"> (opens terasnow.com)</span>
              <span className="btn-arrow">
                <ArrowUpRight />
                <ArrowUpRight />
              </span>
            </a>
          </div>
        </nav>
        <p
          className="menu-item shell text-label relative pb-8 text-grey"
          style={vars({ i: nav.length + 1 })}
        >
          {legal.name.value} · {legal.jurisdiction.value}
        </p>
      </div>
    </header>
  );
}
