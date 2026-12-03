import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getCurrentBarber } from "@/lib/get-session";
import Link from "next/link";
import SignOutButton from "./sign-out-button";
import OwnerMenu from "./OwnerMenu";

async function AuthGate({ children }: { children: React.ReactNode }) {
    const barber = await getCurrentBarber();

    if (!barber) {
        redirect("/login");
    }

    return (
        <>
            <nav className="sticky top-0 z-40 border-b border-white/15 bg-black text-white">
                <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
                    <span className="truncate font-bold uppercase tracking-widest flex gap-4">
                        <Link href="/" className="text-gray-400 hover:text-white cursor-pointer">Back to site</Link> 
                        <span>| </span>
                        <span>Logged in as {barber.name} ({barber.role})</span>
                    </span>

                    <div className="flex items-center gap-2">
                        <Link
                            href="/admin/staff"
                            className="px-2 py-2 text-sm hover:underline"
                        >
                            My bookings
                        </Link>

                        <Link
                            href="/admin/bookings/new"
                            className="bg-white px-3 py-2 text-sm font-semibold text-black hover:bg-white/80"
                        >
                            <span className="sm:hidden">+ Book</span>
                            <span className="hidden sm:inline">Create booking</span>
                        </Link>

                        {barber.role === "OWNER" && <OwnerMenu />}
                        <SignOutButton />
                    </div>
                </div>
            </nav>

            <main className="mx-auto max-w-5xl px-4 py-6">{children}</main>
        </>
    );
}

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <Suspense fallback={<p>Loading...</p>}>
            <AuthGate>{children}</AuthGate>
        </Suspense>
    );
}