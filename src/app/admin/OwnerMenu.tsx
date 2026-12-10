"use client";

import { useState } from "react";
import Link from "next/link";

const links = [
    { href: "/admin/barbers", label: "Barbers" },
    { href: "/admin/services", label: "Services" },
    { href: "/admin/schedule", label: "Schedule" },
    { href: "/admin/barbers/new", label: "Create barber" },
];

export default function OwnerMenu() {
    const [open, setOpen] = useState(false);

    return (
        <div className="relative">
            <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                className="inline-flex h-10 items-center justify-center whitespace-nowrap border border-white/30 px-4 text-sm hover:bg-white hover:text-black cursor-pointer"
            >
                Menu
            </button>

            {open && (
                <ul className="absolute right-0 z-50 mt-2 w-48 max-w-[calc(100vw-2rem)] divide-y divide-white/10 overflow-hidden rounded-lg border border-white/30 bg-black text-white shadow-lg">
                    {links.map((l) => (
                        <li key={l.href}>
                            <Link
                                href={l.href}
                                onClick={() => setOpen(false)}
                                className="flex h-12 items-center whitespace-nowrap px-4 text-sm font-medium hover:bg-white hover:text-black cursor-pointer"
                            >
                                {l.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}