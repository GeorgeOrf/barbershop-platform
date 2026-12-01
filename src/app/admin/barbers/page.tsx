
import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentBarber } from "@/lib/get-session";
import { getAllBarbers } from "@/lib/queries/barbers";
import ToggleBarberActive from "@/components/admin/ToggleBarberActive";
import DeleteBarber from "@/components/admin/DeleteBarber";

function BarbersRow({ barber }: { barber: { id: number; name: string; active: boolean } }) {
    return (
        <li className="flex gap-4">
            <Link href={`/admin/barbers/${barber.id}/bookings`}>{barber.name}</Link>
            <ToggleBarberActive barberId={barber.id} active={barber.active} />
            {!barber.active && <DeleteBarber barberId={barber.id} />}
        </li>
    );
}

async function BarbersContent() {
    const current = await getCurrentBarber();

    if (!current) redirect("/login");
    if (current.role !== "OWNER") redirect("/admin");

    const barbers = await getAllBarbers();

    const staff = barbers.filter((b) => (b.role !== "OWNER"));

    const activeStaff = staff.filter((b) => b.active);
    const inactiveStaff = staff.filter((b) => !b.active);

    return (
        <div>
            <section>
                <h2>Active Staff</h2>
                <ul>
                    {activeStaff.map((b) => (
                        <BarbersRow key={b.id} barber={b} />
                    ))}
                </ul>
            </section>
            <section>
                <h2>Inactive Staff</h2>
                <ul>
                    {inactiveStaff.map((b) => (
                        <BarbersRow key={b.id} barber={b} />
                    ))}
                </ul>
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