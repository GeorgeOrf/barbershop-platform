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
                className="border border-white/30 px-3 py-2 text-sm hover:bg-white hover:text-black cursor-pointer"
            >
                Menu
            </button>

            {open && (
                <ul className="absolute right-0 mt-2 w-48 overflow-hidden rounded-lg border border-white/30 bg-black text-white shadow-lg cursor-pointer">
                    {links.map((l) => (
                        <li key={l.href}>
                            <Link
                                href={l.href}
                                onClick={() => setOpen(false)}
                                className="block px-4 py-3 text-sm font-medium hover:bg-white hover:text-black"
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