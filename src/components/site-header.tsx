"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";
import { NAV_LINKS } from "@/lib/site";

const WORDMARK = "Write With Light";

export default function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "border-b border-ink-3 bg-ink/95" : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="group flex items-baseline gap-3"
          aria-label={`${SITE.name} — Home`}
        >
          <span className="font-serif text-lg tracking-wide text-ivory transition-colors group-hover:text-gold-2 sm:text-xl">
            {WORDMARK}
          </span>
          <span className="hidden text-[11px] font-medium tracking-[0.32em] text-mist uppercase sm:block">
            Photography
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`group relative py-2 text-sm tracking-[0.14em] text-mist uppercase transition-colors hover:text-ivory ${
                      active ? "text-ivory" : ""
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute -bottom-0.5 left-0 h-px w-0 transition-all duration-300 ${
                        active ? "bg-gold-2 w-full" : "bg-transparent group-hover:w-6"
                      }`}
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden rounded-sm bg-gold px-5 py-2.5 text-xs font-semibold tracking-[0.18em] text-ink uppercase transition-colors hover:bg-gold-2 md:inline-flex"
          >
            Enquire Now
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-ink-3 text-ivory transition-colors hover:border-gold hover:text-gold-2 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <CloseIcon /> : <OpenIcon />}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="border-t border-ink-3 bg-ink/95 md:hidden"
        >
          <ul className="flex flex-col px-5">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`block border-b border-ink-3 py-4 font-serif text-2xl text-ivory ${
                    pathname === link.href || pathname.startsWith(`${link.href}/`)
                      ? "text-gold-2"
                      : ""
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="py-4">
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center bg-gold px-6 py-3 text-xs font-semibold tracking-[0.18em] text-ink uppercase"
              >
                Enquire Now
              </Link>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}

function OpenIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}
