"use client"

import { useState } from "react"
import { createBarber } from "@/lib/actions/barbers"
import { useRouter } from "next/navigation";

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

        if( result.ok) {
            router.push("/admin/barbers");
        } else {
            setMessage(result.error ?? "Something went wrong.");
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="name">Name:</label>
                <input type="text" id="name" name="name" required />
            </div>
            <div>
                <label htmlFor="email">Email:</label>
                <input type="email" id="email" name="email" required />
            </div>
            <div>
                <label htmlFor="password">Password:</label>
                <input type="password" id="password" name="password" required />
            </div>
            <button type="submit" disabled={pending}>
                {pending ? "Creating..." : "Create Barber"}
            </button>
            {message && <p>{message}</p>}
        </form>
    )
}