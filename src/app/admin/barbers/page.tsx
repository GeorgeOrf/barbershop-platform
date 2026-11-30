
import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentBarber } from "@/lib/get-session";
import { getAllBarbers } from "@/lib/queries/barbers";
import ToggleBarberActive from "@/components/admin/ToggleBarberActive";
import DeleteBarber from "@/components/admin/DeleteBarber";

 async function BarbersContent() {
    const current = await getCurrentBarber();

    if(!current) redirect("/login");
    if (current.role !== "OWNER") redirect("/admin");

    const barbers = await getAllBarbers();

    const staff = barbers.filter((b) => (b.role !== "OWNER"));

    return (
        <ul>
            {staff.map((b) => (
                <li key={b.id} className="flex gap-4">
                    <Link href={`/admin/barbers/${b.id}/bookings`}>{b.name}</Link>
                    <span>{b.active ? "Active" : "Inactive"}</span>
                    <ToggleBarberActive barberId={b.id} active={b.active}/>
                    {!b.active && <DeleteBarber barberId={b.id} />}
                </li>
            ))}
        </ul>
    );
}

export default function BarbersPage() {
    return (
        <Suspense fallback={<p>Loading...</p>}>
        <BarbersContent/>
        </Suspense>
    );
}