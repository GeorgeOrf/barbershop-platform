"use client"

import { usePathname, useRouter } from "next/navigation"

export default function DatePicker({ value }: { value: string }) {
    const router = useRouter();
    const pathname = usePathname();

    return (
        <div className="flex flex-col gap-1 sm:max-w-sm">
            <label
                htmlFor="booking-date"
                className="text-xs uppercase tracking-widest text-white/60"
            >
                Date
            </label>
            <div className="flex gap-2">
                <input
                    type="date"
                    id="booking-date"
                    value={value}
                    onChange={(e) => {
                        if (e.target.value) {
                            router.push(`${pathname}?date=${e.target.value}`);
                        }
                    }}
                    className="w-full rounded-md border border-white/30 bg-black px-3 py-2 text-white scheme-dark focus:border-white focus:outline-none"
                />
                <button
                    type="button"
                    onClick={() => router.push(pathname)}
                    className="rounded-md border border-white/40 px-4 py-2 text-sm font-medium text-white transition hover:bg-white hover:text-black"
                >
                    Today
                </button>
            </div>
        </div>
    );
}