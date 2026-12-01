"use client"

import { authClient } from "@/lib/auth-client"
import { useState } from "react"
import { useRouter } from "next/navigation";

const inputClass =
    "w-full rounded-md border border-white/30 bg-black px-3 py-2 text-white placeholder:text-white/40 focus:border-white focus:outline-none";
const labelClass = "text-xs uppercase tracking-widest text-white/60";

export default function Login() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [pending, setPending] = useState(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setPending(true);
        setMessage("");

        const { error } = await authClient.signIn.email({
            email,
            password,
        });

        if (error) {
            setPending(false);
            setMessage(error.message || "Login failed");
            return;
        }

        router.push("/admin");
    }

    return (
        <div className="flex min-h-[80vh] items-center justify-center px-4">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-sm space-y-5 rounded-lg border border-white/25 bg-white/5 p-6 text-white"
            >
                <div className="space-y-1 text-center">
                    <h1 className="text-2xl font-bold uppercase tracking-widest">
                        Barberholic
                    </h1>
                    <p className="text-sm text-white/50">Staff sign in</p>
                </div>

                <div className="flex flex-col gap-1">
                    <label htmlFor="email" className={labelClass}>
                        Email
                    </label>
                    <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="username"
                        required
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
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="current-password"
                        required
                        className={inputClass}
                    />
                </div>

                {message && (
                    <p className="rounded-md border border-red-500/40 px-3 py-2 text-sm text-red-400">
                        {message}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={pending}
                    className="w-full rounded-md bg-white px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-white/80 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {pending ? "Logging in..." : "Login"}
                </button>
            </form>
        </div>
    );
}