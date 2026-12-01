"use client"

import { authClient } from "@/lib/auth-client"
import { useRouter } from "next/navigation"

export default function SignOutButton() {
    const router = useRouter();

    async function handleSignOut() {
        await authClient.signOut();
        router.push("/login");
        router.refresh();
    }

    return (
        <button
            type="button"
            onClick={handleSignOut}
            className="rounded-md border border-white/30 px-3 py-2 text-sm text-white/80 transition hover:bg-white hover:text-black"
        >
            Sign out
        </button>
    );
}