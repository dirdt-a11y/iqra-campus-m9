"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/lib/university";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  function close() {
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="group flex items-center gap-3" onClick={close}>
          <span className="grid size-9 place-items-center rounded-sm bg-ink text-paper font-arabic text-lg leading-none">
            إ
          </span>
          <span className="leading-tight">
            <span className="block font-heading text-base tracking-tight text-ink">
              Iqra University
            </span>
            <span className="block text-[11px] tracking-[0.16em] text-brass uppercase">
              Read · Est. 1998
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-ink/80 transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="https://iqra.edu.pk/"
            className="hidden h-10 items-center rounded-full bg-ink px-4 text-sm font-medium text-paper transition-colors hover:bg-pine sm:inline-flex"
          >
            Apply
          </a>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full border border-ink/15 text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="border-t border-ink/10 bg-paper px-5 py-4 lg:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={close}
                  className="flex h-12 items-center border-b border-ink/10 font-heading text-lg text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="https://iqra.edu.pk/"
            className="mt-4 flex h-11 items-center justify-center rounded-full bg-ink text-sm font-medium text-paper"
          >
            Apply on iqra.edu.pk
          </a>
        </nav>
      ) : null}
    </header>
  );
}
