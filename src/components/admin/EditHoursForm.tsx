"use client"

import { useEffect, useRef, useState } from "react"
import { editHours } from "@/lib/actions/editHours"

type HoursProp = {
    id: number;
    dayOfWeek: number;
    open: string | null;
    close: string | null;
}

const TIMES: string[] = Array.from(
    { length: 24 },
    (_, h) => `${String(h).padStart(2, "0")}:00`
);

function TimeSelect({
    id,
    label,
    value,
    onChange,
    disabled,
}: {
    id: string;
    label: string;
    value: string;
    onChange: (v: string) => void;
    disabled: boolean;
}) {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!open) return;

        function onMouseDown(e: MouseEvent) {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                setOpen(false);
            }
        }
        function onKeyDown(e: KeyboardEvent) {
            if (e.key === "Escape") setOpen(false);
        }

        document.addEventListener("mousedown", onMouseDown);
        document.addEventListener("keydown", onKeyDown);
        return () => {
            document.removeEventListener("mousedown", onMouseDown);
            document.removeEventListener("keydown", onKeyDown);
        };
    }, [open]);

    return (
        <div ref={ref} className="relative flex flex-col gap-1">
            <span id={id} className="text-xs uppercase tracking-widest text-white/60">
                {label}
            </span>

            <button
                type="button"
                aria-labelledby={id}
                aria-haspopup="listbox"
                aria-expanded={open}
                disabled={disabled}
                onClick={() => setOpen((o) => !o)}
                className="flex w-28 items-center justify-between rounded-md border border-white/30 bg-black px-3 py-2 text-sm text-white transition hover:border-white focus:border-white focus:outline-none disabled:cursor-not-allowed disabled:opacity-40"
            >
                {value}
                <span className={`text-xs transition-transform ${open ? "rotate-180" : ""}`}>
                    ▾
                </span>
            </button>

            {open && (
                <div
                    role="listbox"
                    className="absolute left-0 top-full z-20 mt-1 grid w-56 grid-cols-4 gap-1 rounded-lg border border-white/30 bg-black p-2 shadow-xl"
                >
                    {TIMES.map((t) => (
                        <button
                            key={t}
                            type="button"
                            role="option"
                            aria-selected={t === value}
                            onClick={() => {
                                onChange(t);
                                setOpen(false);
                            }}
                            className={`rounded-md px-1 py-2 text-sm transition ${
                                t === value
                                    ? "bg-white font-semibold text-black"
                                    : "text-white hover:bg-white/15"
                            }`}
                        >
                            {t}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

export default function EditHoursForm({ hours }: { hours: HoursProp }) {
    const [pending, setPending] = useState(false);
    const [message, setMessage] = useState("");
    const [editing, setEditing] = useState(false);
    const [closed, setClosed] = useState(!hours.open || !hours.close);
    const [openTime, setOpenTime] = useState(hours.open ?? "09:00");
    const [closeTime, setCloseTime] = useState(hours.close ?? "21:00");

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const open = closed ? null : openTime;
        const close = closed ? null : closeTime;

        setPending(true);
        setMessage("");

        const result = await editHours(hours.dayOfWeek, open, close);

        setPending(false);

        if (result.ok) {
            setMessage("Saved.");
            setEditing(false);
        } else {
            setMessage(result.error ?? "Something went wrong.");
        }
    }

    if (!editing) {
        return (
            <div className="flex flex-wrap items-center gap-4">
                <span className="text-lg">
                    {hours.open && hours.close
                        ? `${hours.open} – ${hours.close}`
                        : "Κλειστά"}
                </span>
                <button
                    type="button"
                    onClick={() => {
                        setMessage("");
                        setClosed(!hours.open || !hours.close);
                        setOpenTime(hours.open ?? "09:00");
                        setCloseTime(hours.close ?? "21:00");
                        setEditing(true);
                    }}
                    className="rounded-md border border-white/40 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-white hover:text-black"
                >
                    Edit
                </button>
                {message && <p className="text-sm text-white/60">{message}</p>}
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <label className="flex w-fit cursor-pointer items-center gap-2 text-sm">
                <input
                    type="checkbox"
                    checked={closed}
                    onChange={(e) => setClosed(e.target.checked)}
                    className="h-4 w-4 accent-white"
                />
                Κλειστά
            </label>

            <div className="flex gap-3">
                <TimeSelect
                    id={`open-${hours.id}`}
                    label="Open"
                    value={openTime}
                    onChange={setOpenTime}
                    disabled={closed}
                />
                <TimeSelect
                    id={`close-${hours.id}`}
                    label="Close"
                    value={closeTime}
                    onChange={setCloseTime}
                    disabled={closed}
                />
            </div>

            <div className="flex gap-2">
                <button
                    type="submit"
                    disabled={pending}
                    className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-white/80 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {pending ? "Saving..." : "Save"}
                </button>
                <button
                    type="button"
                    onClick={() => {
                        setMessage("");
                        setEditing(false);
                    }}
                    className="rounded-md border border-white/40 px-4 py-2 text-sm font-medium text-white transition hover:bg-white hover:text-black"
                >
                    Cancel
                </button>
            </div>

            {message && <p className="text-sm text-red-400">{message}</p>}
        </form>
    );
}