"use client"

import { useState } from "react"
import { setBarberActive } from "@/lib/actions/barbers";


export default function ToggleBarberActive({
    barberId,
    active,
} : {
    barberId: number;
    active: boolean;
}) {
    const [pending, setPending] =  useState(false);
    const [error, setError] = useState("");

    async function handleClick() {
        setPending(true);
        setError("");

        const result = await setBarberActive(barberId, !active);

        setPending(false);

        if(!result.ok) {
            setError(result.error ?? "Something went wrong.");
        }
    }

    return (
        <>
            <button type="button" onClick={handleClick} disabled={pending}>
                {pending ? "..." : active ? "Deactivate" : "Activate"}
            </button>
        </>
    );
}