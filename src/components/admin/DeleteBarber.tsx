"use client"

import { useState } from "react"
import { deleteBarber } from "@/lib/actions/barbers"

export default function DeleteBarber({
    barberId,
} : {
    barberId: number;
}) {
    const [pending, setPending] = useState(false);
    const [error, setError] = useState("");

    async function handleClick() {
        setPending(true);
        setError("");

        const result = await deleteBarber(barberId);

        setPending(true);

        if(!result.ok) {
            setError(result.error ?? "Something went wrong.");
        }
    }

    return (
        <>
            <button type="button" onClick={handleClick} disabled={pending}>
                {pending ? "Deleting..." : "Delete"}
            </button>
            {error && <span>{error}</span>}
        </>
    )
}