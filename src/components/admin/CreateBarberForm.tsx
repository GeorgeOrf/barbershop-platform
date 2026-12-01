"use client"

import { useState } from "react"
import { createBarber } from "@/lib/actions/barbers"
import { useRouter } from "next/navigation";
import Link from "next/link";

const inputClass =
    "w-full rounded-md border border-white/30 bg-black px-3 py-2 text-white placeholder:text-white/40 focus:border-white focus:outline-none";
const labelClass = "text-xs uppercase tracking-widest text-white/60";

export default function CreateBarberForm() {
    const router = useRouter();

    const [pending, setPending] = useState(false);
    const [message, setMessage] = useState("");

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);
        const name = String(formData.get("name"));
        const email = String(formData.get("email"));
        const password = String(formData.get("password"));

        setPending(true);
        setMessage("");

        const result = await createBarber(name, email, password);

        setPending(false);

        if (result.ok) {
            router.push("/admin/barbers");
        } else {
            setMessage(result.error ?? "Something went wrong.");
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-col gap-1">
                <label htmlFor="name" className={labelClass}>
                    Name
                </label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className={inputClass}
                />
            </div>

            <div className="flex flex-col gap-1">
                <label htmlFor="email" className={labelClass}>
                    Email
                </label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    autoComplete="off"
                    className={inputClass}
                />
            </div>

            <div className="flex flex-col gap-1">
                <label htmlFor="password" className={labelClass}>
                    Password
                </label>
                <input
                    type="password"
                    id="password"
                    name="password"
                    required
                    minLength={8}
                    autoComplete="new-password"
                    className={inputClass}
                />
                <p className="text-xs text-white/40">At least 8 characters.</p>
            </div>

            {message && (
                <p className="rounded-md border border-red-500/40 px-3 py-2 text-sm text-red-400">
                    {message}
                </p>
            )}

            <div className="flex gap-2 pt-2">
                <button
                    type="submit"
                    disabled={pending}
                    className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-white/80 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {pending ? "Creating..." : "Create barber"}
                </button>
                <Link
                    href="/admin/barbers"
                    className="rounded-md border border-white/40 px-4 py-2 text-sm font-medium text-white transition hover:bg-white hover:text-black"
                >
                    Cancel
                </Link>
            </div>
        </form>
    );
}