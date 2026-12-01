"use client"

import { useEffect, useRef, useState } from "react";
import { createClosedDay } from "@/lib/actions/createClosedDay";
import { useRouter } from "next/navigation";
import Link from "next/link";

const inputClass =
  "w-full rounded-md border border-white/30 bg-black px-3 py-2 text-white [color-scheme:dark] focus:border-white focus:outline-none";
const labelClass = "text-xs uppercase tracking-widest text-white/60";

function WhoSelect({
  id,
  value,
  onChange,
  options,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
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

  const selected = options.find((o) => o.value === value);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        id={id}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between rounded-md border border-white/30 bg-black px-3 py-2 text-left text-white transition hover:border-white focus:border-white focus:outline-none"
      >
        {selected?.label}
        <span className={`text-xs transition-transform ${open ? "rotate-180" : ""}`}>
          ▾
        </span>
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute left-0 top-full z-20 mt-1 max-h-60 w-full overflow-y-auto rounded-lg border border-white/30 bg-black p-1 shadow-xl"
        >
          {options.map((o) => (
            <li key={o.value}>
              <button
                type="button"
                role="option"
                aria-selected={o.value === value}
                onClick={() => {
                  onChange(o.value);
                  setOpen(false);
                }}
                className={`w-full rounded-md px-3 py-2 text-left text-sm transition ${
                  o.value === value
                    ? "bg-white font-semibold text-black"
                    : "text-white hover:bg-white/15"
                }`}
              >
                {o.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function CreateClosedDayForm({
  barbers,
}: {
  barbers: { id: number; name: string }[];
}) {
  const router = useRouter();

  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [done, setDone] = useState(false);
  const [barberValue, setBarberValue] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const startDate = String(formData.get("start"));
    const endDate = String(formData.get("end"));
    const barberId = barberValue === "" ? null : Number(barberValue);

    setPending(true);
    setMessage("");

    const result = await createClosedDay(startDate, endDate, barberId);

    setPending(false);

    if (result.ok) {
      if (result.affected && result.affected > 0) {
        setDone(true);
        setMessage(
          `Saved. ${result.affected} existing booking(s) fall in this period, cancel them manually.`
        );
      } else {
        router.push("/admin/schedule");
      }
    } else {
      setMessage(result.error ?? "Something went wrong.");
    }
  }

  const options = [
    { value: "", label: "Whole shop" },
    ...barbers.map((b) => ({ value: String(b.id), label: b.name })),
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <label htmlFor="new-start" className={labelClass}>
            Start date
          </label>
          <input type="date" id="new-start" name="start" required className={inputClass} />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="new-end" className={labelClass}>
            End date (optional)
          </label>
          <input type="date" id="new-end" name="end" className={inputClass} />
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="new-barber" className={labelClass}>
          Who is off
        </label>
        <WhoSelect
          id="new-barber"
          value={barberValue}
          onChange={setBarberValue}
          options={options}
        />
      </div>

      {message && (
        <p
          className={`rounded-md border px-3 py-2 text-sm ${
            done
              ? "border-white/30 bg-white/5 text-white"
              : "border-red-500/40 text-red-400"
          }`}
        >
          {message}
        </p>
      )}

      <div className="flex gap-2 pt-2">
        <button
          type="submit"
          disabled={pending || done}
          className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-white/80 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {pending ? "Saving..." : "Save"}
        </button>
        <Link
          href="/admin/schedule"
          className="rounded-md border border-white/40 px-4 py-2 text-sm font-medium text-white transition hover:bg-white hover:text-black"
        >
          {done ? "Back" : "Cancel"}
        </Link>
      </div>
    </form>
  );
}