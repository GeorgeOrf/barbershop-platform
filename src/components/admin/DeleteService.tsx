"use client"

import { useState } from "react"
import { deleteService } from "@/lib/actions/services"

export default function DeleteService({
    serviceId,
}: {
    serviceId: number;
}) {
    const [pending, setPending] = useState(false);
    const [error, setError] = useState("");

    async function handleClick() {
        setPending(true);
        setError("");

        const result = await deleteService(serviceId);

        setPending(false);

        if (!result.ok) {
            setError(result.error ?? "Something went wrong.");
        }
    }

    return (
        <div className="flex flex-col items-start gap-1">
            <button
                type="button"
                onClick={handleClick}
                disabled={pending}
                className="rounded-md border border-red-500/60 px-3 py-2 text-sm font-medium text-red-400 transition hover:bg-red-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
                {pending ? "Deleting..." : "Delete"}
            </button>
            {error && <span className="max-w-xs text-xs text-red-400">{error}</span>}
        </div>
    );
}