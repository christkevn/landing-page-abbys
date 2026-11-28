"use client";

import { useEffect, useState } from "react";
import { MenuIcon, XIcon } from "./icons";

export function MobileMenu({ links }: { links: ReadonlyArray<readonly [string, string]> }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "Tutup menu" : "Buka menu"}
        className="grid size-11 cursor-pointer place-items-center rounded-full border border-cream/25"
      >
        {open ? <XIcon /> : <MenuIcon />}
      </button>
      {open && (
        <nav id="mobile-nav" aria-label="Navigasi utama" className="absolute inset-x-0 top-full border-b border-cream/15 bg-forest px-5 pb-4 shadow-xl">
          <ul>
            {links.map(([href, label]) => (
              <li key={href}>
                <a href={href} onClick={() => setOpen(false)} className="block border-b border-cream/10 py-3 text-base font-medium last:border-0">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
