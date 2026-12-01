"use client"

import { useState } from "react"
import { createService } from "@/lib/actions/services"
import { useRouter } from "next/navigation";
import Link from "next/link";

const inputClass =
    "w-full rounded-md border border-white/30 bg-black px-3 py-2 text-white placeholder:text-white/40 focus:border-white focus:outline-none";
const labelClass = "text-xs uppercase tracking-widest text-white/60";

export default function CreateServiceForm() {
    const router = useRouter();

    const [pending, setPending] = useState(false);
    const [message, setMessage] = useState("");

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);
        const name = String(formData.get("name"));
        const description = String(formData.get("description"));
        const price = Number(formData.get("price"));
        const durationMin = Number(formData.get("durationMin"));

        setPending(true);
        setMessage("");

        const result = await createService(name, description, price, durationMin);

        setPending(false);

        if (result.ok) {
            router.push("/admin/services");
        } else {
            setMessage(result.error ?? "Something went wrong.");
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-col gap-1">
                <label htmlFor="new-name" className={labelClass}>
                    Name
                </label>
                <input type="text" id="new-name" name="name" className={inputClass} />
            </div>

            <div className="flex flex-col gap-1">
                <label htmlFor="new-description" className={labelClass}>
                    Description
                </label>
                <input
                    type="text"
                    id="new-description"
                    name="description"
                    className={inputClass}
                />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                    <label htmlFor="new-price" className={labelClass}>
                        Price (€)
                    </label>
                    <input
                        type="number"
                        step={0.01}
                        id="new-price"
                        name="price"
                        className={inputClass}
                    />
                </div>

                <div className="flex flex-col gap-1">
                    <label htmlFor="new-duration" className={labelClass}>
                        Duration (min)
                    </label>
                    <input
                        type="number"
                        min={1}
                        id="new-duration"
                        name="durationMin"
                        className={inputClass}
                    />
                </div>
            </div>

            {message && <p className="text-sm text-red-400">{message}</p>}

            <div className="flex gap-2 pt-2">
                <button
                    type="submit"
                    disabled={pending}
                    className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-white/80 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {pending ? "Saving..." : "Save"}
                </button>
                <Link
                    href="/admin/services"
                    className="rounded-md border border-white/40 px-4 py-2 text-sm font-medium text-white transition hover:bg-white hover:text-black"
                >
                    Cancel
                </Link>
            </div>
        </form>
    );
}