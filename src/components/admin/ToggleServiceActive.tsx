"use client"

import { useState } from "react"
import { setServiceActive } from "@/lib/actions/services"

export default function ToggleServiceActive({
    serviceId,
    active,
}: {
    serviceId: number;
    active: boolean;
}) {
    const [pending, setPending] = useState(false);
    const [error, setError] = useState("");

    async function handleClick() {
        setPending(true);
        setError("");

        const result = await setServiceActive(serviceId, !active);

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
                className={`rounded-md px-3 py-2 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-50 ${
                    active
                        ? "border border-white/40 text-white hover:bg-white hover:text-black"
                        : "bg-white font-semibold text-black hover:bg-white/80"
                }`}
            >
                {pending ? "..." : active ? "Deactivate" : "Activate"}
            </button>
            {error && <span className="max-w-xs text-xs text-red-400">{error}</span>}
        </div>
    );
}