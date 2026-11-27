"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { PRIMARY_NAV_ITEMS, SITE_CONFIG } from "@/data/site";
import { MOTION_EASE, MOTION_SPRING } from "@/components/motion/tokens";

export function Header() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const [openForPathname, setOpenForPathname] = useState<string | null>(null);
  const [dropdownState, setDropdownState] = useState<{ label: string; pathname: string } | null>(
    null
  );
  const [scrolled, setScrolled] = useState(false);

  const navContainerRef = useRef<HTMLDivElement>(null);
  const dropdownButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const mobileOpen = openForPathname === pathname;
  const openDropdown = dropdownState?.pathname === pathname ? dropdownState.label : null;
  const setOpenDropdown = (
    next: string | null | ((prev: string | null) => string | null)
  ) => {
    setDropdownState((prev) => {
      const current = prev?.pathname === pathname ? prev.label : null;
      const resolved = typeof next === "function" ? next(current) : next;
      return resolved ? { label: resolved, pathname } : null;
    });
  };

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen && !openDropdown) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (openDropdown) {
          const trigger = dropdownButtonRefs.current[openDropdown];
          setDropdownState(null);
          trigger?.focus();
        }
        if (mobileOpen) {
          setOpenForPathname(null);
        }
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (
        openDropdown &&
        navContainerRef.current &&
        !navContainerRef.current.contains(e.target as Node)
      ) {
        setDropdownState(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [mobileOpen, openDropdown]);

  return (
    <m.header
      initial={prefersReduced ? false : { opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: MOTION_EASE }}
      className={`sticky top-0 z-50 border-b transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled
          ? "border-border/80 bg-white/90 shadow-md backdrop-blur-md"
          : "border-border bg-white/95 backdrop-blur-sm"
      }`}
    >
      <div
        ref={navContainerRef}
        className={`mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 transition-[height] duration-300 sm:px-6 lg:px-8 ${
          scrolled ? "h-16" : "h-20"
        }`}
      >
        <Link
          href="/"
          className="flex shrink-0 items-center rounded-md focus-visible:outline-2"
          aria-label={`${SITE_CONFIG.brandName} Home`}
        >
          <Image
            src="/images/logo.png"
            alt="FixMyScore.pro logo"
            width={184}
            height={52}
            priority
            className={`w-auto object-contain transition-[height] duration-300 ${
              scrolled ? "h-9 sm:h-10" : "h-10 sm:h-11"
            }`}
          />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-0.5 xl:flex">
          {PRIMARY_NAV_ITEMS.map((item) => {
            if (item.type === "link") {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`group relative rounded-md px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? "font-semibold text-navy"
                      : "text-slate-text hover:text-navy"
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5">
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="inline-block h-1.5 w-1.5 rounded-full bg-orange"
                      />
                    )}
                    {item.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-3 bottom-1 h-0.5 origin-left rounded-full bg-orange transition-transform duration-300 ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            }

            const isDropdownOpen = openDropdown === item.label;
            const isChildActive = item.items.some((sub) => pathname === sub.href);

            return (
              <div
                key={item.label}
                className="relative"
                onMouseLeave={() => {
                  if (openDropdown === item.label) setOpenDropdown(null);
                }}
              >
                <button
                  ref={(el) => {
                    dropdownButtonRefs.current[item.label] = el;
                  }}
                  type="button"
                  aria-expanded={isDropdownOpen}
                  aria-haspopup="menu"
                  onClick={() =>
                    setOpenDropdown((prev) => (prev === item.label ? null : item.label))
                  }
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown") {
                      e.preventDefault();
                      setOpenDropdown(item.label);
                    }
                  }}
                  className={`group relative inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
                    isChildActive || isDropdownOpen
                      ? "font-semibold text-navy"
                      : "text-slate-text hover:text-navy"
                  }`}
                >
                  {isChildActive && (
                    <span
                      aria-hidden="true"
                      className="inline-block h-1.5 w-1.5 rounded-full bg-orange"
                    />
                  )}
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      isDropdownOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-3 bottom-1 h-0.5 origin-left rounded-full bg-orange transition-transform duration-300 ${
                      isChildActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isDropdownOpen && (
                    <m.div
                      role="menu"
                      aria-label={`${item.label} submenu`}
                      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.98 }}
                      transition={{ duration: 0.18, ease: MOTION_EASE }}
                      className="absolute left-0 top-full z-50 mt-1.5 w-64 rounded-xl border border-border bg-white p-2 shadow-xl"
                    >
                      {item.items.map((sub) => {
                        const subActive = pathname === sub.href;
                        return (
                          <Link
                            key={sub.href}
                            role="menuitem"
                            href={sub.href}
                            onClick={() => setOpenDropdown(null)}
                            className={`block rounded-lg px-3.5 py-2.5 transition-colors ${
                              subActive
                                ? "bg-light-section font-semibold text-navy"
                                : "text-slate-text hover:bg-light-section hover:text-navy"
                            }`}
                          >
                            <div className="flex items-center gap-2 text-sm font-semibold text-navy">
                              {subActive && (
                                <span
                                  aria-hidden="true"
                                  className="inline-block h-1.5 w-1.5 rounded-full bg-orange"
                                />
                              )}
                              <span>{sub.label}</span>
                            </div>
                            {sub.description && (
                              <p className="mt-0.5 text-xs leading-snug text-slate-text/80">
                                {sub.description}
                              </p>
                            )}
                          </Link>
                        );
                      })}
                    </m.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Desktop action buttons */}
        <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
          <Link
            href="/business-solutions#partner-form"
            className="btn-fintech-outline inline-flex items-center justify-center rounded-lg border-2 border-navy px-4 py-2 text-sm font-semibold text-navy hover:bg-navy hover:text-white whitespace-nowrap"
          >
            Partner With Us
          </Link>
          <Link
            href="/credit-repair#consultation-form"
            className="btn-fintech-primary inline-flex items-center justify-center rounded-lg bg-orange px-4 py-2 text-sm font-semibold text-navy hover:bg-orange-hover whitespace-nowrap"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile / tablet hamburger morph toggle button */}
        <button
          type="button"
          onClick={() => setOpenForPathname((prev) => (prev === pathname ? null : pathname))}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="relative inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border text-navy transition-colors hover:bg-light-section xl:hidden"
        >
          <span className="relative flex h-5 w-5 flex-col items-center justify-center">
            <m.span
              animate={
                mobileOpen
                  ? { rotate: 45, y: 0 }
                  : { rotate: 0, y: -6 }
              }
              transition={MOTION_SPRING.snappy}
              className="absolute h-0.5 w-5 rounded-full bg-navy"
            />
            <m.span
              animate={mobileOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.16 }}
              className="absolute h-0.5 w-5 rounded-full bg-navy"
            />
            <m.span
              animate={
                mobileOpen
                  ? { rotate: -45, y: 0 }
                  : { rotate: 0, y: 6 }
              }
              transition={MOTION_SPRING.snappy}
              className="absolute h-0.5 w-5 rounded-full bg-navy"
            />
          </span>
        </button>
      </div>

      {/* Mobile navigation backdrop & slide-in panel */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <m.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setOpenForPathname(null)}
              className="fixed inset-x-0 bottom-0 top-16 z-40 bg-deep-navy/45 backdrop-blur-xs xl:hidden"
            />

            <m.div
              id="mobile-navigation-drawer"
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: "100%" }}
              animate={{ opacity: 1, x: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, x: "100%" }}
              transition={{ duration: 0.28, ease: MOTION_EASE }}
              className="fixed right-0 top-16 z-50 max-h-[calc(100dvh-4rem)] w-full max-w-sm overflow-y-auto border-l border-t border-border bg-white px-5 pb-8 pt-5 shadow-2xl xl:hidden"
            >
              <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
                {PRIMARY_NAV_ITEMS.map((item, idx) => {
                  if (item.type === "link") {
                    const isActive = pathname === item.href;
                    return (
                      <m.div
                        key={item.href}
                        initial={prefersReduced ? false : { opacity: 0, x: 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.04, duration: 0.25, ease: MOTION_EASE }}
                      >
                        <Link
                          href={item.href}
                          aria-current={isActive ? "page" : undefined}
                          className={`flex items-center gap-2 rounded-lg px-3.5 py-2.5 text-base font-medium transition-colors ${
                            isActive
                              ? "bg-light-section font-semibold text-navy"
                              : "text-slate-text hover:bg-light-section hover:text-navy"
                          }`}
                        >
                          {isActive && (
                            <span
                              aria-hidden="true"
                              className="inline-block h-1.5 w-1.5 rounded-full bg-orange"
                            />
                          )}
                          <span>{item.label}</span>
                        </Link>
                      </m.div>
                    );
                  }

                  return (
                    <m.div
                      key={item.label}
                      initial={prefersReduced ? false : { opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04, duration: 0.25, ease: MOTION_EASE }}
                      className="pt-2"
                    >
                      <p className="px-3.5 pb-1 text-xs font-semibold uppercase tracking-wider text-slate-text/70">
                        {item.label}
                      </p>
                      <div className="space-y-1 pl-2">
                        {item.items.map((sub) => {
                          const subActive = pathname === sub.href;
                          return (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              aria-current={subActive ? "page" : undefined}
                              className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                                subActive
                                  ? "bg-light-section font-semibold text-navy"
                                  : "text-slate-text hover:bg-light-section hover:text-navy"
                              }`}
                            >
                              {subActive && (
                                <span
                                  aria-hidden="true"
                                  className="inline-block h-1.5 w-1.5 rounded-full bg-orange"
                                />
                              )}
                              <span>{sub.label}</span>
                            </Link>
                          );
                        })}
                      </div>
                    </m.div>
                  );
                })}
              </nav>

              <div className="mt-6 flex flex-col gap-2.5 border-t border-border pt-5">
                <Link
                  href="/credit-repair#consultation-form"
                  className="btn-fintech-primary inline-flex items-center justify-center rounded-lg bg-orange px-4 py-3 text-sm font-semibold text-navy hover:bg-orange-hover"
                >
                  Get Started
                </Link>
                <Link
                  href="/business-solutions#partner-form"
                  className="btn-fintech-outline inline-flex items-center justify-center rounded-lg border-2 border-navy px-4 py-3 text-sm font-semibold text-navy hover:bg-navy hover:text-white"
                >
                  Partner With Us
                </Link>
              </div>
            </m.div>
          </>
        )}
      </AnimatePresence>
    </m.header>
  );
}
