"use client";

import { shop } from "@/config/shop.config";
import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { href: "/#services", label: "Υπηρεσιες" },
  { href: "/#barbers", label: "Barbers" },
  { href: "/#aboutus", label: "Σχετικα με εμας" },
  { href: "/#hours", label: "Ωραριο" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-40 flex h-16 items-center justify-between bg-black px-6 text-white">
        <Link href="/" className="text-xl font-bold uppercase tracking-wide">
          {shop.name}
        </Link>

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Άνοιγμα μενού"
          aria-expanded={open}
          aria-controls="main-menu"
          className="flex size-10 cursor-pointer flex-col items-end justify-center gap-1.5"
        >
          <span className="h-0.5 w-8 bg-white" />
          <span className="h-0.5 w-8 bg-white" />
          <span className="h-0.5 w-8 bg-white" />
        </button>
      </header>

      <div
        id="main-menu"
        inert={!open}
        className={`fixed inset-x-0 top-0 z-50 flex h-dvh flex-col overflow-y-auto overscroll-contain bg-black/85 px-6 pb-6 text-white backdrop-blur-md transition-transform duration-300 ease-out sm:px-10 ${open ? "translate-x-0" : "translate-x-full"
          }`}
      >
        <div className="flex h-16 shrink-0 items-center justify-end">
          <button
            type="button"
            onClick={close}
            aria-label="Κλείσιμο μενού"
            className="size-10 cursor-pointer text-3xl leading-none sm:text-4xl"
          >
            ✕
          </button>
        </div>

        <nav className="mt-[4dvh] flex flex-col gap-[3dvh]">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={close}
              className="text-[clamp(1.75rem,10vw,3rem)] font-bold uppercase leading-tight"
            >
              {link.label}
            </Link>
          ))}

          <Link
            href="/booking"
            onClick={close}
            className="mt-2 w-full bg-white px-4 py-4 text-center text-lg font-bold uppercase text-black sm:text-2xl "
          >
            Κλεισε ραντεβου
          </Link>
        </nav>

        <Link
          href="/admin"
          onClick={close}
          className="mt-auto pt-8 text-center text-base font-bold underline underline-offset-4 sm:text-lg"
        >
          Είσοδος για barbers
        </Link>
      </div>
    </>
  );
}