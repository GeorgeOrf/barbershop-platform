"use client"

import { cancelAppointment } from "@/lib/actions/appointments"
import { useState } from "react"

export default function CancelButton({
    appointmentId,
}: {
    appointmentId: number;
}) {
    const [pending, setPending] = useState(false);
    const [error, setError] = useState("");

    async function handleClick() {
        if (!confirm("Cancel this booking?")) return;

        setPending(true);
        setError("");

        const result = await cancelAppointment(appointmentId);

        setPending(false);

        if (!result.ok) {
            setError(result.error ?? "Something went wrong.");
        }
    }

    return (
        <div className="flex flex-col items-start gap-1 sm:items-end">
            <button
                onClick={handleClick}
                disabled={pending}
                className="rounded-md border border-red-500/60 px-3 py-2 text-sm font-medium text-red-400 transition hover:bg-red-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
                {pending ? "Cancelling..." : "Cancel booking"}
            </button>
            {error && <span className="text-xs text-red-400">{error}</span>}
        </div>
    );
}