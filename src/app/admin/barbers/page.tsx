
import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentBarber } from "@/lib/get-session";
import { getAllBarbers } from "@/lib/queries/barbers";
import ToggleBarberActive from "@/components/admin/ToggleBarberActive";
import DeleteBarber from "@/components/admin/DeleteBarber";

function BarbersRow({ barber }: { barber: { id: number; name: string; active: boolean; role: string } }) {
    return (
        <li className="flex flex-col gap-3 rounded-lg border border-white/25 bg-white/5 p-4 sm:flex-row sm:items-center sm:justify-between">
            <Link href={`/admin/barbers/${barber.id}/bookings`} className="font-semibold hover:underline">
                {barber.name}
            </Link>
            {barber.role !== "OWNER" && (
                <div className="flex flex-wrap gap-2">
                    <ToggleBarberActive barberId={barber.id} active={barber.active} />
                    {!barber.active && <DeleteBarber barberId={barber.id} />}
                </div>
            )}
        </li>
    );
}

async function BarbersContent() {
    const current = await getCurrentBarber();

    if (!current) redirect("/login");
    if (current.role !== "OWNER") redirect("/admin");

    const barbers = await getAllBarbers();

    const staff = barbers.filter(
    (b) => !b.isDev && (b.role !== "OWNER" || current.isDev)
    );

    const activeStaff = staff.filter((b) => b.active);
    const inactiveStaff = staff.filter((b) => !b.active);

    return (
    <div className="space-y-10">
        <div className="flex items-center justify-between gap-3">
            <h1 className="text-2xl font-bold uppercase tracking-widest">Barbers</h1>
            <Link
                href="/admin/barbers/new"
                className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-white/80"
            >
                + Create barber
            </Link>
        </div>

        <section className="space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-white/60">
                Active staff
            </h2>
            <ul className="space-y-2">
                {activeStaff.map((b) => (
                    <BarbersRow key={b.id} barber={b} />
                ))}
            </ul>
        </section>

        <section className="space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-white/60">
                Inactive staff
            </h2>
            {inactiveStaff.length === 0 ? (
                <p className="text-sm text-white/50">No inactive staff.</p>
            ) : (
                <ul className="space-y-2">
                    {inactiveStaff.map((b) => (
                        <BarbersRow key={b.id} barber={b} />
                    ))}
                </ul>
            )}
        </section>
    </div>
);
}

export default function BarbersPage() {
    return (
        <Suspense fallback={<p>Loading...</p>}>
            <BarbersContent />
        </Suspense>
    );
}