"use client"

import { useState } from "react"
import { editService } from "@/lib/actions/services"

type ServiceProp = {
    id: number;
    name: string;
    description: string | null;
    price: number;
    durationMin: number;
};

const inputClass =
    "w-full rounded-md border border-white/30 bg-black px-3 py-2 text-white placeholder:text-white/40 focus:border-white focus:outline-none";
const labelClass = "text-xs uppercase tracking-widest text-white/60";

export default function EditServiceForm({ service }: { service: ServiceProp }) {
    const [pending, setPending] = useState(false);
    const [message, setMessage] = useState("");
    const [editing, setEditing] = useState(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);
        const name = String(formData.get("name"));
        const description = String(formData.get("description"));
        const price = Number(formData.get("price"));
        const durationMin = Number(formData.get("durationMin"));

        setPending(true);
        setMessage("");

        const result = await editService(service.id, name, description, price, durationMin);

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
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-1">
                    <p className="text-lg font-semibold">{service.name}</p>
                    {service.description && (
                        <p className="text-sm text-white/60">{service.description}</p>
                    )}
                    <div className="flex flex-wrap gap-2 pt-1">
                        <span className="rounded-full border border-white/30 px-3 py-1 text-xs font-medium">
                            {service.price}€
                        </span>
                        <span className="rounded-full border border-white/30 px-3 py-1 text-xs font-medium">
                            {service.durationMin} min
                        </span>
                    </div>
                    {message && <p className="pt-1 text-sm text-white/60">{message}</p>}
                </div>

                <button
                    type="button"
                    onClick={() => {
                        setMessage("");
                        setEditing(true);
                    }}
                    className="rounded-md border border-white/40 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-white hover:text-black"
                >
                    Edit
                </button>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1 sm:col-span-2">
                    <label htmlFor={`name-${service.id}`} className={labelClass}>
                        Name
                    </label>
                    <input
                        type="text"
                        id={`name-${service.id}`}
                        name="name"
                        defaultValue={service.name}
                        className={inputClass}
                    />
                </div>

                <div className="flex flex-col gap-1 sm:col-span-2">
                    <label htmlFor={`description-${service.id}`} className={labelClass}>
                        Description
                    </label>
                    <input
                        type="text"
                        id={`description-${service.id}`}
                        name="description"
                        defaultValue={service.description ?? ""}
                        className={inputClass}
                    />
                </div>

                <div className="flex flex-col gap-1">
                    <label htmlFor={`price-${service.id}`} className={labelClass}>
                        Price (€)
                    </label>
                    <input
                        type="number"
                        step={0.01}
                        id={`price-${service.id}`}
                        name="price"
                        defaultValue={service.price}
                        className={inputClass}
                    />
                </div>

                <div className="flex flex-col gap-1">
                    <label htmlFor={`durationMin-${service.id}`} className={labelClass}>
                        Duration (min)
                    </label>
                    <input
                        type="number"
                        min={1}
                        id={`durationMin-${service.id}`}
                        name="durationMin"
                        defaultValue={service.durationMin}
                        className={inputClass}
                    />
                </div>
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